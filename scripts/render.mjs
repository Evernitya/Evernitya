// 生成主页 SVG 卡片：node scripts/render.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets');
fs.mkdirSync(OUT, { recursive: true });

const P = {
  light: {
    bg: '#FAF8F4', card: '#FFFFFF', ink: '#23211D', muted: '#77716A',
    faint: '#A9A296', line: '#E6DFD5', accent: '#C96F4A', soft: '#F3E6DE',
    chip: '#F4F0E8', sky1: '#F3E9DC', sky2: '#FAF8F4', hill1: '#E8D5C4', hill2: '#D9B49B', hill3: '#B98263',
  },
  dark: {
    bg: '#151412', card: '#1D1B18', ink: '#F3EFE7', muted: '#9A948A',
    faint: '#6F6A61', line: '#302D28', accent: '#E08A63', soft: '#2B211C',
    chip: '#26231F', sky1: '#1A1C26', sky2: '#151412', hill1: '#25242B', hill2: '#2F2A2E', hill3: '#3D3030',
  },
};
const SERIF = "Georgia,'Songti SC',STSong,'Noto Serif SC','Noto Serif CJK SC',serif";
const SANS = "-apple-system,'PingFang SC','Helvetica Neue',Arial,sans-serif";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const work = [
  { slug: 'nocturne', name: 'Nocturne', sub: '薇丝珀 · QQ 官方机器人', desc: '像真实群友一样说话的 QQ 机器人：短句口语、有脾气，能看图、发语音、发邮件、搜索和记人。', tags: ['Cloudflare Workers', 'D1', 'Gemini Function Calling'], url: 'https://github.com/Evernitya/nocturne' },
  { slug: 'tank-arena', name: 'tank-arena', sub: '弹壳回廊', desc: '经典坦克动荡规则的 AI 坦克对战沙盒，支持混战、组队与本地脚本存档。', tags: ['JavaScript', 'Canvas', 'Web Worker'], url: 'https://github.com/Evernitya/tank-arena' },
  { slug: 'love-site', name: 'love-site', sub: '恋爱日记', desc: '记录与提醒的小站点，Pages 加 D1 / KV，安静地放在时间里。', tags: ['Cloudflare Pages', 'D1', 'KV'], url: 'https://github.com/Evernitya/love-site' },
  { slug: 'rb-script', name: 'Rb-Script', sub: 'Roblox 云端脚本', desc: 'Rb 云端脚本仓库，写点玩具，也修点东西。', tags: ['Luau', 'Roblox'], url: 'https://github.com/Evernitya/Rb-Script' },
];

const stars = (t, w, h, seed = 7) => {
  let s = seed, out = '';
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const n = t === 'light' ? 10 : 46;
  for (let i = 0; i < n; i++) {
    const x = Math.round(rnd() * w), y = Math.round(rnd() * h * 0.62), r = +(0.6 + rnd() * 1.4).toFixed(1);
    const op = +(0.25 + rnd() * 0.55).toFixed(2);
    const cls = t === 'dark' ? ' class="tw"' : '';
    const style = cls ? ` style="animation-delay:${(rnd() * 4).toFixed(1)}s"` : '';
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${t === 'dark' ? '#F3EFE7' : '#C96F4A'}" opacity="${op}"${cls}${style}/>`;
  }
  return out;
};

const defs = (t) => {
  const p = P[t];
  return `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky1}"/><stop offset="1" stop-color="${p.sky2}"/></linearGradient><linearGradient id="moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t === 'dark' ? '#F7E8D8' : '#F2D9C7'}"/><stop offset="1" stop-color="${p.accent}"/></linearGradient></defs>`;
};

const css = `<style>@keyframes tw{0%,100%{opacity:.35}50%{opacity:1}}.tw{animation:tw 4.2s ease-in-out infinite}@keyframes drift{0%,100%{transform:translateX(0)}50%{transform:translateX(14px)}}.drift{animation:drift 9s ease-in-out infinite}@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.rise{animation:rise .9s cubic-bezier(.2,.7,.2,1) both}@media (prefers-reduced-motion:reduce){.tw,.drift,.rise{animation:none}}</style>`;

function hero(t, narrow) {
  const p = P[t];
  const W = narrow ? 520 : 900;
  const H = narrow ? 430 : 350;
  const night = t === 'dark';
  const moonX = narrow ? 420 : 720, moonY = narrow ? 86 : 92, moonR = narrow ? 38 : 46;
  const textY = narrow ? 236 : 150;
  const titleSize = narrow ? 66 : 82;
  const hillsY = narrow ? 320 : 262;
  const a11y = 'Evernity — 独立思考，明辨是非。一个把想法做成小东西的开发者。';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${a11y}" font-family="${SERIF}">
<title>${esc(a11y)}</title>${defs(t)}${css}
<rect width="${W}" height="${H}" fill="url(#sky)"/>
${stars(t, W, H)}
<g class="drift"><ellipse cx="${moonX - 120}" cy="${moonY + 18}" rx="${narrow ? 70 : 100}" ry="7" fill="${p.ink}" opacity="0.05"/><ellipse cx="${moonX + 80}" cy="${moonY + 70}" rx="${narrow ? 64 : 88}" ry="6" fill="${p.ink}" opacity="0.04"/></g>
<circle cx="${moonX}" cy="${moonY}" r="${moonR + 18}" fill="${p.accent}" opacity="${night ? 0.12 : 0.14}"/>
<circle cx="${moonX}" cy="${moonY}" r="${moonR}" fill="url(#moon)"/>
<circle cx="${moonX - 12}" cy="${moonY - 8}" r="${moonR * 0.16}" fill="${p.accent}" opacity="0.25"/>
<circle cx="${moonX + 14}" cy="${moonY + 10}" r="${moonR * 0.1}" fill="${p.accent}" opacity="0.22"/>
<g class="rise">
  <rect x="${narrow ? 32 : 64}" y="${narrow ? 64 : 70}" width="26" height="3" fill="${p.accent}"/>
  <text x="${narrow ? 32 : 64}" y="${narrow ? 98 : 104}" font-family="${SANS}" font-size="${narrow ? 11 : 12}" letter-spacing="3.6" fill="${p.muted}">DEVELOPER · NIGHT OWL</text>
  <text x="${narrow ? 30 : 60}" y="${textY}" font-size="${titleSize}" font-weight="700" letter-spacing="-1.5" fill="${p.ink}">Evernity</text>
  <text x="${narrow ? 32 : 64}" y="${narrow ? 276 : 190}" font-size="${narrow ? 19 : 22}" fill="${p.ink}">独立思考，明辨是非</text>
  <text x="${narrow ? 32 : 64}" y="${narrow ? 306 : 222}" font-family="${SANS}" font-size="${narrow ? 12.5 : 13.5}" fill="${p.muted}">把想法做成能跑的小东西 · lyxowo.top</text>
</g>
<path d="M0 ${hillsY + 26} C${W * 0.18} ${hillsY - 10}, ${W * 0.32} ${hillsY + 34}, ${W * 0.5} ${hillsY + 6} S${W * 0.82} ${hillsY - 22}, ${W} ${hillsY + 14} V${H} H0 Z" fill="${p.hill1}" opacity="0.75"/>
<path d="M0 ${hillsY + 54} C${W * 0.22} ${hillsY + 26}, ${W * 0.4} ${hillsY + 70}, ${W * 0.58} ${hillsY + 42} S${W * 0.85} ${hillsY + 34}, ${W} ${hillsY + 52} V${H} H0 Z" fill="${p.hill2}" opacity="0.7"/>
<path d="M0 ${hillsY + 78} C${W * 0.25} ${hillsY + 62}, ${W * 0.45} ${hillsY + 92}, ${W * 0.66} ${hillsY + 72} S${W * 0.88} ${hillsY + 70}, ${W} ${hillsY + 80} V${H} H0 Z" fill="${p.hill3}" opacity="0.72"/>
<circle cx="${narrow ? 80 : 120}" cy="${hillsY + 28}" r="2" fill="${p.bg}" opacity="0.6"/><circle cx="${narrow ? 96 : 150}" cy="${hillsY + 42}" r="1.5" fill="${p.bg}" opacity="0.5"/>
</svg>`;
}

function label(t, narrow, en, zh) {
  const p = P[t];
  const W = narrow ? 520 : 900, H = narrow ? 66 : 64;
  const a11y = `${zh} · ${en.toLowerCase()}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(a11y)}" font-family="${SERIF}">
<title>${esc(a11y)}</title>${css}
<rect x="0" y="8" width="3" height="42" fill="${p.accent}"/>
<text x="18" y="25" font-family="${SANS}" font-size="10.5" letter-spacing="3.2" fill="${p.muted}">${esc(en)}</text>
<text x="18" y="48" font-size="21" font-weight="700" fill="${p.ink}">${esc(zh)}</text>
<line x1="${narrow ? 170 : 150}" y1="43" x2="${W}" y2="43" stroke="${p.line}" stroke-width="1"/>
</svg>`;
}

function workCard(t, narrow, it, idx) {
  const p = P[t];
  const W = narrow ? 520 : 900, H = narrow ? 150 : 118;
  const chipY = narrow ? 119 : 96;
  let chips = '', cx = 28;
  const tagFont = narrow ? 10.5 : 11;
  for (const tg of it.tags) {
    const w = Math.round(tg.length * tagFont * 0.58 + 22);
    chips += `<rect x="${cx}" y="${chipY - 15}" width="${w}" height="22" rx="11" fill="${p.chip}"/><text x="${cx + w / 2}" y="${chipY}" font-family="${SANS}" font-size="${tagFont}" fill="${p.muted}" text-anchor="middle">${esc(tg)}</text>`;
    cx += w + 8;
  }
  const a11y = `${it.name} — ${it.sub}：${it.desc}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(a11y)}" font-family="${SERIF}">
<title>${esc(a11y)}</title>${css}
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="${p.card}" stroke="${p.line}"/>
<rect x="0.5" y="16" width="4" height="${H - 32}" rx="2" fill="${p.accent}" opacity="${idx === 0 ? 1 : 0.35}"/>
<text x="28" y="${narrow ? 36 : 40}" font-family="${SANS}" font-size="11" letter-spacing="2.4" fill="${p.faint}">0${idx + 1}</text>
<text x="64" y="${narrow ? 37 : 41}" font-size="${narrow ? 23 : 25}" font-weight="700" fill="${p.ink}">${esc(it.name)}<tspan dx="10" font-family="${SANS}" font-size="${narrow ? 11.5 : 12}" font-weight="400" fill="${p.muted}">${esc(it.sub)}</tspan></text>
<text x="${narrow ? 28 : 64}" y="${narrow ? 70 : 68}" font-family="${SANS}" font-size="${narrow ? 12 : 12.5}" fill="${p.muted}">${esc(narrow ? it.desc.slice(0, 28) + (it.desc.length > 28 ? '…' : '') : it.desc)}</text>
${chips}
<g transform="translate(${W - 46},${narrow ? 30 : 42})" stroke="${p.accent}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M0 6 H18 M12 0 L18 6 L12 12"/></g>
</svg>`;
}

function about(t, narrow) {
  const p = P[t];
  const W = narrow ? 520 : 900, H = narrow ? 430 : 250;
  const stack = ['JavaScript', 'Node.js', 'Cloudflare Workers', 'D1 / SQLite', 'Python', 'Lua', 'Android', 'Git'];
  let chips = '', cx = narrow ? 28 : 320, cy = narrow ? 248 : 184;
  for (const s of stack) {
    const w = Math.round(s.length * 6.6 + 22);
    if (cx + w > W - 28) { cx = narrow ? 28 : 320; cy += 32; }
    chips += `<rect x="${cx}" y="${cy - 15}" width="${w}" height="23" rx="11.5" fill="${p.chip}"/><text x="${cx + w / 2}" y="${cy}" font-family="${SANS}" font-size="11" fill="${p.muted}" text-anchor="middle">${esc(s)}</text>`;
    cx += w + 8;
  }
  const a11y = '关于 Evernity：一名普通的开发者，喜欢把想法做成能跑的小东西。正在做 QQ 官方机器人 Nocturne，平时折腾网页、Cloudflare Workers 和自动化脚本。';
  const logo = narrow ? 60 : 78, lx = narrow ? 28 : 48, ly = narrow ? 36 : 54;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(a11y)}" font-family="${SERIF}">
<title>${esc(a11y)}</title>${defs(t)}${css}
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="${p.card}" stroke="${p.line}"/>
<circle cx="${lx + logo / 2}" cy="${ly + logo / 2}" r="${logo / 2}" fill="${t === 'dark' ? '#24201C' : '#F4EDE4'}" stroke="${p.accent}" stroke-opacity="0.45"/>
<path d="M${lx + logo * 0.62} ${ly + logo * 0.22} A${logo * 0.27} ${logo * 0.27} 0 1 0 ${lx + logo * 0.7} ${ly + logo * 0.66} A${logo * 0.22} ${logo * 0.22} 0 0 1 ${lx + logo * 0.62} ${ly + logo * 0.22} Z" fill="${p.accent}"/>
<circle cx="${lx + logo * 0.72}" cy="${ly + logo * 0.25}" r="2" fill="${p.ink}"/>
<text x="${narrow ? 28 : 148}" y="${narrow ? 128 : 84}" font-size="${narrow ? 28 : 30}" font-weight="700" fill="${p.ink}">Evernity</text>
<text x="${narrow ? 28 : 148}" y="${narrow ? 154 : 110}" font-family="${SANS}" font-size="12.5" fill="${p.accent}">独立思考，明辨是非 · lyxowo.top</text>
<text x="${narrow ? 28 : 320}" y="${narrow ? 186 : 78}" font-family="${SANS}" font-size="${narrow ? 12.5 : 12.5}" fill="${p.muted}">一名普通的开发者，喜欢把想法做成能跑的小东西。</text>
<text x="${narrow ? 28 : 320}" y="${narrow ? 216 : 112}" font-family="${SANS}" font-size="${narrow ? 12.5 : 12.5}" fill="${p.muted}">正在做 QQ 官方机器人 Nocturne，平时折腾网页、Workers 和自动化。</text>
<text x="${narrow ? 28 : 320}" y="${narrow ? 232 : 142}" font-family="${SANS}" font-size="${narrow ? 11 : 11}" letter-spacing="1.8" fill="${p.faint}">STACK</text>
${chips}
</svg>`;
}

function footer(t, narrow) {
  const p = P[t];
  const W = narrow ? 520 : 900, H = narrow ? 200 : 180;
  const a11y = '夜色正好，先写点东西。 — Evernity';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(a11y)}" font-family="${SERIF}">
<title>${esc(a11y)}</title>${defs(t)}${css}
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="${p.card}" stroke="${p.line}"/>
${stars(t, W, H, 21)}
<circle cx="${W / 2}" cy="${narrow ? 54 : 50}" r="${narrow ? 18 : 20}" fill="${p.accent}" opacity="0.16"/>
<path d="M${W / 2 + 6} ${(narrow ? 54 : 50) - 11} A${narrow ? 10 : 11} ${narrow ? 10 : 11} 0 1 0 ${W / 2 + 8} ${(narrow ? 54 : 50) + 10} A${narrow ? 8 : 9} ${narrow ? 8 : 9} 0 0 1 ${W / 2 + 6} ${(narrow ? 54 : 50) - 11} Z" fill="${p.accent}"/>
<text x="${W / 2}" y="${narrow ? 118 : 112}" font-size="${narrow ? 21 : 24}" fill="${p.ink}" text-anchor="middle">夜色正好，先写点东西。</text>
<text x="${W / 2}" y="${narrow ? 152 : 150}" font-family="${SANS}" font-size="11.5" letter-spacing="2" fill="${p.muted}" text-anchor="middle">EVERNITY · 2026</text>
</svg>`;
}

const files = {};
for (const t of ['light', 'dark']) {
  for (const narrow of [false, true]) {
    const sfx = narrow ? `narrow-${t}` : t;
    files[`hero-${sfx}.svg`] = hero(t, narrow);
    files[`label-works-${sfx}.svg`] = label(t, narrow, 'SELECTED WORK', '一些作品');
    files[`label-about-${sfx}.svg`] = label(t, narrow, 'ABOUT', '关于我');
    files[`about-${sfx}.svg`] = about(t, narrow);
    files[`footer-${sfx}.svg`] = footer(t, narrow);
    work.forEach((it, i) => { files[`work-${it.slug}-${sfx}.svg`] = workCard(t, narrow, it, i); });
  }
}
for (const [name, svg] of Object.entries(files)) fs.writeFileSync(path.join(OUT, name), svg);
console.log(`rendered ${Object.keys(files).length} svg cards`);
