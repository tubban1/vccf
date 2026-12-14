// Independent, declarative DOM/SVG observations. No SUT imports.
// Canvas/WebGL glyph-level evidence is NOT implied by this measurement.
export async function measure(page,spec){
 return page.evaluate(spec=>{
  const rect=r=>({x:r.x,y:r.y,w:r.width,h:r.height}),bounds=e=>rect(e.getBoundingClientRect());
  const visible=e=>{for(let n=e;n instanceof Element;n=n.parentElement){const s=getComputedStyle(n);if(s.display==="none"||s.visibility==="hidden"||Number(s.opacity)===0)return false;}return true;};
  const get=s=>Array.from(document.querySelectorAll(s));
  function label(e){
   const style=getComputedStyle(e),r=e.getBoundingClientRect();let scale=1;
   if(typeof e.getScreenCTM==="function"){const m=e.getScreenCTM();if(m)scale=Math.min(Math.hypot(m.a,m.b),Math.hypot(m.c,m.d));}
   else if(e.offsetWidth&&e.offsetHeight)scale=Math.min(r.width/e.offsetWidth,r.height/e.offsetHeight);
   const range=document.createRange();range.selectNodeContents(e);let boxes=Array.from(range.getClientRects()).map(rect);
   if(!boxes.length)boxes=[bounds(e)];
   const clips=[];for(let p=e.parentElement;p&&p!==document.body&&p!==document.documentElement;p=p.parentElement){const s=getComputedStyle(p),x=/hidden|clip|auto|scroll/.test(s.overflowX),y=/hidden|clip|auto|scroll/.test(s.overflowY);if(x||y){const b=p.getBoundingClientRect(),sx=p.offsetWidth?b.width/p.offsetWidth:1,sy=p.offsetHeight?b.height/p.offsetHeight:1;clips.push({id:p.id||p.tagName,x,y,bounds:{x:b.x+p.clientLeft*sx,y:b.y+p.clientTop*sy,w:p.clientWidth*sx,h:p.clientHeight*sy}});}}
   return {text:e.textContent.trim(),visible:visible(e),fontPx:parseFloat(style.fontSize)*scale,boxes,clips};
  }
  return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,labels:spec.labels.map(x=>({id:x.id,items:get(x.selector).map(label)})),containment:spec.containment.map(x=>({id:x.id,child:get(x.child).map(bounds),container:get(x.container).map(bounds)})),marks:spec.marks.map(x=>({id:x.id,items:get(x.selector).map(e=>({bounds:bounds(e),visible:visible(e)}))}))};
 },spec);
}
const finite=r=>r&&[r.x,r.y,r.w,r.h].every(Number.isFinite)&&r.w>=0&&r.h>=0;
const outside=(a,b,x=true,y=true,t=1)=>x&&(a.x<b.x-t||a.x+a.w>b.x+b.w+t)||y&&(a.y<b.y-t||a.y+a.h>b.y+b.h+t);
export function score(spec,observed){
 const rows=[],add=(id,status,detail)=>rows.push({id,status,detail});
 add("viewport-overflow",Number.isFinite(observed.scrollWidth)&&Number.isFinite(observed.width)?observed.scrollWidth>observed.width+2?"FAIL":"PASS":"BLOCKED",{width:observed.width,scrollWidth:observed.scrollWidth});
 for(const l of spec.labels){
  const a=observed.labels.find(x=>x.id===l.id)?.items??[];
  if(!a.length){add(l.id,"BLOCKED","Declared label selector absent");continue;}
  const failures=[],unknown=[];
  for(const x of a){
   if(!x.visible||!x.text){failures.push("missing-visible-text");continue;}
   if(!Number.isFinite(x.fontPx)||!x.boxes.length||!x.boxes.every(finite)){unknown.push("font/geometry unavailable");continue;}
   if(x.fontPx<l.minPx)failures.push("small-text");
   for(const r of x.boxes){if(r.x<-1||r.x+r.w>observed.width+1)failures.push("offscreen-text");for(const c of x.clips)if(finite(c.bounds)&&outside(r,c.bounds,c.x,c.y))failures.push("clipped-text");}
  }
  add(l.id,failures.length?"FAIL":unknown.length?"BLOCKED":"PASS",{failures:[...new Set(failures)],unknown,minFontPx:Math.min(...a.map(x=>x.fontPx).filter(Number.isFinite))});
 }
 for(const c of spec.containment){
  const x=observed.containment.find(v=>v.id===c.id);
  if(x?.child.length!==1||x?.container.length!==1||!finite(x.child[0])||!finite(x.container[0]))add(c.id,"BLOCKED","Need one measured child and container");
  else add(c.id,outside(x.child[0],x.container[0],true,true,c.tolerancePx??1)?"FAIL":"PASS",x);
 }
 for(const m of spec.marks){
  const x=observed.marks.find(v=>v.id===m.id)?.items??[];
  if(x.length!==1||!finite(x[0].bounds)||!x[0].visible)add(m.id,"BLOCKED","Need one visible measurable mark");
  else{const actual=x[0].bounds[m.axis],expected=m.value*m.pxPerUnit;add(m.id,Math.abs(actual-expected)>(m.tolerancePx??1)?"FAIL":"PASS",{actual,expected,axis:m.axis,value:m.value});}
 }
 return rows;
}
