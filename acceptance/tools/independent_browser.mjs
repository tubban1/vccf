// Independent acceptance probes for Help Me Understand 451afe1.
// No product imports: drives only the local HTTP/MCP server and a pinned playwright-core.
// Inputs: wire request files recorded by a fresh observe run. Outputs: new directory, hashed.
import {createRequire} from "node:module";
import {readFile, writeFile, mkdir} from "node:fs/promises";
import {join, resolve} from "node:path";
import {createHash} from "node:crypto";
import {performance} from "node:perf_hooks";
const [,, pwPath, wireDir, outDir] = process.argv;
const {chromium} = createRequire(import.meta.url)(pwPath);
const base = "http://127.0.0.1:4182", out = resolve(outDir);
await mkdir(out, {recursive: false});
const files = [], results = [];
const sha = b => createHash("sha256").update(b).digest("hex");
async function save(n, d) {const b = Buffer.isBuffer(d) ? d : Buffer.from(JSON.stringify(d, null, 2) + "\n"); await writeFile(join(out, n), b, {flag: "wx"}); files.push({path: n, bytes: b.length, sha256: sha(b)});}
const wire = async id => JSON.parse(await readFile(join(wireDir, id + "-wire.json"), "utf8"));
function record(id, status, detail) {results.push({id, status, detail}); console.log(JSON.stringify({id, status, detail}).slice(0, 400));}
async function rpc(name, args) {
  const r = await fetch(base + "/mcp", {method: "POST", headers: {"content-type": "application/json", accept: "application/json, text/event-stream", "MCP-Protocol-Version": "2025-06-18"}, body: JSON.stringify({jsonrpc: "2.0", id: 1, method: "tools/call", params: {name, arguments: args}})});
  const text = await r.text(); let j = null; try {j = JSON.parse(text)} catch {}
  return {http: r.status, rpcError: j?.error ?? null, isError: j?.result?.isError ?? null, hasPresentation: !!j?.result?.structuredContent?.presentation, message: JSON.stringify(j?.error ?? j?.result?.content ?? text).slice(0, 300), result: j?.result};
}
const browser = await chromium.launch({executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]});
async function open(result, width) {
  const ctx = await browser.newContext({viewport: {width, height: 900}, serviceWorkers: "block"});
  await ctx.route("**/*", r => new URL(r.request().url()).origin === base ? r.continue() : r.abort());
  const page = await ctx.newPage(); const errors = []; page.on("pageerror", e => errors.push(e.message)); page.setDefaultTimeout(12000);
  await page.goto(base + "/");
  await page.evaluate(x => window.dispatchEvent(new CustomEvent("openai:set_globals", {detail: {globals: {toolOutput: x}}})), result);
  await page.locator(".canvas-viewport svg [data-element]").first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.querySelectorAll(".canvas-viewport .engine-shell")].every(e => ["ready", "error"].includes(e.dataset.renderState)));
  return {ctx, page, errors};
}
const rects = page => page.evaluate(() => Object.fromEntries([...document.querySelectorAll(".canvas-viewport svg [data-element]")].map(e => {const r = e.getBoundingClientRect(); return [e.dataset.element, {x: r.x, y: r.y, w: r.width, h: r.height, label: e.getAttribute("aria-label"), visible: e.dataset.visible !== "0"}];})));
const inside = (a, b, tol = 1) => a.x >= b.x - tol && a.y >= b.y - tol && a.x + a.w <= b.x + b.w + tol && a.y + a.h <= b.y + b.h + tol;
const overlap = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
try {
  // T1 timeline containment and playback rate
  const tw = await wire("timeline");
  for (const width of [320, 768, 1440]) {
    const {ctx, page, errors} = await open(tw.result, width);
    const seek = page.getByRole("slider", {name: "Timeline position"});
    const samples = [];
    for (let t = 0; t <= 8; t += 0.5) {await seek.fill(String(t)); await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); const r = await rects(page); samples.push({t, series: r.series, border1: r.border1, border2: r.border2, units: r.units, containedInFrame: inside(r.series, r.border1, 2), overlapWithOtherPanelPx2: Math.round(overlap(r.series, r.border2))});}
    await seek.fill("4"); await save(`timeline-${width}-t4-independent.png`, await page.screenshot({fullPage: true}));
    const bad = samples.filter(s => !s.containedInFrame || s.overlapWithOtherPanelPx2 > 0);
    await save(`timeline-${width}-containment.json`, samples);
    record(`timeline-${width}-animated-element-stays-in-frame`, bad.length ? "FAIL" : "PASS", {samples: samples.length, violatingTimes: bad.map(s => s.t), maxOverlapPx2: Math.max(0, ...samples.map(s => s.overlapWithOtherPanelPx2))});
    // playback rate: play from 0, measure 1500 ms wall
    await seek.fill("0"); await page.getByRole("button", {name: "Play timeline", exact: true}).click();
    const w0 = performance.now(), t0 = await page.evaluate(() => Number(document.querySelector(".composition").dataset.timelineTime));
    await page.waitForTimeout(1500);
    const t1 = await page.evaluate(() => Number(document.querySelector(".composition").dataset.timelineTime)), w1 = performance.now();
    const rate = (t1 - t0) / ((w1 - w0) / 1000);
    record(`timeline-${width}-playback-rate`, Math.abs(rate - 1) < 0.25 ? "PASS" : "FAIL", {rate: +rate.toFixed(3), t0, t1});
    await page.waitForTimeout(7500);
    const end = await page.evaluate(() => ({time: Number(document.querySelector(".composition").dataset.timelineTime), running: document.querySelector(".composition").dataset.timelineRunning}));
    record(`timeline-${width}-stops-at-end-no-repeat`, end.time <= 8.001 && end.running === "false" ? "PASS" : "FAIL", end);
    record(`timeline-${width}-page-errors`, errors.length ? "FAIL" : "PASS", errors);
    await ctx.close();
  }
  // T2 explorer: 2-D state grid, margin edge cases, keyboard, reset control, graphic consistency
  const ew = await wire("explorer");
  for (const width of [320, 1440]) {
    const {ctx, page, errors} = await open(ew.result, width);
    const R = page.getByRole("slider", {name: "Revenue", exact: true}), C = page.getByRole("slider", {name: "Costs", exact: true});
    const grid = [], wrong = [];
    for (let r = 0; r <= 200; r += 25) for (let c = 0; c <= 200; c += 25) {
      await R.fill(String(r)); await C.fill(String(c));
      await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
      const x = await rects(page);
      const expectMargin = r === 0 ? null : Math.round((r - c) / r * 1000) / 10;
      const row = {r, c, revenue: x.revenue.label, cost: x.cost.label, profit: x.profit.label, margin: x.margin.label};
      grid.push(row);
      const ok = row.revenue === "Revenue " + r && row.cost === "Costs " + c && row.profit === "Profit " + (r - c);
      if (!ok) wrong.push(row);
      if (width === 1440 && [[0, 0], [0, 100], [100, 200], [200, 25], [125, 125]].some(([a, b]) => a === r && b === c)) await save(`explorer-plot-r${r}-c${c}.png`, await page.locator('[data-element="plot"]').screenshot());
    }
    await save(`explorer-${width}-grid.json`, grid);
    record(`explorer-${width}-81-state-grid-text`, wrong.length ? "FAIL" : "PASS", {states: grid.length, wrong: wrong.slice(0, 5)});
    const zero = grid.filter(g => g.r === 0).map(g => g.margin);
    record(`explorer-${width}-margin-at-zero-revenue`, zero.every(m => !/NaN|Infinity|undefined/.test(m ?? "")) ? "PASS" : "FAIL", {examples: [...new Set(zero)].slice(0, 4)});
    const sample = grid.find(g => g.r === 200 && g.c === 25);
    record(`explorer-${width}-margin-value`, sample.margin === "Margin 87.5%" || sample.margin === "Margin 88%" ? "PASS" : "FAIL", sample);
    // keyboard
    await R.fill("100"); await C.fill("70"); await page.waitForFunction(() => document.querySelector('[data-element="profit"]')?.getAttribute("aria-label") === "Profit 30");
    await R.focus(); await page.keyboard.press("ArrowRight");
    const kOk = await page.waitForFunction(() => document.querySelector('[data-element="profit"]')?.getAttribute("aria-label") === "Profit 35", null, {timeout: 3000}).then(() => true, () => false);
    const k = await rects(page);
    record(`explorer-${width}-keyboard-arrow`, kOk && k.revenue.label === "Revenue 105" ? "PASS" : "FAIL", {revenue: k.revenue.label, profit: k.profit.label, waitedForCondition: true});
    // reset control
    const resetButtons = await page.getByRole("button", {name: "Reset inputs", exact: true}).count();
    if (resetButtons) {await R.fill("150"); await C.fill("20"); await page.waitForFunction(() => document.querySelector('[data-element="profit"]')?.getAttribute("aria-label") === "Profit 130");
      await page.getByRole("button", {name: "Reset inputs", exact: true}).click();
      await page.waitForFunction(() => document.querySelector('[data-element="profit"]')?.getAttribute("aria-label") === "Profit 30", null, {timeout: 3000}).catch(() => null);
      const z = await rects(page); record(`explorer-${width}-reset-button`, z.revenue.label === "Revenue 100" && z.cost.label === "Costs 70" ? "PASS" : "FAIL", {count: resetButtons, after: [z.revenue.label, z.cost.label]});}
    else record(`explorer-${width}-reset-button`, "NOT_APPLICABLE_NO_CONTROL", {count: 0});
    record(`explorer-${width}-page-errors`, errors.length ? "FAIL" : "PASS", errors);
    await ctx.close();
  }
  // T3 stepped story: traverse every step, boundary disabled state, content changes
  const sw = await wire("step-story");
  for (const width of [320, 1440]) {
    const {ctx, page, errors} = await open(sw.result, width);
    const declared = sw.request.arguments.document.steps.length;
    const narr = []; const visible = [];
    const backDisabledAtStart = await page.getByRole("button", {name: "Back", exact: true}).isDisabled().catch(() => null);
    for (let i = 0; i < declared + 2; i++) {
      const n = await page.evaluate(() => document.querySelector(".canvas-narration")?.textContent ?? null);
      const r = await rects(page); narr.push(n); visible.push(Object.entries(r).filter(([, v]) => v.visible).map(([k]) => k).sort().join(","));
      const next = page.getByRole("button", {name: "Next", exact: true});
      if (!(await next.count()) || await next.isDisabled()) break;
      await next.click();
    }
    const distinct = new Set(narr).size;
    record(`step-story-${width}-all-steps-reachable`, distinct === declared ? "PASS" : "FAIL", {declared, distinctNarrations: distinct, visited: narr.length, backDisabledAtStart, visibleSetsDistinct: new Set(visible).size});
    record(`step-story-${width}-page-errors`, errors.length ? "FAIL" : "PASS", errors);
    await ctx.close();
  }
  // T4 320px layout: text overlap/out-of-canvas in all four fixtures at actual render
  for (const id of ["brief", "step-story", "timeline", "explorer"]) {
    const w = await wire(id);
    const {ctx, page} = await open(w.result, 320);
    const r = await rects(page), canvas = await page.evaluate(() => {const b = document.querySelector(".canvas-viewport svg").getBoundingClientRect(); return {x: b.x, y: b.y, w: b.width, h: b.height};});
    const texts = await page.evaluate(() => [...document.querySelectorAll(".canvas-viewport svg [data-element] text, .canvas-viewport svg [data-element] foreignObject")].map(t => {const b = t.getBoundingClientRect(); const fs = parseFloat(getComputedStyle(t).fontSize) || null; return {el: t.closest("[data-element]").dataset.element, fs, h: b.height};}));
    const outside = Object.entries(r).filter(([, v]) => v.visible && !inside(v, canvas, 2)).map(([k]) => k);
    const minFs = texts.map(t => t.fs).filter(Boolean);
    record(`${id}-320-elements-inside-canvas`, outside.length ? "FAIL" : "PASS", {outside});
    record(`${id}-320-min-rendered-font-px`, minFs.length ? (Math.min(...minFs) * canvas.w / (w.result.structuredContent.presentation.document.canvas.width) >= 9 ? "PASS" : "WARN") : "NOT_OBSERVED", {minDeclaredPx: minFs.length ? Math.min(...minFs) : null, scale: +(canvas.w / w.result.structuredContent.presentation.document.canvas.width).toFixed(3)});
    await ctx.close();
  }
  // T5 fault injection: invalid inputs must be rejected, not rendered as success
  const b = sw.request.arguments, t = tw.request.arguments, e = ew.request.arguments;
  const clone = x => structuredClone(x);
  const faults = [
    ["duplicate-element-id", "create_brief", (() => {const a = clone(b); delete a.story; a.document.elements.push(clone(a.document.elements[0])); return a;})()],
    ["element-outside-canvas", "create_brief", (() => {const a = clone(b); delete a.story; a.document.elements[0].x = 5000; return a;})()],
    ["negative-size", "create_brief", (() => {const a = clone(b); delete a.story; a.document.elements[0].w = -10; return a;})()],
    ["unknown-kind", "create_brief", (() => {const a = clone(b); delete a.story; a.document.elements[0].kind = "hologram"; return a;})()],
    ["nan-coordinate", "create_brief", (() => {const a = clone(b); delete a.story; a.document.elements[0].y = "NaN"; return a;})()],
    ["timeline-track-missing-element", "create_story", (() => {const a = clone(t); a.story.timeline.tracks[0].id = "ghost"; return a;})()],
    ["timeline-frame-beyond-duration", "create_story", (() => {const a = clone(t); a.story.timeline.tracks[0].frames.push({at: 99, x: 1, y: 1}); return a;})()],
    ["timeline-moves-element-out-of-canvas", "create_story", (() => {const a = clone(t); a.story.timeline.tracks[0].frames[1].x = 4000; return a;})()],
    ["explorer-formula-unknown-variable", "create_explorer", (() => {const a = clone(e); a.explorer.formulas[0].a.id = "zz"; return a;})()],
    ["explorer-initial-outside-range", "create_explorer", (() => {const a = clone(e); a.explorer.variables[0].initial = 999; return a;})()],
    ["explorer-binding-unknown-element", "create_explorer", (() => {const a = clone(e); a.explorer.bindings[0].element = "ghost"; return a;})()],
    ["empty-document", "create_brief", {document: {title: "x", elements: []}}]
  ];
  const faultRows = [];
  for (const [id, tool, args] of faults) {const r = await rpc(tool, args); const rejected = !!(r.rpcError || r.isError || !r.hasPresentation); faultRows.push({id, tool, rejected, http: r.http, message: r.message}); record(`fault-${id}`, rejected ? "PASS" : "FAIL", {rejected, message: r.message.slice(0, 160)});}
  await save("fault-injection.json", faultRows);
  // T6 render endpoint: time on stepped story must be explicit error; time beyond duration rejected
  const step = sw.result.structuredContent.presentation, tl = tw.result.structuredContent.presentation;
  const toWork = p => ({format: "world2-work-1", mode: p.mode, document: p.document, ...(p.story ? {story: p.story} : {}), ...(p.explorer ? {explorer: p.explorer} : {})});
  for (const [id, args, expectError] of [["stepped-story-time-2", {work: toWork(step), format: "png", time: 2}, true], ["timeline-time-99", {work: toWork(tl), format: "png", time: 99}, true], ["timeline-time-4", {work: toWork(tl), format: "png", time: 4}, false]]) {
    const r = await rpc("render_work", args);
    const errored = !!(r.rpcError || r.isError);
    const envError = /Executable doesn't exist|browserType.launch/.test(r.message);
    const img = r.result?.structuredContent ?? null;
    record(`render-${id}`, envError ? "ENV_ERROR" : errored === expectError ? "PASS" : "FAIL", {expectError, errored, http: r.http, message: r.message.slice(0, 200), structuredKeys: img ? Object.keys(img) : null});
    if (!errored && img?.data) await save(`render-${id}.png`, Buffer.from(img.data, "base64"));
  }
} finally {
  await browser.close();
  await writeFile(join(out, "summary.json"), JSON.stringify({scope: "independent acceptance probes; not a VCCF capability score", browser: "Chrome (system)", results, files}, null, 2));
}
