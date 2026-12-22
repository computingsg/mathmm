// The look of the Myanmar site: Pathein parasols and incised lacquerware bands, drawn as SVG.
import { svg, UNIT_ICONS } from './art.js';

const GOLD = '#e8b341', INK = '#2b1b17';
const pt = (r, a) => { const t = (a - 90) * Math.PI / 180; return `${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`; };

// A parasol seen from above: ribs, two rings of painted flowers and a gold cap. label goes on the cap.
export function parasol({ c1 = '#b8321f', c2 = '#d2553c', flower = '#fdeec2', label = '', n = 16, title = '' } = {}) {
  const step = 360 / n;
  const seg = Array.from({ length: n }, (_, i) => `<path d="M0 0 L${pt(100, i * step)} Q${pt(106, (i + .5) * step)} ${pt(100, (i + 1) * step)}z" fill="${i % 2 ? c1 : c2}"/>`).join('');
  const ribs = Array.from({ length: n }, (_, i) => `<path d="M0 0 L${pt(100, i * step)}" stroke="${INK}" stroke-opacity=".32" stroke-width="1"/>`).join('');
  const bloom = (r, a, s, c) => `<g transform="translate(${pt(r, a)}) rotate(${a}) scale(${s})">${[0, 72, 144, 216, 288].map(q => `<ellipse cx="0" cy="-7" rx="4.6" ry="6.4" fill="${c}" transform="rotate(${q})"/>`).join('')}<circle r="3.4" fill="${GOLD}"/></g>`;
  const flowers = Array.from({ length: 8 }, (_, i) => bloom(74, i * 45, 1.05, flower) + `<path d="M${pt(60, i * 45 + 22.5)} Q${pt(74, i * 45 + 14)} ${pt(88, i * 45 + 22.5)} Q${pt(74, i * 45 + 31)} ${pt(60, i * 45 + 22.5)}z" fill="${flower}" fill-opacity=".34"/>`).join('');
  return svg('-108 -108 216 216', `${seg}${ribs}
    <circle r="93" fill="none" stroke="${GOLD}" stroke-width="2" stroke-dasharray="1.5 5" stroke-linecap="round"/><circle r="99" fill="none" stroke="${INK}" stroke-width="2.4"/>
    ${flowers}<circle r="46" fill="none" stroke="${GOLD}" stroke-width="2"/>
    ${label === '' ? `<circle r="15" fill="${GOLD}" stroke="${INK}" stroke-width="2.4"/>` : `<circle r="37" fill="#fff8e6" stroke="${INK}" stroke-width="2.4"/><circle r="32" fill="none" stroke="${GOLD}" stroke-width="2"/>
    <text y="15" text-anchor="middle" font-family="Philosopher, serif" font-weight="700" font-size="42" fill="${INK}">${label}</text>`}`, title);
}

// The panel beside a topic that has no picture: a black lacquer tray with the unit's icon in the middle.
export function tray(icon, color) {
  const petals = Array.from({ length: 16 }, (_, i) => `<path d="M0 -112 q-15 20 0 40 q15 -20 0 -40z" transform="rotate(${i * 22.5})" fill="none" stroke="${GOLD}" stroke-width="2"/><circle cy="-120" r="2.6" fill="${GOLD}" transform="rotate(${i * 22.5 + 11.25})"/>`).join('');
  return svg('-200 -140 400 280', `<circle r="134" fill="#1d1210"/><circle r="130" fill="none" stroke="${GOLD}" stroke-width="2"/>${petals}
    <circle r="66" fill="${color}" stroke="${GOLD}" stroke-width="3"/><g transform="translate(-46 -46) scale(1.44)">${(UNIT_ICONS[icon] || UNIT_ICONS.star)().replace('<svg', '<svg width="64" height="64"')}</g>`, '');
}
