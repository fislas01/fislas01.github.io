// Genera public/cv/Franco-Islas-CV-ES.pdf y -EN.pdf a partir de cv/contenido.mjs.
// Uso: node cv/generar.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { cv, comunes } from './contenido.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const fuente = (p) => fs.readFileSync(path.join(raiz, 'node_modules', p)).toString('base64');
const fraunces = fuente('@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2');
const inter = fuente('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function html(lang) {
  const c = cv[lang];
  const s = c.secciones;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${comunes.nombre} – CV</title>
<style>
@font-face{font-family:'Fraunces';src:url(data:font/woff2;base64,${fraunces}) format('woff2');font-weight:100 900}
@font-face{font-family:'Inter';src:url(data:font/woff2;base64,${inter}) format('woff2');font-weight:100 900}
@page{size:A4;margin:14mm 15mm 13mm}
*{box-sizing:border-box}
body{margin:0;font-family:'Inter',sans-serif;font-size:9.4pt;line-height:1.42;color:#1c1e26;font-variant-ligatures:none}
a{color:inherit;text-decoration:none}
header{border-bottom:1.5pt solid #0f6e6e;padding-bottom:9pt;margin-bottom:10pt}
h1{font-family:'Fraunces',serif;font-weight:560;font-size:25pt;line-height:1;margin:0 0 5pt;letter-spacing:-.01em;font-variation-settings:'opsz' 96}
.titulo{font-size:10pt;font-weight:600;color:#0f6e6e;margin:0 0 5pt}
.datos{font-size:8.6pt;color:#4a4d57;margin:0}
.datos span+span:before{content:' · '}
h2{font-family:'Inter',sans-serif;font-size:8.4pt;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#0f6e6e;margin:12pt 0 5pt;break-after:avoid}
p{margin:0}
.puesto{margin-bottom:8pt;break-inside:avoid}
.fila{display:flex;justify-content:space-between;gap:12pt;align-items:baseline}
.cargo{font-weight:650;font-size:10pt}
.periodo{font-size:8.6pt;color:#4a4d57;white-space:nowrap}
.org{font-size:8.8pt;color:#4a4d57;margin:1pt 0 3pt}
ul{margin:0;padding-left:12pt}
li{margin:0 0 2pt}
li::marker{color:#8c5a12}
.form{margin-bottom:4pt;break-inside:avoid}
.form .t{font-weight:600}
.form .i{color:#4a4d57;font-size:8.8pt}
.herr{display:grid;grid-template-columns:30mm 1fr;gap:2pt 8pt}
.herr dt{font-weight:600}
.herr dd{margin:0}
.peq{font-size:8.8pt;color:#4a4d57}
</style></head><body>
<header>
  <h1>${comunes.nombre}</h1>
  <p class="titulo">${esc(c.titulo)}</p>
  <p class="datos"><span>${c.ubicacion}</span><span><a href="mailto:${comunes.email}">${comunes.email}</a></span><span><a href="https://www.${comunes.linkedin}/">${comunes.linkedin}</a></span><span><a href="https://${comunes.portfolio}/${lang === 'en' ? 'en/' : ''}?ref=cv-${lang}">${comunes.portfolio}</a></span></p>
  <p class="datos">${esc(c.disponibilidad)}</p>
</header>
<h2>${s.perfil}</h2>
<p>${esc(c.perfil)}</p>
<h2>${s.experiencia}</h2>
${c.experiencia.map((e) => `<div class="puesto">
  <div class="fila"><span class="cargo">${esc(e.cargo)}</span><span class="periodo">${e.periodo}</span></div>
  <p class="org">${esc(e.org)}</p>
  <ul>${e.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
</div>`).join('')}
<h2>${s.formacion}</h2>
${c.formacion.map(([t, i, a]) => `<div class="form fila"><div><span class="t">${esc(t)}</span><br><span class="i">${esc(i)}</span></div><span class="periodo">${a}</span></div>`).join('')}
<p class="peq" style="margin-top:4pt"><strong style="color:#1c1e26">${s.complementaria}:</strong> ${esc(c.complementaria)}</p>
<h2>${s.herramientas}</h2>
<dl class="herr">${c.herramientas.map(([d, v]) => `<dt>${esc(d)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
<h2>${s.idiomas}</h2>
<p>${esc(c.idiomas)}</p>
</body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage();
for (const lang of ['es', 'en']) {
  await page.setContent(html(lang), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const destino = path.join(raiz, 'public', 'cv', cv[lang].archivo);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  await page.pdf({ path: destino, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: false });
  console.log('Generado:', destino);
}
await browser.close();
