import {readFile,mkdir,writeFile} from "node:fs/promises";
import {resolve,join} from "node:path";
import {createHash} from "node:crypto";
import {chromium} from "playwright-core";
import {arms,executeArm,makeChannel} from "./clean_arm.mjs";
const config=JSON.parse(await readFile(process.argv[2],"utf8")),out=resolve(process.argv[3]??"");
if(!process.argv[3]||!config.provider||typeof config.model!=="string"||!/^[a-f0-9]{40}$/.test(config.researchCommit)||!/^[a-f0-9]{40}$/.test(config.sutCommit)||!Number.isInteger(config.maxOutputTokens)||config.maxOutputTokens<1||config.maxOutputTokens>8000)throw Error("explicit pinned model, commit hashes, output budget and new output directory required");
const plan=JSON.parse(await readFile(new URL("../plan.json",import.meta.url),"utf8")),brief=plan.briefs.find(x=>x.id==="P0-S1");
const base=new URL(config.sutOrigin);
if(base.protocol!=="https:"&&!(base.protocol==="http:"&&["127.0.0.1","localhost"].includes(base.hostname))||base.pathname!=="/"||base.username||base.password||base.search||base.hash)throw Error("explicit HTTPS or local SUT origin required");
await mkdir(out,{recursive:false,mode:0o700});
const sha=x=>createHash("sha256").update(x).digest("hex");
let browser;
const rows=[];
async function getBrowser(){return browser??=await chromium.launch({executablePath:process.env.CHROME_PATH||chromium.executablePath(),headless:true});}
async function observe(output,{widths},external,save){
 let rpc=null;
 if(external){
  const args=JSON.parse(output);if(!args||Object.keys(args).some(k=>!["document","artboard","portrait","narrowLayout","directionPlan","chartDecision"].includes(k)))throw Error("external args outside explicit allowlist");
  const r=await fetch(new URL("/mcp",base),{method:"POST",headers:{"content-type":"application/json",accept:"application/json, text/event-stream","MCP-Protocol-Version":"2025-06-18"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:"tools/call",params:{name:"create_brief",arguments:args}}),redirect:"error",signal:AbortSignal.timeout(30000)});
  rpc=await r.json();if(rpc.result?._meta?.["world2/feedback"])delete rpc.result._meta["world2/feedback"];await save("mcp-response.json",rpc);if(!r.ok||rpc.error||rpc.result?.isError||!rpc.result?.structuredContent?.presentation)throw Error("external system rejected arguments");
 }else if(!/^<!doctype\s+html|^<html[\s>]/i.test(output.trim())||output.length>120000)throw Error("invalid complete bounded HTML");
 const b=await getBrowser(),results=[];
 for(const width of widths){
  const c=await b.newContext({viewport:{width,height:900},javaScriptEnabled:external,serviceWorkers:"block",acceptDownloads:false});
  try{
   await c.route("**/*",r=>external&&new URL(r.request().url()).origin===base.origin?r.continue():r.abort());
   const p=await c.newPage(),errors=[];p.on("pageerror",e=>errors.push(e.message));p.setDefaultTimeout(15000);
   if(external){await p.goto(base.origin);await p.evaluate(result=>window.dispatchEvent(new CustomEvent("openai:set_globals",{detail:{globals:{toolOutput:result}}})),rpc.result);await p.locator(".canvas-viewport svg [data-element]").first().waitFor();}
   else await p.setContent(output,{waitUntil:"domcontentloaded"});
   await p.evaluate(()=>document.fonts.ready);
   if(errors.length)throw Error("browser page error");
   const observation=await p.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,text:document.body.innerText.slice(0,16000)}));
   const png=await p.screenshot({fullPage:true,timeout:15000});if(png.length>4000000)throw Error("render exceeds artifact budget");
   results.push({width,png,observation});
  }finally{await c.close()}
 }
 return results;
}
try{
 for(const arm of arms){
  const dir=join(out,arm),files=[];await mkdir(dir,{mode:0o700});
  const save=async(name,value)=>{if(!/^[A-Za-z0-9_.-]+$/.test(name))throw Error("unsafe artifact name");const data=Buffer.isBuffer(value)?value:Buffer.from(typeof value==="string"?value:JSON.stringify(value,null,2)+"\n");await writeFile(join(dir,name),data,{flag:"wx",mode:0o600});files.push({path:name,sha256:sha(data),bytes:data.length});};
  const channel=makeChannel({provider:config.provider,model:config.model,maxOutputTokens:config.maxOutputTokens,maxInputBytes:4000000,pricing:config.pricing??null,allowLive:process.env.VCCF_ALLOW_LIVE==="1"},arm);
  const row=await executeArm({arm,brief,channel,save,renderNative:(o,v)=>observe(o,v,false,save),renderExternal:(o,v)=>observe(o,v,true,save)});
  const first=row.calls[0],ids=[...new Set(row.calls.map(c=>c.actualModel).filter(Boolean))];
  const manifest={schema:"vccf.evidence/0.2",runId:"P0-S1-"+arm,source:"model",status:row.status,sut:{commit:config.sutCommit,environment:"public static clean provider feasibility",researchCommit:config.researchCommit},provenance:{channel:config.provider+"-api",requestedModel:config.model,actualModel:ids.length===1?ids[0]:null,systemSha256:first?.systemSha256??null,promptSha256:first?.promptSha256??null,allowedTools:arm==="external-system"?["create_brief"]:[],actualTools:[...row.toolCalls,...row.calls.flatMap(c=>c.actualTools)],deviations:[]},budget:row.budget,observations:{brief:brief.id,arm,reason:row.reason,renders:row.renders,providerCalls:row.calls,formalCapabilityScore:null},files};
  await writeFile(join(dir,"manifest.json"),JSON.stringify(manifest,null,2)+"\n",{flag:"wx",mode:0o600});rows.push({arm,status:row.status,reason:row.reason,budget:row.budget});console.log(JSON.stringify(rows.at(-1)));
 }
}finally{await browser?.close();await writeFile(join(out,"summary.json"),JSON.stringify({status:"PUBLIC_DEVELOPMENT_NOT_REGISTERED",scope:"five static feasibility arms, not matched-budget attribution or formal P0",brief:brief.id,rows},null,2));}
if(rows.some(r=>r.status!=="RECORDED"))process.exitCode=2;
