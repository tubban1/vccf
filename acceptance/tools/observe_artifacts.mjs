// Independent observation of P-0 model artifacts (no product imports).
// HTML cells: rendered with JavaScript disabled, network blocked. HMI cells: replay final create_brief arguments
// through the local MCP server, then render the returned presentation in the product UI.
import {createRequire} from "node:module";
import {readFile, writeFile, readdir, access} from "node:fs/promises";
import {join} from "node:path";
import {createHash} from "node:crypto";
const [,, pwPath, cellsDir] = process.argv;
const {chromium} = createRequire(import.meta.url)(pwPath);
const base = "http://127.0.0.1:4182";
const sha = b => createHash("sha256").update(b).digest("hex");
const exists = p => access(p).then(() => true, () => false);
const browser = await chromium.launch({executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]});
const factChecks = text => {
  const t = text.replace(/\s+/g, " ");
  return {
    mentions30min: /\b30\s*(min|minutes)\b/i.test(t), mentions50min: /\b50\s*(min|minutes)\b/i.test(t),
    mentions45credits: /\b45\b/.test(t), mentions25credits: /\b25\b/.test(t),
    statesFaster20: /20\s*(min|minutes)[^.]{0,60}(fast|quick|sooner|less)|(fast|quick|sav)[^.]{0,40}20\s*(min|minutes)/i.test(t),
    statesCostlier20: /20\s*credits?[^.]{0,60}(more|extra|higher|cost)|(more|extra|cost|pay)[^.]{0,40}20\s*credits?/i.test(t),
    mentionsWaitingExcluded: /wait/i.test(t)
  };
};
async function observeHTML(html, cell, width) {
  const ctx = await browser.newContext({viewport: {width, height: 900}, javaScriptEnabled: false, serviceWorkers: "block"});
  await ctx.route("**/*", r => r.abort());
  const page = await ctx.newPage();
  try {
    await page.setContent(html, {waitUntil: "domcontentloaded", timeout: 15000});
    return await measure(page, cell, width, "body");
  } finally {await ctx.close();}
}
async function measure(page, cell, width, rootSel) {
  await page.evaluate(() => document.fonts.ready);
  const data = await page.evaluate(sel => {
    const root = document.querySelector(sel) || document.body;
    const all = [...root.querySelectorAll("*")];
    const clipped = all.filter(e => {const cs = getComputedStyle(e); return (cs.overflow === "hidden" || cs.textOverflow === "ellipsis") && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) && e.textContent.trim();}).length;
    const textNodes = all.filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
    const sizes = textNodes.map(e => {const r = e.getBoundingClientRect(); let fs = parseFloat(getComputedStyle(e).fontSize); const svg = e.closest("svg"); if (svg && svg.viewBox?.baseVal?.width) fs = fs * svg.getBoundingClientRect().width / svg.viewBox.baseVal.width; return {fs, visible: r.width > 0 && r.height > 0};}).filter(x => x.visible).map(x => x.fs);
    const offscreen = textNodes.filter(e => {const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1);}).length;
    return {scrollWidth: document.documentElement.scrollWidth, innerWidth, height: document.documentElement.scrollHeight, text: root.innerText || root.textContent, textNodes: textNodes.length, minFontPx: sizes.length ? Math.min(...sizes) : null, medianFontPx: sizes.length ? sizes.sort((a, b) => a - b)[Math.floor(sizes.length / 2)] : null, clippedTextContainers: clipped, offscreenTextNodes: offscreen, svgCount: root.querySelectorAll("svg").length};
  }, rootSel);
  const png = await page.screenshot({fullPage: true});
  const name = `observed-${width}.png`;
  await writeFile(join(cellsDir, cell, name), png, {flag: "wx"});
  const {text, ...rest} = data;
  return {width, ...rest, horizontalOverflow: data.scrollWidth > width + 2, facts: factChecks(text), screenshot: name, screenshotSha256: sha(png), textExcerpt: text.slice(0, 400)};
}
async function rpc(name, args) {
  const r = await fetch(base + "/mcp", {method: "POST", headers: {"content-type": "application/json", accept: "application/json, text/event-stream", "MCP-Protocol-Version": "2025-06-18"}, body: JSON.stringify({jsonrpc: "2.0", id: 1, method: "tools/call", params: {name, arguments: args}})});
  return await r.json();
}
async function observeHMI(args, cell, width, result) {
  const ctx = await browser.newContext({viewport: {width, height: 900}, serviceWorkers: "block"});
  await ctx.route("**/*", r => new URL(r.request().url()).origin === base ? r.continue() : r.abort());
  const page = await ctx.newPage(); const errors = []; page.on("pageerror", e => errors.push(e.message.slice(0, 200)));
  try {
    await page.goto(base + "/");
    await page.evaluate(x => window.dispatchEvent(new CustomEvent("openai:set_globals", {detail: {globals: {toolOutput: x}}})), result);
    await page.locator(".canvas-viewport svg [data-element]").first().waitFor({timeout: 15000});
    await page.waitForFunction(() => [...document.querySelectorAll(".canvas-viewport .engine-shell")].every(e => ["ready", "error"].includes(e.dataset.renderState)));
    const m = await measure(page, cell, width, ".canvas-viewport");
    const labels = await page.evaluate(() => [...document.querySelectorAll(".canvas-viewport [data-element]")].map(e => e.getAttribute("aria-label") || "").join("\n"));
    return {...m, factsFromAriaLabels: factChecks(labels), pageErrors: errors};
  } finally {await ctx.close();}
}
const report = [];
for (const cell of (await readdir(cellsDir)).sort()) {
  const dir = join(cellsDir, cell), row = {cell, status: "BLOCKED", files: {}};
  report.push(row);
  try {
    if (await exists(join(dir, "artifact.html"))) {
      const html = await readFile(join(dir, "artifact.html"), "utf8");
      row.files["artifact.html"] = {bytes: Buffer.byteLength(html), sha256: sha(html)};
      row.contract = {startsWithDoctypeOrHtml: /^\s*(<!doctype\s+html|<html[\s>])/i.test(html), hasScript: /<script\b/i.test(html), hasRemote: /\b(src|href)\s*=\s*["']?(https?:)?\/\//i.test(html), under6000: html.length < 6000, chars: html.length};
      row.observations = [];
      for (const w of [320, 768]) row.observations.push(await observeHTML(html, cell, w));
      row.status = "RECORDED";
    } else if (await exists(join(dir, "final-arguments.json"))) {
      const raw = await readFile(join(dir, "final-arguments.json"), "utf8");
      row.files["final-arguments.json"] = {bytes: Buffer.byteLength(raw), sha256: sha(raw)};
      const args = JSON.parse(raw);
      const j = await rpc("create_brief", args);
      await writeFile(join(dir, "replay-rpc.json"), JSON.stringify(j, null, 2), {flag: "wx"});
      const res = j.result;
      row.replay = {rpcError: j.error ?? null, isError: res?.isError ?? null, hasPresentation: !!res?.structuredContent?.presentation, qualityWarnings: res?.structuredContent?.presentation?.quality?.warnings ?? res?.structuredContent?.quality?.warnings ?? null, grammar: args.artboard ? "artboard" : args.document ? "document" : "other"};
      if (!row.replay.hasPresentation) {row.status = "ERROR"; row.reason = "replay rejected"; continue;}
      row.observations = [];
      for (const w of [320, 768]) row.observations.push(await observeHMI(args, cell, w, res));
      row.status = "RECORDED";
    } else row.reason = "no artifact produced";
  } catch (e) {row.status = "ERROR"; row.reason = String(e.message).slice(0, 300);}
  console.log(JSON.stringify({cell, status: row.status, reason: row.reason ?? null}));
}
await browser.close();
await writeFile(join(cellsDir, "..", "observations-" + Date.now() + ".json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report.map(r => ({cell: r.cell, status: r.status, o: (r.observations || []).map(o => ({w: o.width, of: o.horizontalOverflow, minFs: o.minFontPx && +o.minFontPx.toFixed(1), clip: o.clippedTextContainers, off: o.offscreenTextNodes, f: Object.values(o.facts).filter(Boolean).length + "/7"}))}))));
