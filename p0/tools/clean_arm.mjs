// Public static feasibility only. Explicit provider calls, no ambient host/CLI,
// no shell tools, no automatic retry, no inferred cost or capability score.
import {createHash} from "node:crypto";
import {createChannel} from "./provider_channel.mjs";
const sha=x=>createHash("sha256").update(x).digest("hex");
const system="You are the generation component of a public synthetic visual-design engineering test. Follow the explicit task and output contract. Preserve facts. Output the requested artifact only. No external resources or tools.";
export const arms=Object.freeze(["native-first","native-second","prompt-transplant","external-system","generic-render-repair"]);
const html="Return one complete self-contained HTML document with inline CSS/SVG if useful. No JavaScript, remote assets, hyperlinks, frames, markdown fences or external code. Render at 320 and 768 CSS pixels.";
const product='Return only valid JSON arguments for create_brief: {document:{title,summary,language:"en",canvas:{width:900,height:600},elements:[...]}}. 2–64 uniquely identified elements. A text mark has kind:"text",id,x,y,w,h,text,size,weight; a shape mark kind:"shape",id,x,y,w,h,shape:"rect"|"circle",fill:"solid"|"none",tone. Coordinates are canvas units. Preserve exact labels, values and sources. Do not include conventional charts or arbitrary code.';
const transplant="Design for one focal relationship. Consider at least two distinct visual concepts, choose one with clearer evidence-to-mark mapping; preserve exact facts, use readable labels and negative space. This instruction is also given to the external-system arm.";
function budgetSummary(calls){
 const known=calls.length>0&&calls.every(x=>x.usage!==null);
 const usage=known?{perCall:calls.map(x=>x.usage)}:null;
 const cost=calls.length&&calls.every(x=>typeof x.estimatedCostUsd==="number")?calls.reduce((s,x)=>s+x.estimatedCostUsd,0):null;
 return {usage,estimatedCostUsd:cost,actualBilledCostUsd:null,providerCalls:calls.length,toolCalls:0,wallMs:calls.reduce((s,x)=>s+(x.wallMs??0),0)};
}
function pngValid(b){return Buffer.isBuffer(b)&&b.length>=33&&b.subarray(0,8).toString("hex")==="89504e470d0a1a0a";}
export async function executeArm({arm,brief,channel,renderNative,renderExternal,save}){
 if(!arms.includes(arm)||!brief||typeof brief.brief!=="string")throw Error("unknown arm or brief");
 const calls=[],renders=[],toolCalls=[],row={arm,status:"BLOCKED",reason:null,calls,renders,toolCalls};
 const begin=Date.now();
 const ask=async(prompt,png)=>{
  const i=calls.length+1;await save("system-"+i+".txt",system);await save("prompt-"+i+".txt",prompt);
  const r=await channel.call({system,prompt,...(png?{png}:{})});
  const {output,...meta}=r;calls.push(meta);await save("provider-"+i+".json",meta);
  if(r.status!=="GENERATED")throw Object.assign(Error(r.reason??"provider unavailable"),{blocked:r.status==="BLOCKED"});
  await save("generated-"+i+".txt",output);return output;
 };
 const render=async(output,phase)=>{
  const external=arm==="external-system";if(external)toolCalls.push("create_brief");
  const results=await (external?renderExternal:renderNative)(output,{phase,widths:[768,320]});
  if(!Array.isArray(results)||results.length!==2||results.some((r,i)=>r.width!==[768,320][i]||!pngValid(r.png)))throw Error("both independently captured render widths required");
  for(const x of results){await save(phase+"-"+x.width+".png",x.png);await save(phase+"-"+x.width+".json",x.observation??{});renders.push({phase,width:x.width,sha256:sha(x.png),observation:x.observation??null});}
  return results;
 };
 try{
  const isExternal=arm==="external-system";
  const prompt=brief.brief+"\n"+(arm==="prompt-transplant"||isExternal?transplant+"\n":"")+(isExternal?product:html);
  let output=await ask(prompt);
  const initial=await render(output,"initial");
  if(arm==="generic-render-repair"){
   output=await ask(prompt+"\nInspect the exact attached initial 768px screenshot. Correct concrete visual or factual defects, or retain the design. Output a complete replacement. Initial artifact:\n"+output,initial[0].png);
   await render(output,"revised");
  }
  row.status="RECORDED";
 }catch(e){row.status=e.blocked?"BLOCKED":"ERROR";row.reason=String(e.message).slice(0,500);}
 row.budget={...budgetSummary(calls),toolCalls:toolCalls.length,localRenderCalls:renders.length,wallMs:Date.now()-begin};
 row.formalCapabilityScore=null;return row;
}
export function makeChannel(opts,arm){return createChannel({...opts,maxCalls:arm==="generic-render-repair"?2:1});}
