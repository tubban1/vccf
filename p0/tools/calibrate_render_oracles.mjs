import {chromium} from "playwright-core";
import {mkdir,writeFile} from "node:fs/promises";
import {join,resolve} from "node:path";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import {measure,score} from "./render_oracles.mjs";
const out=resolve(process.argv[2]||"");if(!process.argv[2])throw Error("Specify new evidence directory");await mkdir(out,{recursive:false});
const spec={labels:[{id:"body",selector:"#label",minPx:12},{id:"clip-label",selector:"#cliplabel",minPx:12}],containment:[{id:"panel-containment",child:"#child",container:"#panel"}],marks:[{id:"value-geometry",selector:"#bar",axis:"w",value:3,pxPerUnit:30}]};
const html=css=>`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:10px;font:14px Arial;color:#111}#panel{position:relative;width:180px;height:80px;background:#eee}#child{position:absolute;left:10px;top:10px;width:80px;height:40px;background:#478}#clip{width:270px;overflow:hidden;white-space:nowrap}#bar{height:16px;width:90px;background:#478}${css}</style><p id="label">Readable body text</p><div id="panel"><div id="child"></div></div><p id="clip"><span id="cliplabel">Complete difference column</span></p><div id="bar"></div>`;
const cases=[["clean","","PASS",null],["tiny","#label{font-size:6px}","FAIL","body"],["escape","#child{left:140px}","FAIL","panel-containment"],["clip","#clip{width:40px}","FAIL","clip-label"],["wrong-geometry","#bar{width:45px}","FAIL","value-geometry"],["hidden","#label{opacity:0}","FAIL","body"],["offscreen","#label{position:relative;left:1000px}","FAIL","body"]];
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||chromium.executablePath(),headless:true});
const rows=[],files=[];async function save(name,data){const b=Buffer.isBuffer(data)?data:Buffer.from(JSON.stringify(data,null,2)+"\n");await writeFile(join(out,name),b,{flag:"wx"});files.push({path:name,bytes:b.length,sha256:createHash("sha256").update(b).digest("hex")});}
try{for(const [name,css,expected,target] of cases)for(const width of [320,768]){
 const page=await browser.newPage({viewport:{width,height:600},javaScriptEnabled:false,serviceWorkers:"block"});await page.route("**/*",r=>r.abort());try{await page.setContent(html(css));await page.evaluate(()=>document.fonts.ready);const observed=await measure(page,spec),checks=score(spec,observed),actual=target?checks.find(c=>c.id===target).status:checks.every(c=>c.status==="PASS")?"PASS":"FAIL";
 const id=name+"-"+width;await save(id+".png",await page.screenshot({fullPage:true}));await save(id+".json",{spec,observed,checks,expected,target,actual});rows.push({id,target,expected,actual,accepted:actual===expected});}finally{await page.close();}
 }}finally{await browser.close();await writeFile(join(out,"summary.json"),JSON.stringify({scope:"public rendered HTML fault calibration only; not VCCF capability estimates",browser:browser.version(),rows,files},null,2));}
console.log(JSON.stringify({cases:rows.length,matched:rows.filter(r=>r.accepted).length,files:files.length}));assert.ok(rows.length===14&&rows.every(r=>r.accepted),"oracle false positive/negative");
