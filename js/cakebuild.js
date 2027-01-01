/* CAKERY — illustrated cake that builds itself in the hero:
   sponge layers stack up, chocolate ganache pours and drips, decoration lands on top.
   CK.cakeSVG() returns the markup; app.js animates the parts by class name. */
(function () {
  const CX = 300, RX = 200, RY = 48;
  const r = n => Math.round(n * 10) / 10;
  // one cylinder: bottom ellipse + side + top ellipse
  function cyl(cls, top, bot, side, topFill, extra) {
    return `<g class="${cls}">
      <ellipse cx="${CX}" cy="${bot}" rx="${RX}" ry="${RY}" fill="${side}"/>
      <rect x="${CX - RX}" y="${top}" width="${RX * 2}" height="${bot - top}" fill="${side}"/>
      ${extra || ''}
      ${side === 'url(#cbSponge)' ? `<rect x="${CX - RX}" y="${top}" width="${RX * 2}" height="${bot - top}" fill="url(#cbCrumbP)"/>` : ''}
      <rect x="${CX - RX}" y="${top}" width="${RX * 2}" height="${bot - top}" fill="url(#cbSide)"/>
      <ellipse cx="${CX}" cy="${top}" rx="${RX}" ry="${RY}" fill="${topFill}"/>
    </g>`;
  }
  // front arc y for a given x on an ellipse centred at (CX, cy)
  const arcY = (x, cy, rx = RX, ry = RY) => cy + ry * Math.sqrt(Math.max(0, 1 - ((x - CX) / rx) ** 2));

  function drips(topY) {
    // deterministic pseudo-random so the cake looks the same every visit
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const out = [];
    for (let x = CX - RX + 6; x <= CX + RX - 6; x += 15 + rnd() * 13) {
      const y = arcY(x, topY) - 2, w = 9 + rnd() * 8, len = 22 + rnd() * (Math.abs(x - CX) < 140 ? 95 : 45);
      out.push(`<path class="cb-drip" d="M${r(x - w / 2)},${r(y)} V${r(y + len)} a${r(w / 2)},${r(w / 2 + 2)} 0 0 0 ${r(w)},0 V${r(y)} Z" fill="url(#cbDrip)"/>`);
    }
    return out.join('');
  }

  const meringue = (x, y, s) => `<g class="cb-dec"><g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="2" rx="30" ry="8" fill="rgba(0,0,0,.35)"/>
      <path d="M-30,0 C-32,-22 -12,-30 -6,-46 C-3,-56 0,-66 2,-74 C5,-62 8,-52 12,-44 C20,-30 34,-22 30,0 Z" fill="url(#cbMer)"/>
      <path d="M-24,-6 C-14,-18 10,-18 24,-8 M-17,-22 C-8,-30 8,-30 16,-22 M-10,-36 C-4,-42 5,-42 9,-36 M-4,-50 C0,-54 3,-54 5,-50" fill="none" stroke="rgba(160,110,60,.45)" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M-20,-8 C-22,-20 -10,-28 -5,-40" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="3" stroke-linecap="round"/>
    </g></g>`;
  const strawberry = (x, y, s, rot) => `<g class="cb-dec"><g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
      <ellipse cx="0" cy="30" rx="22" ry="6" fill="rgba(0,0,0,.3)"/>
      <path d="M0,-26 C20,-28 30,-8 22,10 C15,25 5,32 0,34 C-5,32 -15,25 -22,10 C-30,-8 -20,-28 0,-26 Z" fill="url(#cbBerry)"/>
      ${[[-10, -8], [0, -12], [10, -6], [-14, 6], [-4, 4], [8, 8], [16, -2], [-6, 18], [5, 20]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="1.4" ry="2.2" fill="#f6d77a" opacity=".9"/>`).join('')}
      <path d="M-14,-24 L-4,-22 L0,-34 L4,-22 L14,-24 L6,-18 L0,-22 L-6,-18 Z" fill="#3f7a35"/>
      <path d="M-12,-12 C-16,-2 -14,8 -10,14" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="3" stroke-linecap="round"/>
    </g></g>`;
  const blueberry = (x, y, s) => `<g class="cb-dec"><g transform="translate(${x},${y}) scale(${s})">
      <circle r="11" fill="url(#cbBlue)"/><circle cx="-4" cy="-4" r="3" fill="rgba(255,255,255,.35)"/>
      <path d="M-3,-10 L0,-7 L3,-10" fill="none" stroke="#1a1b2e" stroke-width="1.4"/>
    </g></g>`;
  const gold = (x, y, s, rot) => `<g class="cb-dec"><g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
      <path d="M-14,-4 L-6,-12 L4,-10 L14,-14 L12,-2 L16,6 L4,8 L-4,14 L-10,6 Z" fill="url(#cbGold)"/>
    </g></g>`;
  const shard = (x, y, s, rot) => `<g class="cb-dec"><g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
      <path d="M-10,0 L-4,-70 L16,-46 L12,0 Z" fill="url(#cbShard)"/><path d="M-4,-70 L16,-46" stroke="rgba(255,230,200,.35)" stroke-width="2"/>
    </g></g>`;

  const TOP = 352;
  CK.cakeSVG = () => `<svg class="cb" viewBox="0 0 600 760" role="img" aria-label="A chocolate cake being built: sponge, ganache and decoration">
  <defs>
    <linearGradient id="cbSponge" x1="0" x2="1"><stop offset="0" stop-color="#24130c"/><stop offset=".22" stop-color="#5e3826"/><stop offset=".45" stop-color="#734632"/><stop offset=".75" stop-color="#4a2b1d"/><stop offset="1" stop-color="#1c0f0a"/></linearGradient>
    <radialGradient id="cbSpongeTop" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#7b4d37"/><stop offset="1" stop-color="#4a2b1d"/></radialGradient>
    <linearGradient id="cbCream" x1="0" x2="1"><stop offset="0" stop-color="#bfa682"/><stop offset=".3" stop-color="#fbf2e2"/><stop offset=".6" stop-color="#f1e2c8"/><stop offset="1" stop-color="#8f7655"/></linearGradient>
    <radialGradient id="cbCreamTop" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#fff9ee"/><stop offset="1" stop-color="#e9d6b6"/></radialGradient>
    <radialGradient id="cbGan" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#5a3020"/><stop offset=".5" stop-color="#2c150c"/><stop offset="1" stop-color="#160a05"/></radialGradient>
    <linearGradient id="cbDrip" x1="0" x2="1"><stop offset="0" stop-color="#1a0b06"/><stop offset=".35" stop-color="#4a2618"/><stop offset=".55" stop-color="#2a140b"/><stop offset="1" stop-color="#120804"/></linearGradient>
    <linearGradient id="cbPour" x1="0" x2="1"><stop offset="0" stop-color="#1a0b06"/><stop offset=".4" stop-color="#5a3020"/><stop offset=".55" stop-color="#7a4a33"/><stop offset="1" stop-color="#1a0b06"/></linearGradient>
    <linearGradient id="cbBoard" x1="0" x2="1"><stop offset="0" stop-color="#6d5232"/><stop offset=".35" stop-color="#e2c48f"/><stop offset=".6" stop-color="#b8925c"/><stop offset="1" stop-color="#5a4127"/></linearGradient>
    <radialGradient id="cbMer" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#fffaf0"/><stop offset=".55" stop-color="#f1dfc0"/><stop offset="1" stop-color="#c8975e"/></radialGradient>
    <radialGradient id="cbBerry" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff6a5c"/><stop offset=".5" stop-color="#d3222e"/><stop offset="1" stop-color="#6e0a16"/></radialGradient>
    <radialGradient id="cbBlue" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#6a78a8"/><stop offset=".6" stop-color="#2c3462"/><stop offset="1" stop-color="#14172e"/></radialGradient>
    <linearGradient id="cbGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c2"/><stop offset=".4" stop-color="#d8ad62"/><stop offset=".7" stop-color="#f6dc9c"/><stop offset="1" stop-color="#9c7334"/></linearGradient>
    <linearGradient id="cbShard" x1="0" x2="1"><stop offset="0" stop-color="#140904"/><stop offset=".6" stop-color="#3c1f12"/><stop offset="1" stop-color="#5c3322"/></linearGradient>
    <linearGradient id="cbSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".25" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
    <radialGradient id="cbShadow"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <pattern id="cbCrumbP" width="14" height="11" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1" fill="rgba(20,8,4,.45)"/><circle cx="10" cy="8" r=".9" fill="rgba(20,8,4,.35)"/><circle cx="8" cy="2" r=".6" fill="rgba(140,90,60,.25)"/></pattern>
    <linearGradient id="cbShine" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="cbBody"><rect x="${CX - RX}" y="200" width="${RX * 2}" height="${630 - 200}"/><ellipse cx="${CX}" cy="630" rx="${RX}" ry="${RY}"/></clipPath>
  </defs>
  <ellipse class="cb-glow" cx="${CX}" cy="672" rx="270" ry="50" fill="url(#cbShadow)"/>
  <g class="cb-board"><ellipse cx="${CX}" cy="662" rx="252" ry="62" fill="#5a4127"/><rect x="${CX - 252}" y="646" width="504" height="16" fill="url(#cbBoard)"/><ellipse cx="${CX}" cy="646" rx="252" ry="62" fill="url(#cbBoard)"/><ellipse cx="${CX}" cy="646" rx="236" ry="56" fill="none" stroke="rgba(255,240,200,.35)" stroke-width="1.5" stroke-dasharray="3 6"/></g>
  <g class="cb-ghost" fill="none" stroke="rgba(230,203,160,.55)" stroke-width="1.4">
    <path pathLength="1" d="M${CX - RX},${TOP} V630 A${RX},${RY} 0 0 0 ${CX + RX},630 V${TOP}"/>
    <ellipse pathLength="1" cx="${CX}" cy="${TOP}" rx="${RX}" ry="${RY}"/>
  </g>
  <g>${cyl('cb-s1', 552, 630, 'url(#cbSponge)', 'url(#cbSpongeTop)')}</g>
  ${cyl('cb-c1', 530, 552, 'url(#cbCream)', 'url(#cbCreamTop)')}
  <g>${cyl('cb-s2', 452, 530, 'url(#cbSponge)', 'url(#cbSpongeTop)')}</g>
  ${cyl('cb-c2', 430, 452, 'url(#cbCream)', 'url(#cbCreamTop)')}
  <g>${cyl('cb-s3', TOP, 430, 'url(#cbSponge)', 'url(#cbSpongeTop)')}</g>
  <rect class="cb-pour" x="${CX - 13}" y="-60" width="26" height="${TOP + 60}" rx="13" fill="url(#cbPour)"/>
  <g class="cb-gan">
    <path d="M${CX - RX - 3},${TOP} A${RX + 3},${RY + 2} 0 0 0 ${CX + RX + 3},${TOP} V${TOP + 14} A${RX + 3},${RY + 2} 0 0 1 ${CX - RX - 3},${TOP + 14} Z" fill="url(#cbDrip)"/>
    <ellipse cx="${CX}" cy="${TOP}" rx="${RX + 3}" ry="${RY + 2}" fill="url(#cbGan)"/>
    <ellipse cx="${CX - 60}" cy="${TOP - 14}" rx="90" ry="14" fill="rgba(255,220,190,.16)"/>
  </g>
  <g class="cb-drips">${drips(TOP + 12)}</g>
  <g class="cb-decs" transform="translate(300,352) scale(1.35) translate(-300,-352)">
    ${shard(395, 330, 1, 14)}${shard(208, 334, .85, -12)}
    ${meringue(245, 336, .9)}${meringue(312, 326, 1.05)}${meringue(372, 340, .85)}
    ${strawberry(220, 362, .95, -18)}${strawberry(300, 372, 1.05, 6)}${strawberry(372, 364, .9, 22)}
    ${blueberry(262, 378, 1)}${blueberry(336, 382, .95)}${blueberry(410, 360, .9)}${blueberry(186, 356, .85)}
    ${gold(282, 344, 1, 20)}${gold(350, 352, .8, -30)}${gold(236, 358, .7, 60)}
  </g>
  <g clip-path="url(#cbBody)"><rect class="cb-shine" x="40" y="300" width="120" height="380" fill="url(#cbShine)" transform="skewX(-14)"/></g>
</svg>`;
})();
