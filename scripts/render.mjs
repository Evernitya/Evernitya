// 生成主页 SVG 卡片：node scripts/render.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets');
fs.mkdirSync(OUT, { recursive: true });

const P = {
  light: {
    bg: '#FBF9F7', card: '#FFFFFF', ink: '#4A4049', muted: '#938790',
    faint: '#B9AEB6', line: '#EFE7EA', accent: '#C98C9F', soft: '#F8E9EE',
    chip: '#F7F0F2', sky1: '#F4E7EC', sky2: '#FBF9F7',
    hill1: '#F0E3E6', hill2: '#E4CED6', hill3: '#CFAEBE',
    rain: '#B9A6B0', cat: '#6D5C66', catLight: '#F7EFF2', blush: '#E7B3C2',
  },
  dark: {
    bg: '#19171A', card: '#211E22', ink: '#F1E9EC', muted: '#A3959D',
    faint: '#786B73', line: '#322C31', accent: '#D9A0B2', soft: '#35272E',
    chip: '#2B252A', sky1: '#24202A', sky2: '#19171A',
    hill1: '#252028', hill2: '#2F2730', hill3: '#3E303A',
    rain: '#8F7F8A', cat: '#E8DBE0', catLight: '#3A3037', blush: '#C78CA0',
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

const css = `<style>@keyframes tw{0%,100%{opacity:.25}50%{opacity:.9}}.tw{animation:tw 4.2s ease-in-out infinite}@keyframes rain{from{transform:translate(0,-90px)}to{transform:translate(-70px,430px)}}.rain{animation:rain 2.1s linear infinite}@keyframes tail{0%,100%{transform:rotate(0deg)}50%{transform:rotate(12deg)}}.tail{transform-box:fill-box;transform-origin:15% 85%;animation:tail 4.2s ease-in-out infinite}@keyframes drift{0%,100%{transform:translateX(0)}50%{transform:translateX(12px)}}.drift{animation:drift 10s ease-in-out infinite}@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.rise{animation:rise .9s cubic-bezier(.2,.7,.2,1) both}@media (prefers-reduced-motion:reduce){.tw,.rain,.tail,.drift,.rise{animation:none}}</style>`;

const defs = (t) => {
  const p = P[t];
  return `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky1}"/><stop offset="1" stop-color="${p.sky2}"/></linearGradient><linearGradient id="moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t === 'dark' ? '#F6EDEF' : '#FFF7F9'}"/><stop offset="1" stop-color="${p.accent}"/></linearGradient></defs>`;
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
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${t === 'dark' ? '#F1E9EC' : '#C98C9F'}" opacity="${op}"${cls}${style}/>`;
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

function cat(t) {
  const p = P[t];
  return `<g>
  <line x1="0" y1="-88" x2="0" y2="-8" stroke="${p.ink}" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
  <g class="tail"><path d="M16 -10 C39 -8 45 -25 34 -33" fill="none" stroke="${p.cat}" stroke-width="7" stroke-linecap="round"/></g>
  <path d="M-24 0 C-27 -22 -20 -42 -4 -48 C10 -52 21 -40 22 -23 C23 -11 26 -3 28 0 Z" fill="${p.cat}"/>
  <path d="M-9 0 C-11 -18 -5 -33 4 -38 C11 -31 10 -14 10 0 Z" fill="${p.catLight}" opacity="0.9"/>
  <path d="M-18 -70 L-22 -88 L-8 -76 Z" fill="${p.cat}"/>
  <path d="M6 -77 L19 -89 L17 -68 Z" fill="${p.cat}"/>
  <path d="M-16 -73 L-18 -82 L-11 -76 Z" fill="${p.blush}"/>
  <path d="M10 -78 L16 -84 L15 -74 Z" fill="${p.blush}"/>
  <circle cx="-2" cy="-62" r="17" fill="${p.cat}"/>
  <path d="M-11 -63 q3 3 6 0" fill="none" stroke="${p.catLight}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M2 -63 q3 3 6 0" fill="none" stroke="${p.catLight}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M-4 -57 l2 2 l2 -2 Z" fill="${p.blush}"/>
  <circle cx="-12" cy="-55" r="3" fill="${p.blush}" opacity="0.55"/>
  <circle cx="9" cy="-55" r="3" fill="${p.blush}" opacity="0.55"/>
  <ellipse cx="-13" cy="-1" rx="6" ry="3" fill="${p.cat}"/>
  <ellipse cx="9" cy="-1" rx="6" ry="3" fill="${p.cat}"/>
  <g transform="translate(8,-14) rotate(-7)">
    <path d="M-44 -86 Q0 -124 44 -86 Q31 -92 22 -86 Q11 -92 0 -86 Q-11 -92 -22 -86 Q-31 -92 -44 -86 Z" fill="${p.accent}"/>
    <path d="M0 -110 V-86" stroke="${p.soft}" stroke-width="1.2" opacity="0.6"/>
    <path d="M-44 -86 Q-31 -92 -22 -86 M-11 -92 Q0 -88 0 -86 M11 -92 Q22 -88 22 -86" fill="none" stroke="${p.soft}" stroke-width="1.4" opacity="0.7"/>
  </g>
 </g>`;
}

function hero(t, narrow) {
  const p = P[t];
  const W = narrow ? 520 : 900;
  const H = narrow ? 460 : 380;
  const night = t === 'dark';
  const moonX = narrow ? 418 : 722, moonY = narrow ? 78 : 92, moonR = narrow ? 34 : 44;
  const hillsY = narrow ? 330 : 286;
  const a11y = 'Evernity — 创造无限可能。一个把想法做成小东西的开发者。';
  const catX = narrow ? 404 : 748, catY = narrow ? 398 : 334, catS = narrow ? 0.84 : 1;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(a11y)}" font-family="${SERIF}">
<title>${esc(a11y)}</title>${defs(t)}${css}
<rect width="${W}" height="${H}" fill="url(#sky)"/>
${stars(t, W, H)}
${rain(t, W, H, 13, narrow ? 20 : 30)}
<g class="drift"><ellipse cx="${moonX - 110}" cy="${moonY + 20}" rx="${narrow ? 62 : 92}" ry="6" fill="${p.ink}" opacity="0.05"/><ellipse cx="${moonX + 70}" cy="${moonY + 66}" rx="${narrow ? 56 : 80}" ry="5" fill="${p.ink}" opacity="0.04"/></g>
<circle cx="${moonX}" cy="${moonY}" r="${moonR + 20}" fill="${p.accent}" opacity="${night ? 0.13 : 0.16}"/>
<circle cx="${moonX}" cy="${moonY}" r="${moonR}" fill="url(#moon)"/>
<circle cx="${moonX - 12}" cy="${moonY - 7}" r="${moonR * 0.16}" fill="${p.accent}" opacity="0.22"/>
<circle cx="${moonX + 13}" cy="${moonY + 10}" r="${moonR * 0.1}" fill="${p.accent}" opacity="0.2"/>
<g class="rise">
  <rect x="${narrow ? 32 : 64}" y="${narrow ? 118 : 78}" width="28" height="3" fill="${p.accent}"/>
  <text x="${narrow ? 30 : 60}" y="${narrow ? 212 : 162}" font-size="${narrow ? 64 : 84}" font-weight="700" letter-spacing="-1.5" fill="${p.ink}">Evernity</text>
  <text x="${narrow ? 32 : 64}" y="${narrow ? 252 : 206}" font-size="${narrow ? 19 : 22}" fill="${p.ink}">创造无限可能</text>
  <text x="${narrow ? 32 : 64}" y="${narrow ? 282 : 238}" font-family="${SANS}" font-size="${narrow ? 13 : 14}" fill="${p.muted}">把想法做成能跑的小东西</text>
</g>
<path d="M0 ${hillsY + 26} C${W * 0.18} ${hillsY - 10}, ${W * 0.32} ${hillsY + 34}, ${W * 0.5} ${hillsY + 6} S${W * 0.82} ${hillsY - 22}, ${W} ${hillsY + 14} V${H} H0 Z" fill="${p.hill1}" opacity="0.85"/>
<path d="M0 ${hillsY + 54} C${W * 0.22} ${hillsY + 26}, ${W * 0.4} ${hillsY + 70}, ${W * 0.58} ${hillsY + 42} S${W * 0.85} ${hillsY + 34}, ${W} ${hillsY + 52} V${H} H0 Z" fill="${p.hill2}" opacity="0.8"/>
<path d="M0 ${hillsY + 78} C${W * 0.25} ${hillsY + 62}, ${W * 0.45} ${hillsY + 92}, ${W * 0.66} ${hillsY + 72} S${W * 0.88} ${hillsY + 70}, ${W} ${hillsY + 80} V${H} H0 Z" fill="${p.hill3}" opacity="0.78"/>
<g transform="translate(${catX},${catY}) scale(${catS})">${cat(t)}</g>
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
<circle cx="${lx + logo / 2}" cy="${ly + logo / 2}" r="${logo / 2}" fill="${t === 'dark' ? '#2A252C' : '#FBF0F4'}" stroke="${p.accent}" stroke-opacity="0.45"/>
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

const files = {};
for (const t of ['light', 'dark']) {
  for (const narrow of [false, true]) {
    const sfx = narrow ? `narrow-${t}` : t;
    files[`hero-${sfx}.svg`] = hero(t, narrow);
    files[`label-works-${sfx}.svg`] = label(t, narrow, 'SELECTED WORK', '一些作品');
    files[`label-about-${sfx}.svg`] = label(t, narrow, 'ABOUT', '关于我');
    files[`label-snake-${sfx}.svg`] = label(t, narrow, 'CONTRIBUTIONS', '贡献足迹');
    files[`about-${sfx}.svg`] = about(t, narrow);
    files[`footer-${sfx}.svg`] = footer(t, narrow);
    work.forEach((it, i) => { files[`work-${it.slug}-${sfx}.svg`] = workCard(t, narrow, it, i); });
  }
}
for (const [name, svg] of Object.entries(files)) fs.writeFileSync(path.join(OUT, name), svg);
console.log(`rendered ${Object.keys(files).length} svg cards`);
