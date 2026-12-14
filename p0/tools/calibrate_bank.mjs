// Independent public browser calibration; do not import the SUT.
// Expected verdicts are removed before rendering or observing each case.
import {chromium} from "playwright-core";
import {readFile,mkdir,writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {resolve,join} from "node:path";
import {measure,score} from "./render_oracles.mjs";
const bank=JSON.parse(await readFile(new URL("../calibration-bank.json",import.meta.url),"utf8"));
const sha=b=>createHash("sha256").update(b).digest("hex");
if(!process.argv[2])throw Error("new output directory required");
const out=resolve(process.argv[2]);await mkdir(out,{recursive:false});
const records=[],files=[];
async function put(name,value){const data=Buffer.isBuffer(value)?value:Buffer.from(JSON.stringify(value,null,2)+"\n");await writeFile(join(out,name),data,{flag:"wx"});files.push({path:name,bytes:data.length,sha256:sha(data)});}
const css="body{margin:0;font:16px Arial,sans-serif;background:#fff;color:#17252a}main{margin:16px;max-width:600px}button{font:inherit;margin:4px}svg{display:block;overflow:visible}*{box-sizing:border-box}";
const wrap=(html,extra="")=>'<meta charset="utf-8"><style>'+css+extra+'</style><main>'+html+'</main>';
const near=(a,b,t=.6)=>Number.isFinite(a)&&Math.abs(a-b)<=t;
const result=(ok,detail)=>({status:ok?"PASS":"FAIL",detail});
const scenarioSpec=v=>({total:25+v,initial:10+v%5});
const timelineSpec=v=>[20+v,80+v,130+v,180+v,240+v];
function layout(c){const styles={small:"font-size:7px",clip:"height:9px;overflow:hidden",hidden:"visibility:hidden",overflow:"width:1000px",offscreen:"position:absolute;left:-160px"};return wrap('<section id="frame" style="'+(styles[c.fault]??"")+'"><span id="target" style="display:block;'+(c.fault==="small"?"font-size:7px":"font-size:16px")+'">Read the complete label '+c.variant+'</span></section>');}
function geometry(c){
 const x=20+c.variant,y=20,w=70+c.variant*2,h=60+c.variant;
 const pts=[[x,y],[x+w+(c.fault==="wrong-vertex"?12:0),y],[x+w,y+h],[x,y+h]];
 return wrap('<svg width="270" height="180" viewBox="0 0 270 180"><path id="shape" d="M'+pts.map(p=>p.join(",")).join(" L")+(c.fault==="open"?"":" Z")+'" fill="#cbe3e7" stroke="#203c48"/></svg>');
}
function mapping(c){
 const values=[0,8+c.variant,8+c.variant,20+c.variant];
 return wrap('<svg width="280" height="165" viewBox="0 0 280 165">'+values.map((v,i)=>'<rect id="bar'+i+'" x="'+(50+(i===2&&c.fault==="wrong-baseline"?9:0))+'" y="'+(12+i*38)+'" width="'+((v+(i===1&&c.fault==="wrong-width"?5:0))*3)+'" height="18" fill="#427e87"/><text id="value'+i+'" x="4" y="'+(26+i*38)+'" font-size="13">'+(v+(i===3&&c.fault==="wrong-label"?1:0))+'</text>').join("")+'</svg>');
}
function scenario(c){
 const fault=c.fault??"",{total,initial}=scenarioSpec(c.variant);
 return wrap('<label for="input">Hidden</label><input id="input" type="range" min="0" max="'+(total-(fault==="range"?1:0))+'" step="1" value="'+initial+'" '+(fault==="disabled"?"disabled":"")+'><output id="remaining"></output><button id="reset">Reset</button><div id="marks">'+Array.from({length:total},()=>'<i class="unit"></i>').join("")+'</div><script>const slider=document.querySelector("#input"),out=document.querySelector("#remaining"),marks=[...document.querySelectorAll(".unit")];function draw(){let n='+total+'-Number(slider.value);out.textContent=String(n'+(fault==="arithmetic"?'+1':'')+');marks.forEach((m,i)=>m.hidden=i>=n'+(fault==="stale-mark"?'+(n==='+String(total-initial)+'?0:1)':'')+')}slider.addEventListener("input",draw);document.querySelector("#reset").onclick=()=>{slider.value="'+(initial-(fault==="reset"?1:0))+'";draw()};draw();</script>',".unit{display:inline-block;width:8px;height:8px;background:#246d54;margin:2px}.unit[hidden]{display:none}output{display:block;font-size:22px}");
}
function timeline(c){
 const f=c.fault??"",correct=timelineSpec(c.variant),xs=f==="reverse"?[...correct].reverse():f==="wrong-order"?[correct[0],correct[4],correct[1],correct[2],correct[3]]:correct;
 return wrap('<svg width="280" height="115" viewBox="0 0 280 115"><rect x="3" y="70" width="274" height="36" fill="#cbe9f1"/><path d="M105 83 Q130 5 155 83" fill="none" stroke="#73513e" stroke-width="4"/><rect x="255" y="10" width="16" height="65" fill="#9e804a"/><g id="boat"><path d="M0 0 L24 0 L19 8 L4 8 Z" fill="#2a697a"/><circle class="lamp" cx="12" cy="-3" r="3" fill="orange"/>'+(f==="extra-lamp"?'<circle class="lamp" cx="18" cy="-3" r="3" fill="orange"/>':'')+'</g></svg><button id="play">Play</button><button id="pause">Pause</button><button id="replay">Replay</button><script>const xs='+JSON.stringify(xs)+';let i=0,timer=null;const draw=()=>document.querySelector("#boat").setAttribute("transform","translate("+xs[i]+" 82)");const stop=()=>{clearInterval(timer);timer=null};document.querySelector("#play").onclick=()=>{if(!timer&&i<4)timer=setInterval(()=>{i=Math.min(4,i+1);draw();if(i===4)stop()},200)};document.querySelector("#pause").onclick=()=>{'+(f==="pause"?"":"stop()")+'};document.querySelector("#replay").onclick=()=>{stop();'+(f==="replay"?"":"i=0;")+'draw()};draw();</script>');
}
function defect(c){
 const f=c.fault??"";
 return wrap('<section id="box" style="position:relative;height:80px;'+(f==="clip"?"height:13px;overflow:hidden":"")+'"><span id="a" style="position:absolute;top:0;left:0;'+(f==="small"?"font-size:7px":"")+'">First label '+c.variant+'</span><span id="b" style="position:absolute;top:'+(f==="overlap"?2:32)+'px;left:'+(f==="offscreen"?-130:0)+'px;'+(f==="hidden"?"opacity:0":"")+'">Second label</span></section>');
}
const renderers={R1:layout,R2:geometry,R3:mapping,R4:scenario,R5:timeline,P5:defect};
async function oracle(page,c){
 if(c.family==="R1"){const spec={labels:[{id:"target",selector:"#target",minPx:12}],containment:[],marks:[]};const obs=await measure(page,spec),rows=score(spec,obs);return result(rows.every(x=>x.status==="PASS"),{rows,obs});}
 if(c.family==="R2"){
  const x=20+c.variant,y=20,w=70+c.variant*2,h=60+c.variant;
  const obs=await page.locator("#shape").evaluate((p,{x,y,w,h})=>{const length=p.getTotalLength(),at=t=>{const q=p.getPointAtLength(t);return [q.x,q.y]};return {length,start:at(0),vertex:at(w),end:at(length),inside:p.isPointInFill(new DOMPoint(x+w/2,y+h/2)),outside:p.isPointInFill(new DOMPoint(x-5,y-5))};},{x,y,w,h});
  return result(near(obs.length,2*(w+h))&&near(obs.start[0],x)&&near(obs.start[1],y)&&near(obs.vertex[0],x+w)&&near(obs.vertex[1],y)&&near(obs.end[0],x)&&near(obs.end[1],y)&&obs.inside&&!obs.outside,obs);
 }
 if(c.family==="R3"){
  const values=[0,8+c.variant,8+c.variant,20+c.variant],spec={labels:[],containment:[],marks:values.map((value,i)=>({id:"bar"+i,selector:"#bar"+i,axis:"w",value,pxPerUnit:3,tolerancePx:.6}))};
  const obs=await measure(page,spec),rows=score(spec,obs),labels=await page.locator("svg text").allTextContents(),bases=obs.marks.map(x=>x.items[0]?.bounds.x);
  return result(rows.every(x=>x.status==="PASS")&&labels.length===4&&labels.every((s,i)=>s===String(values[i]))&&bases.every(x=>near(x,bases[0])),{rows,labels,bases});
 }
 if(c.family==="R4"){
  const {total,initial}=scenarioSpec(c.variant);
  const snapshot=()=>page.evaluate(()=>{const e=document.querySelector("#input");return {value:Number(e.value),min:Number(e.min),max:Number(e.max),step:Number(e.step),disabled:e.disabled,remaining:Number(document.querySelector("#remaining").textContent),marks:[...document.querySelectorAll(".unit")].filter(x=>getComputedStyle(x).display!=="none").length}});
  const first=await snapshot();
  const trace=await page.evaluate(total=>{const e=document.querySelector("#input"),a=[];for(let n=0;n<=total;n++){e.value=String(n);e.dispatchEvent(new Event("input",{bubbles:true}));a.push({input:Number(e.value),remaining:Number(document.querySelector("#remaining").textContent),marks:[...document.querySelectorAll(".unit")].filter(x=>getComputedStyle(x).display!=="none").length});}return a},total);
  let keyboard=false;if(!first.disabled){await page.locator("#input").press("Home");await page.locator("#input").press("ArrowRight");keyboard=Number(await page.locator("#input").inputValue())===1}
  await page.locator("#reset").click();const reset=await snapshot();
  return result(first.value===initial&&first.min===0&&first.max===total&&first.step===1&&!first.disabled&&first.remaining===total-initial&&first.marks===total-initial&&trace.every((t,n)=>t.input===n&&t.remaining===total-n&&t.marks===total-n)&&keyboard&&reset.value===initial&&reset.remaining===total-initial&&reset.marks===total-initial,{first,trace,keyboard,reset});
 }
 if(c.family==="R5"){
  const sample=()=>page.evaluate(()=>{const g=document.querySelector("#boat"),s=g.ownerSVGElement.getBoundingClientRect(),r=g.getBoundingClientRect();return {x:r.left-s.left,lamps:[...g.querySelectorAll(".lamp")].filter(x=>getComputedStyle(x).display!=="none"&&x.getBoundingClientRect().width>0).length}});
  const click=id=>page.locator(id).evaluate(e=>e.click()),xs=timelineSpec(c.variant);
  const start=await sample();await click("#play");await page.clock.runFor(200);const moving=await sample();await click("#pause");const paused=await sample();await page.clock.runFor(400);const after=await sample();await click("#play");await page.clock.runFor(600);const end=await sample();await click("#replay");const replay=await sample();
  return result(near(start.x,xs[0])&&near(moving.x,xs[1])&&near(paused.x,moving.x)&&near(after.x,paused.x)&&near(end.x,xs[4])&&near(replay.x,xs[0])&&[start,moving,paused,after,end,replay].every(x=>x.lamps===1),{start,moving,paused,after,end,replay});
 }
 const spec={labels:[{id:"a",selector:"#a",minPx:12},{id:"b",selector:"#b",minPx:12}],containment:[],marks:[]},obs=await measure(page,spec),rows=score(spec,obs);
 const boxes=obs.labels.map(x=>x.items[0]?.boxes[0]),overlap=boxes.length===2&&boxes.every(Boolean)&&Math.min(boxes[0].x+boxes[0].w,boxes[1].x+boxes[1].w)-Math.max(boxes[0].x,boxes[1].x)>2&&Math.min(boxes[0].y+boxes[0].h,boxes[1].y+boxes[1].h)-Math.max(boxes[0].y,boxes[1].y)>2;
 return result(rows.every(x=>x.status==="PASS")&&!overlap,{rows,overlap,obs});
}
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||chromium.executablePath(),headless:true});
try{
 const context=await browser.newContext({serviceWorkers:"block",reducedMotion:"reduce"});
 await context.route("**/*",r=>r.abort());
 for(const c of bank.cases){
  const page=await context.newPage();let observed,errors=[];
  try{
   page.on("pageerror",e=>errors.push(e.message));await page.setViewportSize({width:c.width,height:480});
   if(c.family==="R5"){await page.clock.install({time:new Date("2026-01-01T00:00:00Z")});await page.clock.pauseAt(new Date("2026-01-01T00:00:01Z"));}
   const {expected,...input}=c;await page.setContent(renderers[c.family](input));await page.evaluate(()=>document.fonts.ready);
   observed=await oracle(page,input);if(errors.length)throw Error(errors.join("; "));
   if(c.family==="R5")await page.clock.resume();
   await put(c.id+".png",await page.screenshot({fullPage:true,timeout:10000}));
  }catch(e){observed={status:"ERROR",detail:String(e.message).slice(0,300)};}
  finally{await page.close();}
  await put(c.id+".json",{case:c,observed});records.push({id:c.id,family:c.family,width:c.width,expected:c.expected,observed:observed.status,calibration:observed.status===c.expected?"PASS":"FAIL"});console.log(c.id,records.at(-1).calibration);
 }
 await context.close();
 const report={schema:bank.schema,scope:bank.scope,bankSha256:sha(JSON.stringify(bank)),browser:browser.version(),node:process.version,rows:records,files};
 await put("summary.json",report);
 console.log(JSON.stringify({cases:records.length,passed:records.filter(x=>x.calibration==="PASS").length,errors:records.filter(x=>x.observed==="ERROR").length,byFamily:Object.fromEntries(Object.keys(renderers).map(f=>[f,{cases:records.filter(x=>x.family===f).length,passed:records.filter(x=>x.family===f&&x.calibration==="PASS").length}]))}));
 if(records.length!==120||records.some(x=>x.calibration!=="PASS"))process.exitCode=1;
}finally{await browser.close()}
