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

// 看板娘卡：在线生成的雨夜插画（assets/mascot-art-*.webp），只做圆角裁切与气泡文字
const ART = {};
for (const t of ['light', 'dark']) {
  const fp = path.join(OUT, `mascot-art-${t}.webp`);
  if (fs.existsSync(fp)) ART[t] = fs.readFileSync(fp).toString('base64');
}

function mascot(t, narrow) {
  const p = P[t];
  const W = narrow ? 520 : 900, H = 420;
  const cid = `clip-${narrow ? 'n' : 'w'}-${t}`;
  const a11y = '雨夜插画：撑粉色雨伞的少女，气泡里写着「雨声里写下的，都算数。」';
  const img = ART[t]
    ? `<image href="data:image/webp;base64,${ART[t]}" x="0" y="0" width="${W}" height="${narrow ? 270 : H}" preserveAspectRatio="xMidYMid slice"/>`
    : `<rect width="${W}" height="${H}" fill="${p.hill2}"/>`;
  const dots = (x, y) => `<circle cx="${x + 22}" cy="${y + 22}" r="4" fill="${p.accent}" opacity="0.7"/><circle cx="${x + 35}" cy="${y + 22}" r="4" fill="${p.accent}" opacity="0.4"/><circle cx="${x + 48}" cy="${y + 22}" r="4" fill="${p.accent}" opacity="0.25"/>`;
  const bubble = narrow
    ? `<rect x="0" y="270" width="${W}" height="${H - 270}" fill="${p.card}"/>
<line x1="0" y1="270" x2="${W}" y2="270" stroke="${p.line}" stroke-width="1"/>
<rect x="${W / 2 - 16}" y="294" width="32" height="3" rx="1.5" fill="${p.accent}"/>
<text x="${W / 2}" y="336" font-size="21" fill="${p.ink}" text-anchor="middle">雨声里写下的，都算数。</text>
<text x="${W / 2}" y="370" font-family="${SANS}" font-size="11.5" fill="${p.muted}" text-anchor="middle">— 把想法做成能跑的小东西</text>`
    : (() => {
        const bx = 628, by = 250, bw = 236, bh = 122, mx = bx + bw / 2;
        return `<path d="M${bx} ${by + 44} L${bx - 26} ${by + 62} L${bx} ${by + 78} Z" fill="${p.card}" stroke="${p.line}" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="18" fill="${p.card}" stroke="${p.line}" stroke-width="1.5"/>
${dots(bx, by)}
<text x="${mx}" y="${by + 56}" font-size="23" fill="${p.ink}" text-anchor="middle">雨声里写下的，</text>
<text x="${mx}" y="${by + 88}" font-size="23" fill="${p.ink}" text-anchor="middle">都算数。</text>
<text x="${mx}" y="${by + 110}" font-family="${SANS}" font-size="11" fill="${p.muted}" text-anchor="middle">— 把想法做成能跑的小东西</text>`;
      })();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(a11y)}" font-family="${SERIF}">
<title>${esc(a11y)}</title>${defs(t)}${css}
<defs><clipPath id="${cid}"><rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16"/></clipPath></defs>
<g clip-path="url(#${cid})">
<rect width="${W}" height="${H}" fill="${p.card}"/>
${img}
${bubble}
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
