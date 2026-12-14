// External black-box SUT check. The fixture is supplied as data from a prior
// public evidence bundle; never import the SUT repository or its dependencies.
import {chromium} from "playwright-core";
import {mkdir,readFile,writeFile} from "node:fs/promises";
import {join,resolve} from "node:path";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import {measure,score} from "./render_oracles.mjs";
const out=process.argv[2],wire=process.argv[3],base=process.env.VCCF_SUT_ORIGIN||"http://127.0.0.1:4182";
if(!out||!wire||!/^http:\/\/127\.0\.0\.1:\d+$/.test(base))throw Error("New evidence directory, external public timeline-wire.json and loopback SUT required");
await mkdir(resolve(out),{recursive:false});
const original=JSON.parse(await readFile(wire,"utf8")).request.arguments;
const corrected=structuredClone(original),track=corrected.story.timeline.tracks.find(t=>t.id==="series");
assert.equal(track.frames[1].x,95);track.containerId="border1";track.frames[1].x=49;
const invalid=structuredClone(corrected);invalid.story.timeline.tracks.find(t=>t.id==="series").frames[1].x=95;
async function call(name,args){const r=await fetch(base+"/mcp",{method:"POST",headers:{"content-type":"application/json",accept:"application/json, text/event-stream","MCP-Protocol-Version":"2025-06-18"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:"tools/call",params:{name,arguments:args}}),signal:AbortSignal.timeout(30000)});return r.json();}
const rows=[],files=[];async function save(name,data){const b=Buffer.isBuffer(data)?data:Buffer.from(JSON.stringify(data,null,2)+"\n");await writeFile(join(out,name),b,{flag:"wx"});files.push({path:name,bytes:b.length,sha256:createHash("sha256").update(b).digest("hex")});}
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||chromium.executablePath(),headless:true,args:["--enable-unsafe-swiftshader","--use-angle=swiftshader"]});
async function present(page,result){await page.goto(base);await page.evaluate(result=>window.dispatchEvent(new CustomEvent("openai:set_globals",{detail:{globals:{toolOutput:result}}})),result);await page.locator(".canvas-viewport svg [data-element]").first().waitFor();}
const containment={labels:[],containment:[{id:"chart-in-frame",child:'svg [data-element="series"]',container:'svg [data-element="border1"]',tolerancePx:1.5}],marks:[]};
try{
 const rejected=await call("create_story",invalid);await save("rejected.json",rejected);assert.ok(rejected.error||rejected.result?.isError);assert.match(JSON.stringify(rejected),/exits declared container/);
 for(const [id,args] of [["historical-overflow",original],["corrected",corrected]]){
  const j=await call("create_story",args);assert.ok(j.result&&!j.result.isError,JSON.stringify(j).slice(0,300));await save(id+"-wire.json",{args,result:j.result});
  for(const width of [320,768,1440]){const p=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});try{await present(p,j.result);const frames=[];for(let i=0;i<=16;i++){const t=i/2;await p.getByRole("slider",{name:"Timeline position"}).fill(String(t));const observed=await measure(p,containment);const check=score(containment,observed).find(x=>x.id==="chart-in-frame");frames.push({t,status:check.status,detail:check.detail});if(t===4)await save(id+"-"+width+"-t4.png",await p.screenshot({fullPage:true}));}const fails=frames.filter(f=>f.status==="FAIL").length;const blocked=frames.filter(f=>f.status==="BLOCKED").length;await save(id+"-"+width+"-frames.json",frames);rows.push({id,width,samples:frames.length,fails,blocked,expected:id==="corrected"?"all-pass":"at-least-one-fail",accepted:!blocked&&(id==="corrected"?fails===0:fails>0)});}finally{await p.close();}}
 }
}finally{await browser.close();await writeFile(join(out,"summary.json"),JSON.stringify({scope:"external black-box engineering containment comparison, one public synthetic fixture, not CAP-R5 validation",sutOrigin:base,browser:browser.version(),rows,files},null,2));}
console.log(JSON.stringify(rows));assert.ok(rows.length===6&&rows.every(r=>r.accepted));
