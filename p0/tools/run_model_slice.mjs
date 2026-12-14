// Public, exploratory model-generation slice of P-0; never a formal study.
// Static EVA-S only. Generic repair shares the native initial artifact by design.
import {mkdir,writeFile,readFile} from "node:fs/promises";
import {resolve,join} from "node:path";
import {createHash} from "node:crypto";
import {createRequire} from "node:module";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
import {performance} from "node:perf_hooks";
import {homedir} from "node:os";
const exec=promisify(execFile);
function execPrompt(bin,args,prompt,opts){return new Promise((resolve,reject)=>{const child=execFile(bin,args,opts,(error,stdout,stderr)=>{if(error){error.stdout=stdout;error.stderr=stderr;reject(error)}else resolve({stdout,stderr})});child.stdin.on("error",()=>{});child.stdin.end(prompt);});}
const out=resolve(process.argv[2]||"");
if(!process.argv[2]||!process.env.VCCF_PLAYWRIGHT_PATH)throw Error("Specify new output directory and VCCF_PLAYWRIGHT_PATH (pinned playwright-core package)");
await mkdir(out,{recursive:false,mode:0o700});
const req=createRequire(import.meta.url),{chromium}=req(process.env.VCCF_PLAYWRIGHT_PATH);
const pwVersion=req(join(process.env.VCCF_PLAYWRIGHT_PATH,"package.json")).version;
const plan=JSON.parse(await readFile(new URL("../plan.json",import.meta.url),"utf8"));
const item=plan.briefs.find(x=>x.id==="P0-S1");
const models=["sonnet","haiku"],base="http://127.0.0.1:4182",files=[],rows=[];
const system="You are the generation component of a public synthetic visual-design engineering test. Follow the supplied task and output contract. Do not access any other information or use any tools unless explicitly permitted. Preserve all facts; produce only the requested artifact.";
const shared=item.brief+" Audience: ordinary adult learners. English. Make an original, readable, restrained explanatory comparison. Preserve all numbers and both differences. No external assets.";
const htmlContract="Return only a complete self-contained HTML document (including inline SVG or CSS if useful). No JavaScript, remote assets, external links, or markdown fences. Works at both 320px and 768px. Keep output under 6000 characters.";
const productContract='Return only JSON arguments for Help Me Understand create_brief. Use a document with title, summary, language:"en", canvas:{width:900,height:600}, elements (2 to 64). Each element has unique id, kind, x,y,w,h in canvas coordinates. Supported minimal types: text {kind:"text",text,size,weight:"bold"|"regular",align:"left"|"center"|"right",tone:"ink"|"muted"|"green"|"amber"|"blue"}; shape {kind:"shape",shape:"rect"|"circle",label?,fill:"none"|"solid",tone:"green"|"amber"|"blue"|"ink"}; path {kind:"path",points:[[0,0],[100,100]],arrow:false,tone:"ink"}. All coordinates and sizes must be valid, nonoverlapping where appropriate. Use no conventional chart unless chartDecision is provided. No code or external assets. Use appropriate clear art direction. Return no markdown fences; keep output under 6000 characters.';
const hash=b=>createHash("sha256").update(b).digest("hex");
async function save(n,data){const b=Buffer.isBuffer(data)?data:Buffer.from(typeof data==="string"?data:JSON.stringify(data,null,2)+"\n");await writeFile(join(out,n),b,{flag:"wx",mode:0o600});files.push({path:n,bytes:b.length,sha256:hash(b)});return join(out,n)}
function clean(s){return String(s).trim().replace(/^\s*```(?:html|json|svg)?\s*/i,"").replace(/\s*```\s*$/,"").trim();}
async function generate(id,model,prompt,image){
 const started=performance.now(),args=["-p","--model",model,"--output-format","stream-json","--verbose","--no-session-persistence","--strict-mcp-config","--setting-sources","","--permission-mode","dontAsk","--system-prompt",system,"--max-budget-usd","0.08","--tools",image?"Read":""];
 if(image)args.push("--allowedTools","Read("+image+")");

 await save(id+"-prompt.txt",prompt);
 let raw="",stderr="",exitCode=0;
 try{const x=await execPrompt(process.env.CLAUDE_BIN||join(homedir(),".local/bin/claude"),args,prompt,{cwd:out,timeout:100000,maxBuffer:16000000});raw=x.stdout;stderr=x.stderr;}
 catch(e){raw=e.stdout??"";stderr=e.stderr??String(e.message);exitCode=typeof e.code==="number"?e.code:1;}
 await save(id+"-cli.ndjson",raw);await save(id+"-stderr.txt",stderr);
 const events=raw.split(/\r?\n/).filter(Boolean).flatMap(line=>{try{return[JSON.parse(line)]}catch{return[]}});
 const result=events.findLast(e=>e.type==="result");
 const modelUsage=result?.modelUsage??null;
 const modelIds=modelUsage?Object.keys(modelUsage):[...new Set(events.filter(e=>e.type==="assistant").map(e=>e.message?.model).filter(Boolean))];
 const readCalls=events.flatMap(e=>e.type==="assistant"?(e.message?.content??[]).filter(x=>x.type==="tool_use"&&x.name==="Read"):[]);
 const readIds=new Set(readCalls.filter(x=>x.input?.file_path===image).map(x=>x.id));
 const readConfirmed=!!image&&events.some(e=>e.type==="user"&&(e.message?.content??[]).some(x=>x.type==="tool_result"&&readIds.has(x.tool_use_id)&&!x.is_error));
 const meta={modelAlias:model,modelIds,exitCode,wallMs:Math.round(performance.now()-started),modelUsage,usage:result?.usage??null,estimatedCostUsd:result?.total_cost_usd??null,readConfirmed,imageExpected:!!image,resultSubtype:result?.subtype??null};
 await save(id+"-metadata.json",meta);
 if(exitCode||!result||result.is_error||typeof result.result!=="string"||!result.result.trim())return {status:"BLOCKED",meta,reason:(result?.is_error&&typeof result.result==="string"?result.result.slice(0,240):null)??(stderr.slice(0,240)||result?.subtype||"missing result")};
 if(image&&!readConfirmed)return {status:"BLOCKED",meta,reason:"No confirmed successful Read of exact screenshot"};
 return {status:"GENERATED",text:clean(result.result),meta};
}
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",headless:true,args:["--enable-unsafe-swiftshader","--use-angle=swiftshader"]});
const report={status:"EXPLORATORY_PUBLIC_NOT_REGISTERED",scope:"6 planned static-only feasibility cells; native and generic repair paired; no repeats, no matched budgets, no aesthetic/attribution conclusions",brief:item.id,productCommit:process.env.VCCF_PRODUCT_COMMIT??null,browser:browser.version(),playwright:pwVersion,modelAliases:models,rows,files};
async function observe(id,text,product){
 const screens=[];
 for(const width of [768,320]){
 const ctx=await browser.newContext({viewport:{width,height:900},javaScriptEnabled:product,serviceWorkers:"block"});
 await ctx.route("**/*",r=>product&&new URL(r.request().url()).origin===base?r.continue():r.abort());
 const page=await ctx.newPage();page.setDefaultTimeout(15000);
 try{
 if(product){await page.goto(base+"/");await page.evaluate(result=>window.dispatchEvent(new CustomEvent("openai:set_globals",{detail:{globals:{toolOutput:result}}})),text);await page.locator(".canvas-viewport svg [data-element]").first().waitFor();}
 else{if(!/^<!doctype\s+html|^<html[\s>]/i.test(text))throw Error("not a complete HTML document");await page.setContent(text,{waitUntil:"domcontentloaded"});}
 await page.evaluate(()=>document.fonts.ready);
 const data=await page.evaluate(p=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,text:p?[...document.querySelectorAll(".canvas-viewport [data-element]")].filter(e=>e.dataset.visible!=="0").map(e=>e.getAttribute("aria-label")??e.textContent).join("\n"):document.body.innerText}),product);
 // Lexical coverage only; not semantic or aesthetic correctness.
 const lexical={has30:/\b30\b/.test(data.text),has50:/\b50\b/.test(data.text),has45:/\b45\b/.test(data.text),has25:/\b25\b/.test(data.text),has20:/\b20\b/.test(data.text)};
 const path=await save(id+"-"+width+".png",await page.screenshot({fullPage:true}));await save(id+"-"+width+"-observation.json",{...data,lexical});
 screens.push({width,path:path.split("/").at(-1),horizontalOverflow:data.scrollWidth>width+2,lexical});
 }finally{await ctx.close();}
 }
 return screens;
}
async function productCall(text,id){
 const args=JSON.parse(text);await save(id+"-arguments.json",args);
 const r=await fetch(base+"/mcp",{method:"POST",headers:{"content-type":"application/json",accept:"application/json, text/event-stream","MCP-Protocol-Version":"2025-06-18"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:"tools/call",params:{name:"create_brief",arguments:args}}),signal:AbortSignal.timeout(30000)});
 const j=await r.json();await save(id+"-rpc.json",j);
 if(!r.ok||j.error||j.result?.isError||!j.result?.structuredContent?.presentation)throw Error("MCP rejected output: "+JSON.stringify(j.error??j.result?.content).slice(0,300));
 return j.result;
}
async function run(id,model,pipeline,prompt,image){
 const row={id,modelAlias:model,pipeline,status:"BLOCKED"};rows.push(row);
 try{const g=await generate(id,model,prompt,image);row.model=g.meta;row.status=g.status;if(g.status!=="GENERATED"){row.reason=g.reason;return row;}
 const p=pipeline==="external-system";
 await save(id+(p?"-generated.json.txt":"-generated.html"),g.text);
 const rendered=p?await productCall(g.text,id):g.text;
 row.screens=await observe(id,rendered,p);row.status="RECORDED";
 }catch(e){row.status="ERROR";row.reason=String(e.message).slice(0,400);}
 finally{console.log(JSON.stringify({id:row.id,status:row.status,reason:row.reason??null,modelIds:row.model?.modelIds??null}));}
 return row;
}
try{
for(const m of models){
 const n=await run(m+"-native",m,"native",shared+"\n"+htmlContract);
 if(n.status==="RECORDED"){
 const image=join(out,m+"-native-768.png");
 const source=await readFile(join(out,m+"-native-generated.html"),"utf8");
 await run(m+"-repair",m,"generic-render-repair",shared+"\n"+htmlContract+"\nRead ONLY this actual browser screenshot with Read: "+image+" . Compare it with the brief, correct concrete visual or factual defects, or keep the design if no change is needed. Initial HTML:\n"+source,image);
 }else rows.push({id:m+"-repair",modelAlias:m,pipeline:"generic-render-repair",status:"BLOCKED",reason:"Native initial artifact unavailable"});
 await run(m+"-external",m,"external-system",shared+"\n"+productContract);
}
}finally{await browser.close();await writeFile(join(out,"summary.json"),JSON.stringify(report,null,2));}
console.log("MODEL_SLICE "+JSON.stringify(rows.map(x=>({id:x.id,status:x.status,modelIds:x.model?.modelIds??null,cost:x.model?.estimatedCostUsd??null,readConfirmed:x.model?.readConfirmed??null,reason:x.reason??null}))));
