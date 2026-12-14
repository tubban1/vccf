// Clean provider boundary for public experimental prompts. No ambient tools,
// workspace context, CLI credentials, automatic retries or shell execution.
import {createHash} from "node:crypto";
const sha=x=>createHash("sha256").update(x).digest("hex");
const endpoints={anthropic:"https://api.anthropic.com/v1/messages",openai:"https://api.openai.com/v1/chat/completions"};
const keys={anthropic:"ANTHROPIC_API_KEY",openai:"OPENAI_API_KEY"};
const finite=n=>typeof n==="number"&&Number.isFinite(n)&&n>=0;
export function createChannel({provider,model,maxOutputTokens,maxCalls,maxInputBytes=120000,pricing=null,allowLive=false,fetchImpl=globalThis.fetch,apiKey=process.env[keys[provider]]}){
 if(!endpoints[provider]||typeof model!=="string"||!model.trim()||/latest|^(sonnet|haiku|opus)$/i.test(model))throw Error("Exact non-alias provider model ID required");
 if(!Number.isInteger(maxOutputTokens)||maxOutputTokens<1||maxOutputTokens>16000||!Number.isInteger(maxCalls)||maxCalls<1||maxCalls>200||!Number.isInteger(maxInputBytes)||maxInputBytes<1)throw Error("Invalid call/input/output budgets");
 let calls=0;
 return {async call({system,prompt,png}){
  if(typeof system!=="string"||!system.trim()||typeof prompt!=="string"||!prompt.trim())throw Error("Explicit system and user prompts required");
  if(png&&(!Buffer.isBuffer(png)||png.subarray(0,8).toString("hex")!=="89504e470d0a1a0a"))throw Error("Expected PNG evidence");
  const inputBytes=Buffer.byteLength(system)+Buffer.byteLength(prompt)+(png?.length??0);
  const meta={schema:"vccf.provider-call/0.2",source:"model",provider,requestedModel:model,actualModel:null,systemSha256:sha(system),promptSha256:sha(prompt),imageSha256:png?sha(png):null,allowedTools:[],actualTools:[],maxOutputTokens,inputBytes,usage:null,estimatedCostUsd:null,actualBilledCostUsd:null,pricing,wallMs:null,status:"BLOCKED",reason:null};
  if(inputBytes>maxInputBytes)return {...meta,reason:"input byte budget exceeded"};
  if(calls>=maxCalls)return {...meta,reason:"call budget exhausted"};
  if(!allowLive&&fetchImpl===globalThis.fetch)return {...meta,reason:"live provider execution disabled"};
  if(!apiKey)return {...meta,reason:"provider API key not configured"};
  const image=png?png.toString("base64"):null;
  const content=provider==="anthropic"?[{type:"text",text:prompt},...(image?[{type:"image",source:{type:"base64",media_type:"image/png",data:image}}]:[])]:[{type:"text",text:prompt},...(image?[{type:"image_url",image_url:{url:"data:image/png;base64,"+image}}]:[])];
  const body=provider==="anthropic"?{model,max_tokens:maxOutputTokens,system,messages:[{role:"user",content}]}:{model,max_completion_tokens:maxOutputTokens,messages:[{role:"system",content:system},{role:"user",content}]};
  const headers=provider==="anthropic"?{"content-type":"application/json","x-api-key":apiKey,"anthropic-version":"2023-06-01"}:{"content-type":"application/json",authorization:"Bearer "+apiKey};
  meta.requestSha256=sha(JSON.stringify(body));const start=Date.now();calls++;
  try{
   const response=await fetchImpl(endpoints[provider],{method:"POST",headers,body:JSON.stringify(body),redirect:"error",signal:AbortSignal.timeout(120000)});
   if(!response.ok)return {...meta,wallMs:Date.now()-start,status:"ERROR",reason:"provider HTTP "+response.status};
   const raw=await response.json();meta.actualModel=raw.model??null;meta.usage=raw.usage??null;meta.wallMs=Date.now()-start;
   const parts=provider==="anthropic"?raw.content??[]:[],msg=provider==="openai"?raw.choices?.[0]?.message:null;
   meta.actualTools=provider==="anthropic"?parts.filter(x=>x.type==="tool_use").map(x=>x.name):msg?.tool_calls?.map(x=>x.function?.name??x.type)??[];
   if(meta.actualModel!==model)return {...meta,status:"ERROR",reason:"provider model ID mismatch"};
   if(meta.actualTools.length)return {...meta,status:"ERROR",reason:"unexpected tool invocation"};
   const input=provider==="anthropic"?raw.usage?.input_tokens:raw.usage?.prompt_tokens,output=provider==="anthropic"?raw.usage?.output_tokens:raw.usage?.completion_tokens;
   if(!finite(input)||!finite(output)||output>maxOutputTokens)return {...meta,status:"ERROR",reason:"usage missing or output budget exceeded"};
   const cached=provider==="openai"?(raw.usage?.prompt_tokens_details?.cached_tokens??0):(raw.usage?.cache_read_input_tokens??0),created=provider==="anthropic"?(raw.usage?.cache_creation_input_tokens??0):0;
   const uncached=provider==="openai"?input-cached:input;
   if(pricing&&finite(pricing.inputPerMillion)&&finite(pricing.outputPerMillion)&&(!cached||finite(pricing.cachedPerMillion))&&(!created||finite(pricing.cacheCreationPerMillion))&&uncached>=0)meta.estimatedCostUsd=(uncached*pricing.inputPerMillion+output*pricing.outputPerMillion+cached*(pricing.cachedPerMillion??0)+created*(pricing.cacheCreationPerMillion??0))/1e6;
   const text=provider==="anthropic"?parts.filter(x=>x.type==="text").map(x=>x.text).join("\n"):msg?.content;
   const stopped=provider==="anthropic"?raw.stop_reason:raw.choices?.[0]?.finish_reason;
   if(stopped==="max_tokens"||stopped==="length"||typeof text!=="string"||!text.trim())return {...meta,status:"ERROR",reason:"truncated or missing artifact"};
   return {...meta,status:"GENERATED",reason:null,output:text,outputSha256:sha(text)};
  }catch(e){return {...meta,wallMs:Date.now()-start,status:"ERROR",reason:e.name==="TimeoutError"?"provider timeout":"provider transport or response error"};}
 }};
}
