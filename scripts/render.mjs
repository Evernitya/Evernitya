// 生成主页 SVG 卡片：node scripts/render.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets');
fs.mkdirSync(OUT, { recursive: true });

const P = {
  light: {
    bg: '#FFFBF7', card: '#FFFFFF', ink: '#453842', muted: '#A18A98',
    faint: '#C6B3BE', line: '#F3E4EB', accent: '#E27D9E', soft: '#FFF0F5',
    chip: '#FDF2F6', sky1: '#FFE9F2', sky2: '#FFFBF7',
    hill1: '#FFE4EE', hill2: '#F9D0E0', hill3: '#F1B8CF',
    rain: '#A9BDD9', puddle: '#F7DCE8', ripple: '#E7A5BE',
  },
  dark: {
    bg: '#1B1520', card: '#251D2B', ink: '#FCEFF5', muted: '#BEA5B4',
    faint: '#8A7282', line: '#382B40', accent: '#F2A0BC', soft: '#3A2633',
    chip: '#2F2437', sky1: '#2A1E36', sky2: '#1B1520',
    hill1: '#2D2238', hill2: '#382A46', hill3: '#493558',
    rain: '#91A8CC', puddle: '#33283D', ripple: '#C98BA9',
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

const css = `<style>@keyframes tw{0%,100%{opacity:.25}50%{opacity:.9}}.tw{animation:tw 4.2s ease-in-out infinite}@keyframes rain{from{transform:translate(0,-90px)}to{transform:translate(-70px,430px)}}.rain{animation:rain 2.1s linear infinite}@keyframes ripple{0%{transform:scale(.55);opacity:.65}100%{transform:scale(1.35);opacity:0}}.ripple{transform-box:fill-box;transform-origin:center;animation:ripple 2.8s ease-out infinite}@keyframes drift{0%,100%{transform:translateX(0)}50%{transform:translateX(12px)}}.drift{animation:drift 10s ease-in-out infinite}@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.rise{animation:rise .9s cubic-bezier(.2,.7,.2,1) both}@media (prefers-reduced-motion:reduce){.tw,.rain,.ripple,.drift,.rise{animation:none}}</style>`;

const defs = (t) => {
  const p = P[t];
  return `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky1}"/><stop offset="1" stop-color="${p.sky2}"/></linearGradient><linearGradient id="moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t === 'dark' ? '#FFF2F7' : '#FFFFFF'}"/><stop offset="1" stop-color="${p.accent}"/></linearGradient></defs>`;
};

function stars(t, w, h, seed = 7) {
  let s = seed, out = '';
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const n = t === 'light' ? 12 : 42;
  for (let i = 0; i < n; i++) {
    const x = Math.round(rnd() * w), y = Math.round(rnd() * h * 0.55), r = +(0.6 + rnd() * 1.3).toFixed(1);
    const op = +(0.2 + rnd() * 0.5).toFixed(2);
    const cls = t === 'dark' ? ' class="tw"' : '';
    const style = cls ? ` style="animation-delay:${(rnd() * 4).toFixed(1)}s"` : '';
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${t === 'dark' ? '#F5D6E4' : '#E9A8BF'}" opacity="${op}"${cls}${style}/>`;
  }
  return out;
}

function rain(t, w, h, seed = 13, count = 26) {
  let s = seed, out = '';
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < count; i++) {
    const x = Math.round(rnd() * (w + 120));
    const y = Math.round(rnd() * h * 0.9) - h * 0.5;
    const len = 10 + rnd() * 14;
    const op = +(0.12 + rnd() * 0.28).toFixed(2);
    const dur = (1.7 + rnd() * 0.9).toFixed(2);
    const delay = (-rnd() * 3).toFixed(2);
    out += `<line class="rain" x1="${x}" y1="${y}" x2="${x - len * 0.32}" y2="${y + len}" stroke="${P[t].rain}" stroke-width="1.2" stroke-linecap="round" opacity="${op}" style="animation-duration:${dur}s;animation-delay:${delay}s"/>`;
  }
  return out;
}

function ripples(t, cx, cy) {
  const p = P[t];
  let out = `<ellipse cx="${cx}" cy="${cy}" rx="54" ry="12" fill="${p.puddle}" opacity="0.55"/>`;
  for (let i = 0; i < 3; i++) {
    out += `<ellipse class="ripple" cx="${cx}" cy="${cy}" rx="26" ry="6" fill="none" stroke="${p.ripple}" stroke-width="1.3" style="animation-delay:${(i * 0.9).toFixed(1)}s"/>`;
  }
  out += `<ellipse cx="${cx - 22}" cy="${cy + 34}" rx="18" ry="4" fill="${p.ripple}" opacity="0.45"/>`;
  return out;
}

function hero(t, narrow) {
  const p = P[t];
  const W = narrow ? 520 : 900;
  const H = narrow ? 440 : 370;
  const night = t === 'dark';
  const moonX = narrow ? 416 : 722, moonY = narrow ? 78 : 92, moonR = narrow ? 34 : 44;
  const hillsY = narrow ? 316 : 280;
  const a11y = 'Evernity — 创造无限可能。一个把想法做成小东西的开发者。';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(a11y)}" font-family="${SERIF}">
<title>${esc(a11y)}</title>${defs(t)}${css}
<rect width="${W}" height="${H}" fill="url(#sky)"/>
${stars(t, W, H)}
${rain(t, W, H, 13, narrow ? 20 : 30)}
<g class="drift"><ellipse cx="${moonX - 110}" cy="${moonY + 20}" rx="${narrow ? 62 : 92}" ry="6" fill="${p.ink}" opacity="0.04"/><ellipse cx="${moonX + 70}" cy="${moonY + 66}" rx="${narrow ? 56 : 80}" ry="5" fill="${p.ink}" opacity="0.03"/></g>
<circle cx="${moonX}" cy="${moonY}" r="${moonR + 10}" fill="#FFFFFF" opacity="${night ? 0.05 : 0.45}"/>
<circle cx="${moonX}" cy="${moonY}" r="${moonR}" fill="url(#moon)"/>
<circle cx="${moonX - 12}" cy="${moonY - 7}" r="${moonR * 0.16}" fill="${p.accent}" opacity="0.22"/>
<circle cx="${moonX + 13}" cy="${moonY + 10}" r="${moonR * 0.1}" fill="${p.accent}" opacity="0.2"/>
<g class="rise">
  <rect x="${narrow ? 32 : 64}" y="${narrow ? 112 : 74}" width="28" height="3" fill="${p.accent}"/>
  <text x="${narrow ? 30 : 60}" y="${narrow ? 206 : 158}" font-size="${narrow ? 64 : 84}" font-weight="700" letter-spacing="-1.5" fill="${p.ink}">Evernity</text>
  <text x="${narrow ? 32 : 64}" y="${narrow ? 246 : 202}" font-size="${narrow ? 19 : 22}" fill="${p.ink}">创造无限可能</text>
  <text x="${narrow ? 32 : 64}" y="${narrow ? 276 : 234}" font-family="${SANS}" font-size="${narrow ? 13 : 14}" fill="${p.muted}">把想法做成能跑的小东西</text>
</g>
<path d="M0 ${hillsY + 26} C${W * 0.18} ${hillsY - 10}, ${W * 0.32} ${hillsY + 34}, ${W * 0.5} ${hillsY + 6} S${W * 0.82} ${hillsY - 22}, ${W} ${hillsY + 14} V${H} H0 Z" fill="${p.hill1}" opacity="0.95"/>
<path d="M0 ${hillsY + 54} C${W * 0.22} ${hillsY + 26}, ${W * 0.4} ${hillsY + 70}, ${W * 0.58} ${hillsY + 42} S${W * 0.85} ${hillsY + 34}, ${W} ${hillsY + 52} V${H} H0 Z" fill="${p.hill2}" opacity="0.86"/>
<path d="M0 ${hillsY + 78} C${W * 0.25} ${hillsY + 62}, ${W * 0.45} ${hillsY + 92}, ${W * 0.66} ${hillsY + 72} S${W * 0.88} ${hillsY + 70}, ${W} ${hillsY + 80} V${H} H0 Z" fill="${p.hill3}" opacity="0.82"/>
${ripples(t, narrow ? 400 : 748, narrow ? 384 : 332)}
</svg>`;
}

function label(t, narrow, en, zh) {
  const p = P[t];
  const W = narrow ? 520 : 900, H = narrow ? 56 : 56;
  const a11y = `${zh} · ${en.toLowerCase()}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(a11y)}" font-family="${SERIF}">
<title>${esc(a11y)}</title>${css}
<rect x="0" y="12" width="3" height="32" fill="${p.accent}"/>
<text x="18" y="38" font-size="${narrow ? 22 : 24}" font-weight="700" fill="${p.ink}">${esc(zh)}</text>
<line x1="120" y1="32" x2="${W}" y2="32" stroke="${p.line}" stroke-width="1"/>
</svg>`;
}

function workCard(t, narrow, it, idx) {
  const p = P[t];
  const W = narrow ? 520 : 900, H = narrow ? 150 : 118;
  const chipY = narrow ? 119 : 98;
  let chips = '', cx = narrow ? 28 : 36;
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
<text x="${narrow ? 28 : 36}" y="${narrow ? 37 : 41}" font-size="${narrow ? 23 : 25}" font-weight="700" fill="${p.ink}">${esc(it.name)}<tspan dx="10" font-family="${SANS}" font-size="${narrow ? 12 : 12.5}" font-weight="400" fill="${p.muted}">${esc(it.sub)}</tspan></text>
<text x="${narrow ? 28 : 36}" y="${narrow ? 68 : 70}" font-family="${SANS}" font-size="${narrow ? 12.5 : 13.5}" fill="${p.muted}">${esc(narrow ? it.desc.slice(0, 28) + (it.desc.length > 28 ? '…' : '') : it.desc)}</text>
${chips}
<g transform="translate(${W - 46},${narrow ? 30 : 42})" stroke="${p.accent}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M0 6 H18 M12 0 L18 6 L12 12"/></g>
</svg>`;
}

function about(t, narrow) {
  const p = P[t];
  const W = narrow ? 520 : 900, H = narrow ? 332 : 232;
  const stack = ['JavaScript', 'Node.js', 'Cloudflare Workers', 'D1 / SQLite', 'Python', 'Lua', 'Android', 'Git'];
  let chips = '', cx = narrow ? 28 : 320, cy = narrow ? 252 : 164;
  for (const s of stack) {
    const w = Math.round(s.length * 6.6 + 22);
    if (cx + w > W - 28) { cx = narrow ? 28 : 320; cy += 32; }
    chips += `<rect x="${cx}" y="${cy - 15}" width="${w}" height="23" rx="11.5" fill="${p.chip}"/><text x="${cx + w / 2}" y="${cy}" font-family="${SANS}" font-size="11" fill="${p.muted}" text-anchor="middle">${esc(s)}</text>`;
    cx += w + 8;
  }
  const a11y = '关于 Evernity：一名普通的开发者，喜欢把想法做成能跑的小东西。正在做 QQ 官方机器人 Nocturne，平时折腾网页、Cloudflare Workers 和自动化脚本。';
  const logo = narrow ? 56 : 78, lx = narrow ? 28 : 48, ly = narrow ? 32 : 48;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(a11y)}" font-family="${SERIF}">
<title>${esc(a11y)}</title>${defs(t)}${css}
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="${p.card}" stroke="${p.line}"/>
<circle cx="${lx + logo / 2}" cy="${ly + logo / 2}" r="${logo / 2}" fill="${t === 'dark' ? '#33253D' : '#FFF0F6'}" stroke="${p.accent}" stroke-opacity="0.45"/>
<path d="M${lx + logo * 0.62} ${ly + logo * 0.22} A${logo * 0.27} ${logo * 0.27} 0 1 0 ${lx + logo * 0.7} ${ly + logo * 0.66} A${logo * 0.22} ${logo * 0.22} 0 0 1 ${lx + logo * 0.62} ${ly + logo * 0.22} Z" fill="${p.accent}"/>
<circle cx="${lx + logo * 0.72}" cy="${ly + logo * 0.25}" r="2" fill="${p.ink}"/>
<text x="${narrow ? 28 : 148}" y="${narrow ? 122 : 80}" font-size="${narrow ? 28 : 30}" font-weight="700" fill="${p.ink}">Evernity</text>
<text x="${narrow ? 28 : 148}" y="${narrow ? 148 : 108}" font-family="${SANS}" font-size="13" fill="${p.accent}">创造无限可能</text>
<text x="${narrow ? 28 : 320}" y="${narrow ? 184 : 76}" font-family="${SANS}" font-size="13" fill="${p.muted}">一名普通的开发者，喜欢把想法做成能跑的小东西。</text>
<text x="${narrow ? 28 : 320}" y="${narrow ? 210 : 108}" font-family="${SANS}" font-size="13" fill="${p.muted}">正在做 QQ 官方机器人 Nocturne，平时折腾网页、Workers 和自动化。</text>
${chips}
</svg>`;
}

function footer(t, narrow) {
  const p = P[t];
  const W = narrow ? 520 : 900, H = narrow ? 210 : 190;
  const a11y = '下雨天，适合写点东西。 — Evernity';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(a11y)}" font-family="${SERIF}">
<title>${esc(a11y)}</title>${defs(t)}${css}
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="${p.card}" stroke="${p.line}"/>
${stars(t, W, H, 21)}
${rain(t, W, H, 31, narrow ? 14 : 22)}
<circle cx="${W / 2}" cy="${narrow ? 48 : 46}" r="${narrow ? 18 : 20}" fill="${p.accent}" opacity="0.18"/>
<path d="M${W / 2 + 6} ${(narrow ? 48 : 46) - 11} A${narrow ? 10 : 11} ${narrow ? 10 : 11} 0 1 0 ${W / 2 + 8} ${(narrow ? 48 : 46) + 10} A${narrow ? 8 : 9} ${narrow ? 8 : 9} 0 0 1 ${W / 2 + 6} ${(narrow ? 48 : 46) - 11} Z" fill="${p.accent}"/>
<text x="${W / 2}" y="${narrow ? 112 : 106}" font-size="${narrow ? 21 : 24}" fill="${p.ink}" text-anchor="middle">下雨天，适合写点东西。</text>
<text x="${W / 2}" y="${narrow ? 148 : 144}" font-family="${SANS}" font-size="13" fill="${p.muted}" text-anchor="middle">— Evernity</text>
</svg>`;
}

// 立绘配色（粉调雨夜主题）
const CH = {
  light: {
    hair: '#6A4A5F', hairHi: '#A57B93', hairSh: '#553A4D', skin: '#FFE9DF', blush: '#F5A7BB',
    iris: '#8A5A78', pupil: '#4A3144', coat: '#FFFFFF', coatSh: '#F2DCE6', scarf: '#F2A0BC',
    scarfSh: '#D77FA0', boots: '#C98BA9', bootsHi: '#E7B5C9', umbrella: '#FFE1EC',
    umbrellaRib: '#E27D9E', shaft: '#8A7282', outline: '#453842', drop: '#C9DCF2', star: '#F2C879',
  },
  dark: {
    hair: '#E7BFD4', hairHi: '#FFE6F0', hairSh: '#C694AE', skin: '#FFE8DE', blush: '#F28FAE',
    iris: '#F2A0BC', pupil: '#5E3A55', coat: '#3B2A47', coatSh: '#30223B', scarf: '#F2A0BC',
    scarfSh: '#D77FA0', boots: '#C98BA9', bootsHi: '#E7B5C9', umbrella: '#553E68',
    umbrellaRib: '#F2A0BC', shaft: '#BEA5B4', outline: '#1B1520', drop: '#A9BDD9', star: '#F2C879',
  },
};

function starPts(cx, cy, r, inner = 0.46) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * inner : r;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(2)},${(cy + Math.sin(a) * rr).toFixed(2)}`);
  }
  return pts.join(' ');
}

const spark = (x, y, r, fill, op = 0.8) =>
  `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z" fill="${fill}" opacity="${op}"/>`;

// Q 版看板娘：撑伞少女 + 雨滴小精灵
function chibi(t, cx, cy, s) {
  const c = CH[t], o = c.outline;
  const eye = (ex) => `
    <ellipse cx="${ex}" cy="-162" rx="11.5" ry="14" fill="#FFFFFF" stroke="${o}" stroke-width="1.4"/>
    <ellipse cx="${ex}" cy="-161" rx="9" ry="11.5" fill="${c.iris}"/>
    <ellipse cx="${ex}" cy="-156" rx="6" ry="4.4" fill="#FFFFFF" opacity="0.3"/>
    <ellipse cx="${ex}" cy="-160" rx="4.2" ry="6.6" fill="${c.pupil}"/>
    <circle cx="${ex - 3.6}" cy="-167" r="3.4" fill="#FFFFFF"/>
    <circle cx="${ex + 4}" cy="-156.5" r="1.7" fill="#FFFFFF" opacity="0.9"/>
    <path d="M${ex - 12} -168 Q${ex} -181 ${ex + 12} -168" fill="none" stroke="${o}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M${ex + (ex > 0 ? 11 : -11)} -171 L${ex + (ex > 0 ? 15.5 : -15.5)} -174" fill="none" stroke="${o}" stroke-width="1.8" stroke-linecap="round"/>`;
  return `<g transform="translate(${cx},${cy}) scale(${s})">
  <ellipse cx="0" cy="1" rx="66" ry="10" fill="${P[t].ripple}" opacity="0.32"/>
  <path d="M-58 -184 C-74 -160 -78 -122 -66 -92 C-56 -100 -48 -90 -38 -96 C-26 -88 -12 -94 0 -88 C12 -94 26 -88 38 -96 C48 -90 56 -100 66 -92 C78 -122 74 -160 58 -184 Z" fill="${c.hair}" stroke="${o}" stroke-width="1.7" stroke-linejoin="round"/>
  <rect x="-36" y="-62" width="28" height="60" rx="12" fill="${c.boots}" stroke="${o}" stroke-width="1.7"/>
  <rect x="8" y="-62" width="28" height="60" rx="12" fill="${c.boots}" stroke="${o}" stroke-width="1.7"/>
  <rect x="-33" y="-60" width="22" height="11" rx="5.5" fill="${c.bootsHi}" opacity="0.75"/>
  <rect x="11" y="-60" width="22" height="11" rx="5.5" fill="${c.bootsHi}" opacity="0.75"/>
  <ellipse cx="-24" cy="-10" rx="6" ry="3" fill="#FFFFFF" opacity="0.35"/>
  <ellipse cx="20" cy="-10" rx="6" ry="3" fill="#FFFFFF" opacity="0.35"/>
  <path d="M-30 -122 C-36 -106 -52 -78 -64 -56 Q0 -46 64 -56 C52 -78 36 -106 30 -122 Z" fill="${c.coat}" stroke="${o}" stroke-width="1.7" stroke-linejoin="round"/>
  <path d="M8 -120 C18 -100 24 -76 28 -52 Q46 -53 64 -56 C52 -78 36 -106 30 -122 Z" fill="${c.coatSh}" opacity="0.7"/>
  <path d="M-64 -56 Q0 -46 64 -56" fill="none" stroke="${c.scarf}" stroke-width="3" opacity="0.85"/>
  <circle cx="0" cy="-103" r="3" fill="${P[t].accent}" stroke="${o}" stroke-width="0.9"/>
  <circle cx="0" cy="-87" r="3" fill="${P[t].accent}" stroke="${o}" stroke-width="0.9"/>
  <circle cx="0" cy="-71" r="3" fill="${P[t].accent}" stroke="${o}" stroke-width="0.9"/>
  <path d="M-34 -118 C-50 -114 -60 -98 -58 -82 L-44 -80 C-44 -94 -38 -106 -26 -112 Z" fill="${c.coat}" stroke="${o}" stroke-width="1.7" stroke-linejoin="round"/>
  <circle cx="-52" cy="-76" r="8.5" fill="${c.skin}" stroke="${o}" stroke-width="1.5"/>
  <path d="M-20 -126 C-42 -122 -56 -106 -62 -92 L-46 -88 C-42 -102 -32 -114 -14 -120 Z" fill="${c.scarf}" stroke="${o}" stroke-width="1.6" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-126" rx="38" ry="12" fill="${c.scarf}" stroke="${o}" stroke-width="1.6"/>
  <path d="M-22 -128 Q0 -121 22 -128" fill="none" stroke="${c.scarfSh}" stroke-width="1.8" stroke-linecap="round"/>
  <line x1="18" y1="-250" x2="18" y2="-96" stroke="${c.shaft}" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M18 -98 q0 10 8 9" fill="none" stroke="${c.shaft}" stroke-width="3.2" stroke-linecap="round"/>
  <circle cx="-56" cy="-168" r="10" fill="${c.skin}" stroke="${o}" stroke-width="1.5"/>
  <circle cx="56" cy="-168" r="10" fill="${c.skin}" stroke="${o}" stroke-width="1.5"/>
  <ellipse cx="0" cy="-168" rx="56" ry="52" fill="${c.skin}" stroke="${o}" stroke-width="1.8"/>
  <path d="M-56 -196 C-70 -168 -68 -132 -54 -108 C-48 -114 -46 -128 -50 -148 C-52 -164 -48 -180 -42 -192 Z" fill="${c.hair}" stroke="${o}" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M56 -196 C70 -168 68 -132 54 -108 C48 -114 46 -128 50 -148 C52 -164 48 -180 42 -192 Z" fill="${c.hair}" stroke="${o}" stroke-width="1.6" stroke-linejoin="round"/>
  ${eye(-22)}
  ${eye(22)}
  <ellipse cx="-37" cy="-148" rx="8.5" ry="4.5" fill="${c.blush}" opacity="0.55"/>
  <ellipse cx="37" cy="-148" rx="8.5" ry="4.5" fill="${c.blush}" opacity="0.55"/>
  <path d="M-6 -145 Q0 -134 6 -145 Z" fill="${c.scarf}" stroke="${o}" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M-56 -176 C-62 -210 -36 -228 0 -228 C36 -228 62 -210 56 -176 C52 -190 46 -198 40 -186 C36 -200 26 -204 20 -188 C14 -202 4 -204 -2 -188 C-8 -200 -18 -204 -24 -188 C-30 -200 -40 -198 -44 -184 C-48 -194 -54 -190 -56 -176 Z" fill="${c.hair}" stroke="${o}" stroke-width="1.7" stroke-linejoin="round"/>
  <path d="M-36 -208 Q-12 -220 16 -212" fill="none" stroke="${c.hairHi}" stroke-width="4.5" stroke-linecap="round" opacity="0.75"/>
  <polygon points="${starPts(39, -201, 8.5)}" fill="${c.star}" stroke="${o}" stroke-width="1.1" stroke-linejoin="round"/>
  <circle cx="36.5" cy="-203.5" r="1.6" fill="#FFFFFF" opacity="0.85"/>
  <path d="M30 -122 C44 -119 47 -108 35 -102 C27 -98 19 -100 14 -105 L24 -115 Z" fill="${c.coat}" stroke="${o}" stroke-width="1.7" stroke-linejoin="round"/>
  <circle cx="17" cy="-101" r="8" fill="${c.skin}" stroke="${o}" stroke-width="1.5"/>
  <g transform="translate(18,-252)">
    <path d="M-88 0 C-88 -54 -50 -92 0 -92 C50 -92 88 -54 88 0 Q74 12 59 0 Q44 13 29 0 Q15 13 0 0 Q-15 13 -29 0 Q-44 13 -59 0 Q-74 12 -88 0 Z" fill="${c.umbrella}" stroke="${o}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M0 -92 L-59 0 M0 -92 L-29 0 M0 -92 L29 0 M0 -92 L59 0" fill="none" stroke="${c.umbrellaRib}" stroke-width="1.2" opacity="0.6"/>
    <path d="M-60 -62 Q-36 -82 -4 -86" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" opacity="0.55"/>
    <line x1="0" y1="-92" x2="0" y2="-104" stroke="${o}" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="${starPts(0, -113, 8)}" fill="${c.star}" stroke="${o}" stroke-width="1.1" stroke-linejoin="round"/>
    <circle cx="-59" cy="2" r="3" fill="${P[t].accent}" stroke="${o}" stroke-width="0.9"/>
    <circle cx="59" cy="2" r="3" fill="${P[t].accent}" stroke="${o}" stroke-width="0.9"/>
  </g>
  <g transform="translate(86,-28)">
    <path d="M0 -22 C5 -12 15 -8 15 0 C15 8 8 13 0 13 C-8 13 -15 8 -15 0 C-15 -8 -5 -12 0 -22 Z" fill="${c.drop}" stroke="${o}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M-8 -5 Q-5 -10 -1 -9" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
    <circle cx="-5" cy="-1" r="1.8" fill="${o}"/><circle cx="5" cy="-1" r="1.8" fill="${o}"/>
    <path d="M-2.5 3.5 Q0 6 2.5 3.5" fill="none" stroke="${o}" stroke-width="1.3" stroke-linecap="round"/>
    <ellipse cx="-8.5" cy="3" rx="2.4" ry="1.4" fill="${c.blush}" opacity="0.7"/>
    <ellipse cx="8.5" cy="3" rx="2.4" ry="1.4" fill="${c.blush}" opacity="0.7"/>
  </g>
</g>`;
}

function mascot(t, narrow) {
  const p = P[t];
  const W = narrow ? 520 : 900, H = narrow ? 420 : 420;
  const cid = `clip-${narrow ? 'n' : 'w'}-${t}`;
  const cx = narrow ? 132 : 250, cy = narrow ? 388 : 390, s = narrow ? 0.86 : 0.97;
  const hillsY = narrow ? 318 : 322;
  const bx = narrow ? 242 : 432, bw = narrow ? 254 : 408, by = narrow ? 96 : 112, bh = narrow ? 122 : 136;
  const mcx = bx + bw / 2;
  const moonX = narrow ? 462 : 812, moonY = narrow ? 52 : 66, moonR = narrow ? 24 : 34;
  const a11y = '雨夜里的看板娘：撑伞的粉发少女和一滴雨滴小精灵，气泡里写着「雨声里写下的，都算数。」';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(a11y)}" font-family="${SERIF}">
<title>${esc(a11y)}</title>${defs(t)}${css}
<defs><clipPath id="${cid}"><rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16"/></clipPath></defs>
<g clip-path="url(#${cid})">
<rect width="${W}" height="${H}" fill="url(#sky)"/>
${stars(t, W, H, 17)}
<circle cx="${moonX}" cy="${moonY}" r="${moonR + 9}" fill="#FFFFFF" opacity="${t === 'dark' ? 0.05 : 0.45}"/>
<circle cx="${moonX}" cy="${moonY}" r="${moonR}" fill="url(#moon)"/>
<circle cx="${moonX - 9}" cy="${moonY - 5}" r="${moonR * 0.16}" fill="${p.accent}" opacity="0.22"/>
${rain(t, W, H, 29, narrow ? 18 : 28)}
<path d="M0 ${hillsY + 20} C${W * 0.18} ${hillsY - 8}, ${W * 0.32} ${hillsY + 26}, ${W * 0.5} ${hillsY + 4} S${W * 0.82} ${hillsY - 18}, ${W} ${hillsY + 10} V${H} H0 Z" fill="${p.hill1}" opacity="0.95"/>
<path d="M0 ${hillsY + 48} C${W * 0.22} ${hillsY + 22}, ${W * 0.4} ${hillsY + 62}, ${W * 0.58} ${hillsY + 38} S${W * 0.85} ${hillsY + 30}, ${W} ${hillsY + 46} V${H} H0 Z" fill="${p.hill2}" opacity="0.86"/>
<path d="M0 ${hillsY + 70} C${W * 0.25} ${hillsY + 56}, ${W * 0.45} ${hillsY + 84}, ${W * 0.66} ${hillsY + 66} S${W * 0.88} ${hillsY + 64}, ${W} ${hillsY + 72} V${H} H0 Z" fill="${p.hill3}" opacity="0.82"/>
${ripples(t, cx + 4, cy - 1)}
${chibi(t, cx, cy, s)}
${spark(narrow ? 62 : 126, narrow ? 124 : 148, narrow ? 5 : 6.5, p.accent, 0.55)}
${spark(narrow ? 220 : 372, narrow ? 70 : 92, narrow ? 4 : 5, CH[t].star, 0.85)}
${spark(narrow ? 58 : 118, narrow ? 322 : 300, narrow ? 4 : 4.5, p.accent, 0.45)}
<path d="M${bx} ${by + (narrow ? 52 : 58)} L${bx - 28} ${by + (narrow ? 68 : 76)} L${bx} ${by + (narrow ? 84 : 94)} Z" fill="${p.card}" stroke="${p.line}" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="18" fill="${p.card}" stroke="${p.line}" stroke-width="1.5"/>
<circle cx="${bx + 22}" cy="${by + 22}" r="4" fill="${p.accent}" opacity="0.7"/>
<circle cx="${bx + 35}" cy="${by + 22}" r="4" fill="${p.accent}" opacity="0.4"/>
<circle cx="${bx + 48}" cy="${by + 22}" r="4" fill="${p.accent}" opacity="0.25"/>
<text x="${mcx}" y="${by + (narrow ? 62 : 74)}" font-size="${narrow ? 19 : 27}" fill="${p.ink}" text-anchor="middle">雨声里写下的，</text>
<text x="${mcx}" y="${by + (narrow ? 90 : 108)}" font-size="${narrow ? 19 : 27}" fill="${p.ink}" text-anchor="middle">都算数。</text>
<text x="${mcx}" y="${by + (narrow ? 112 : 126)}" font-family="${SANS}" font-size="${narrow ? 10.5 : 12.5}" fill="${p.muted}" text-anchor="middle">— 把想法做成能跑的小东西</text>
</g>
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="none" stroke="${p.line}"/>
</svg>`;
}

const files = {};
for (const t of ['light', 'dark']) {
  for (const narrow of [false, true]) {
    const sfx = narrow ? `narrow-${t}` : t;
    files[`hero-${sfx}.svg`] = hero(t, narrow);
    files[`label-works-${sfx}.svg`] = label(t, narrow, 'SELECTED WORK', '一些作品');
    files[`label-os-${sfx}.svg`] = label(t, narrow, 'OPEN SOURCE', '开源足迹');
    files[`mascot-${sfx}.svg`] = mascot(t, narrow);
    files[`label-about-${sfx}.svg`] = label(t, narrow, 'ABOUT', '关于我');
    files[`label-snake-${sfx}.svg`] = label(t, narrow, 'CONTRIBUTIONS', '贡献足迹');
    files[`about-${sfx}.svg`] = about(t, narrow);
    files[`footer-${sfx}.svg`] = footer(t, narrow);
    work.forEach((it, i) => { files[`work-${it.slug}-${sfx}.svg`] = workCard(t, narrow, it, i); });
  }
}
for (const [name, svg] of Object.entries(files)) fs.writeFileSync(path.join(OUT, name), svg);
console.log(`rendered ${Object.keys(files).length} svg cards`);
