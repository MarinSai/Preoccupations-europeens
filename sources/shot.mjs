import puppeteer from 'puppeteer-core';
const [,, file, out, w, hover] = process.argv;
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: +w, height: 900, deviceScaleFactor: 2 });
await p.goto('file://' + file, { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 600));
if (hover) { const [r, i] = hover.split(','); const rects = await p.$$('rect.cible'); const idx = +r; await rects[idx].hover(); await new Promise(r => setTimeout(r, 300)); }
await p.screenshot({ path: out, fullPage: true });
await b.close();
