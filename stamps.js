/* Passport stamps and hero illustration, drawn as SVG so they stay sharp on any screen. */
const STAMPS = [
  { id: "projects", label: "Projects", city: "SINGAPORE", word: "PROJECTS", ink: "#4434a8", shape: "perf",
    art: `<path d="M68 122h64l8 10H60zM74 122V86h52v36M84 112V96M92 112V96M108 112V96M116 112V96M80 96q20-10 40 0"/>` },
  { id: "experience", label: "Experience", city: "AUSTRALIA", word: "EXPERIENCE", ink: "#8d2f6b", shape: "circle",
    art: `<path d="M52 122h96M62 122q4-34 30-46-2 28 8 46M92 122q6-44 36-60-4 34 6 60M128 122q2-22 18-30-2 16 0 30M50 136q8-6 16 0t16 0 16 0 16 0 16 0 16 0"/>` },
  { id: "education", label: "Education", city: "ENGLAND", word: "EDUCATION", ink: "#242a68", shape: "hex",
    art: `<path d="M112 134V78l10-18 10 18v56M112 90h20M54 134v-30h58M62 104V94M74 104V94M86 104V94M98 104V94M62 134v-16M74 134v-16M86 134v-16M98 134v-16M48 134h104"/><circle cx="122" cy="102" r="6"/>` },
  { id: "achievements", label: "Achievements", city: "JAPAN", word: "AWARDS", ink: "#8d2f6b", shape: "circle",
    art: `<path d="M54 134l32-54h28l32 54M80 90l10 8 10-8 10 8 10-8M86 108h28v8q0 12-14 14-14-2-14-14zM86 112h-8q0 10 10 10M114 112h8q0 10-10 10M100 130v6M90 138h20"/>` },
  { id: "certificates", label: "Certificates", city: "SOUTH KOREA", word: "CERTIFICATES", ink: "#4434a8", shape: "square",
    art: `<path d="M54 134v-30h92v30M46 104q20-4 28-22h52q8 18 28 22zM66 82q14-4 20-16h28q6 12 20 16M88 134v-14q12-14 24 0v14"/>` },
  { id: "community", label: "Community", city: "CHINA", word: "COMMUNITY", ink: "#242a68", shape: "oval",
    art: `<path d="M52 128q48-44 96 0M70 128q30-24 60 0M100 92V66M86 92h28M80 80q20-4 20-14 0 10 20 14M50 138q8-5 16 0t16 0 16 0 16 0 16 0 16 0"/>` },
  { id: "about", label: "About me", city: "ITALY", word: "ABOUT ME", ink: "#8d2f6b", shape: "perf",
    art: `<path d="M56 134V78q44-16 88 0v56M56 98q44-14 88 0M56 118q44-12 88 0M50 134h100M68 134v-9a6 6 0 0 1 12 0v9M94 134v-10a6 6 0 0 1 12 0v10M120 134v-9a6 6 0 0 1 12 0v9M70 94v-8M94 90v-8M106 90v-8M130 94v-8"/>` },
  { id: "contact", label: "Contact", city: "THAILAND", word: "CONTACT", ink: "#4434a8", shape: "oval",
    art: `<path d="M56 90h54v38H56zM56 90l27 22 27-22M134 132V62M122 132l6-30h12l6 30M126 92h16M130 76h8"/>` }
];

function stampSVG(s) {
  const frame = {
    circle: `<circle cx="100" cy="100" r="94"/><circle cx="100" cy="100" r="85" stroke-width="1.5"/>`,
    oval: `<ellipse cx="100" cy="100" rx="96" ry="84"/><ellipse cx="100" cy="100" rx="88" ry="76" stroke-width="1.5" stroke-dasharray="3 4"/>`,
    hex: `<path d="M100 5 184 52v96l-84 47-84-47V52z"/><path d="M100 16 175 57v86l-75 41-75-41V57z" stroke-width="1.5"/>`,
    square: `<rect x="12" y="12" width="176" height="176" rx="22"/><rect x="21" y="21" width="158" height="158" rx="15" stroke-width="1.5"/>`,
    perf: `<rect x="10" y="14" width="180" height="172" rx="4" stroke-dasharray="11 5"/><rect x="21" y="25" width="158" height="150" stroke-width="1.5"/>`
  }[s.shape];
  const round = s.shape === "circle" || s.shape === "oval";
  const top = round ? "M34 100a66 62 0 0 1 132 0" : "M36 52h128";
  const bottom = round ? "M28 100a72 68 0 0 0 144 0" : "M36 162h128";
  const size = s.word.length > 9 ? 17 : 20;
  return `<svg viewBox="0 0 200 200" aria-hidden="true" style="color:${s.ink}">
    <defs><path id="t-${s.id}" d="${top}"/><path id="b-${s.id}" d="${bottom}"/></defs>
    <g filter="url(#ink)" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      ${frame}<g stroke-width="2.4">${s.art}</g>
      <g fill="currentColor" stroke="none" font-family="'Source Serif 4', Georgia, serif" font-weight="700" text-anchor="middle">
        <text font-size="${s.city.length > 9 ? 16 : 19}" letter-spacing="${s.city.length > 9 ? 1 : 2}"><textPath href="#t-${s.id}" startOffset="50%">${s.city}</textPath></text>
        <text font-size="${size}" letter-spacing="1.5"><textPath href="#b-${s.id}" startOffset="50%">${s.word}</textPath></text>
      </g>
    </g></svg>`;
}

const HERO = `<svg viewBox="0 0 570 380">
  <g fill="#f6dce8" opacity=".7"><path d="M20 330q10-40 60-30 20-45 75-22 40-10 45 30 30 0 30 22z"/><path d="M330 90q8-30 45-22 18-32 55-14 35-4 36 24 24 2 24 12z"/></g>
  <g fill="none" stroke="#a99ddc" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 352h250"/>
    <path d="M70 352l10-112h18l-8 112M118 352l6-112h18v112M166 352l-2-112h18l12 112M66 240q70-16 136 0l-6-12q-60-14-124 0z"/>
    <circle cx="232" cy="310" r="32"/><path d="M232 278v64M200 310h64M209 287l46 46M255 287l-46 46M218 352l14-42 14 42"/>
    <path d="M20 352q2-30 18-36 8 16 8 36q4-36 14-44 10 20 4 44"/>
  </g>
  <path d="M300 70c30-55 100-40 70-15s-40-35 60-40" fill="none" stroke="#6a5cc4" stroke-width="2.5" stroke-dasharray="5 7"/>
  <path transform="translate(436 2) rotate(70 18 18) scale(1.6)" fill="#242a68" d="M21 16v-2l-8-5V3.500a1.500 1.500 0 0 0-3 0V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z"/>
  <g transform="rotate(6 458 255)" font-family="Inter, system-ui, sans-serif" font-weight="600" text-anchor="middle">
    <rect x="366" y="150" width="184" height="210" rx="16" fill="#fff" stroke="#cfc3ea" stroke-width="2"/>
    <path d="M366 188v-22q0-16 16-16h152q16 0 16 16v22z" fill="#4434a8"/>
    <text x="458" y="174" font-size="12" letter-spacing="2" fill="#fff">BOARDING PASS</text>
    <g fill="#242a68"><text x="403" y="222" font-size="24">SIN</text><text x="513" y="222" font-size="24">NRT</text>
      <path transform="translate(447 203) rotate(90 11 11) scale(.92)" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>
      <g font-size="9" opacity=".6" letter-spacing=".5"><text x="403" y="238">SINGAPORE</text><text x="513" y="238">TOKYO</text><text x="416" y="266">FLIGHT</text><text x="504" y="266">SEAT</text></g>
      <g font-size="15"><text x="416" y="285">WS 2028</text><text x="504" y="285">24A</text></g></g>
    <path d="M378 302h160" stroke="#cfc3ea" stroke-width="2" stroke-dasharray="5 6" fill="none"/>
    <path d="M400 318v26M405 318v26M411 318v26M415 318v26M422 318v26M426 318v26M434 318v26M438 318v26M443 318v26M451 318v26M456 318v26M460 318v26M468 318v26M474 318v26M478 318v26M486 318v26M492 318v26M496 318v26M504 318v26M509 318v26M515 318v26" stroke="#242a68" stroke-width="2.5"/></g>
  <g transform="translate(-18 0) rotate(-9 270 220)"><rect x="182" y="90" width="182" height="256" rx="14" fill="#7a63b8"/><rect x="182" y="90" width="16" height="256" rx="8" fill="#654fa1"/>
    <g fill="none" stroke="#f6efff" stroke-width="2.5" stroke-linecap="round"><circle cx="278" cy="212" r="40"/><ellipse cx="278" cy="212" rx="18" ry="40"/><path d="M238 212h80M244 191h68M244 233h68M222 210q-6 50 38 66M334 210q6 50-38 66M222 232l12-4M226 250l12-8M334 232l-12-4M330 250l-12-8"/><rect x="262" y="308" width="32" height="18" rx="4"/><circle cx="278" cy="317" r="4"/></g>
    <text x="278" y="143" text-anchor="middle" fill="#f6efff" font-family="'Source Serif 4', Georgia, serif" font-weight="700" font-size="28" letter-spacing="3">PASSPORT</text></g>
</svg>`;

/* Simple line covers for projects without a screenshot. */
const COVERS = {
  kaki: `<path d="M20 130q60-50 130-10t150-30M60 160l40-120M230 170l-30-150"/><path d="M110 92c-14-18-20-26-20-36a20 20 0 0 1 40 0c0 10-6 18-20 36zM214 118c-12-15-17-22-17-31a17 17 0 0 1 34 0c0 9-5 16-17 31z"/><circle cx="110" cy="56" r="7"/><circle cx="214" cy="87" r="6"/>`,
  thryve: `<rect x="115" y="18" width="90" height="145" rx="14"/><path d="M148 30h24M132 112h56M132 130h40"/><circle cx="160" cy="70" r="24"/><path d="M160 58c10-8 18 6 0 18-18-12-10-26 0-18zM60 90h35M225 90h35"/>`,
  aven: `<circle cx="160" cy="90" r="55"/><path d="M160 55v70M177 70q-30-14-34 6t17 16 14 24-34 4M50 140l40-30 25 18M205 75l25 14 40-42"/>`,
  crane: `<path d="M70 155h80M90 155V35h20v120M90 55l20 20-20 20 20 20-20 20M60 35h210L100 10 60 35M240 35v55M226 90h28v26h-28z"/>`,
  dashboard: `<rect x="45" y="30" width="230" height="120" rx="8"/><path d="M45 55h230M75 130v-35M100 130V75M125 130v-50M150 115l30-20 25 10 45-35"/>`,
  forecast: `<path d="M50 30v120h220M55 125l25-30 20 15 25-45 25 30 25-20"/><path stroke-dasharray="6 7" d="M175 75l30-25 25 15 35-30"/>`,
  analysis: `<path d="M50 30v120h220M80 150v-50M115 150V70M150 150v-35"/><circle cx="215" cy="85" r="32"/><path d="M238 108l28 28"/>`,
  network: `<path d="M80 50l80 40M80 90h80M80 130l80-40M80 50l80 80M160 90l80-25M160 130l80-65M160 90l80 30"/><g fill="#f4effb"><circle cx="80" cy="50" r="12"/><circle cx="80" cy="90" r="12"/><circle cx="80" cy="130" r="12"/><circle cx="160" cy="90" r="12"/><circle cx="160" cy="130" r="12"/><circle cx="240" cy="65" r="12"/><circle cx="240" cy="120" r="12"/></g>`,
  dna: `<path d="M60 55q50 70 100 0t100 0M60 125q50-70 100 0t100 0M85 77v26M110 90v0M135 77v26M185 77v26M235 77v26"/>`,
  database: `<ellipse cx="160" cy="45" rx="55" ry="17"/><path d="M105 45v90c0 9 25 17 55 17s55-8 55-17V45M105 75c0 9 25 17 55 17s55-8 55-17M105 105c0 9 25 17 55 17s55-8 55-17"/>`
};
const cover = (k) => `<svg class="shot cover" viewBox="0 0 320 180" aria-hidden="true" fill="none" stroke="#5a48ad" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${COVERS[k]}</svg>`;

/* One skyline for each stop. */
const SKYLINES = {
  projects: `<svg viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax meet"><path d="M0 136h1200M250 136l8-90h22l-4 90M322 136l4-90h22v90M394 136l-2-90h22l8 90M244 46q92-20 184 0l-8-12q-84-18-168 0zM620 136a44 44 0 0 1 88 0M664 92v44M633 105l31 31M695 105l-31 31M800 136V70h34v66M844 136V42h30v94M884 136V84h36v52M940 136c-4-40 4-60 8-70 10 14 14 40 10 70M970 136c0-30 10-46 16-52 8 12 8 36 4 52M120 136q4-40 24-52M144 84q-24-6-34 10M144 84q4-22 26-22M144 84q22-4 30 14"/></svg>`,
  experience: `<svg viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax meet"><path d="M0 136h1200M230 136q10-60 62-84-6 48 18 84M296 136q14-78 76-108-10 62 12 108M374 136q8-48 44-66-6 34 4 66M620 136q120-130 240 0M620 110h240M660 110v-22M700 110V78M740 110V71M780 110V78M820 110v-22M605 136V92h15v44M860 136V92h15v44M960 120q20-16 40 0zM980 120V76l26 36z"/></svg>`,
  education: `<svg viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax meet"><path d="M0 136h1200M300 136V48l18-34 18 34v88M300 66h36M318 14V2M230 136V96h70M336 96h120v40M250 136v-24M275 136v-24M360 136v-24M390 136v-24M420 136v-24M660 136V60h30v76M790 136V60h30v76M690 90h100M690 104q50-30 100 0M660 60l15-20 15 20M790 60l15-20 15 20M880 136v-30a50 50 0 0 1 100 0v30M930 56V36M920 36h20"/></svg>`,
  achievements: `<svg viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax meet"><path d="M0 136h1200M220 136l150-110h70l150 110M345 45l22 16 20-16 20 16 22-16 18 15M800 136V50M760 58q40-10 80 0M770 76h60M720 136q20-30 0-60M720 76q-30-30-46 0M720 76q26-34 48-6M930 136l8-24h44l8 24M942 112l6-22h24l6 22M952 90l4-22h8l4 22M960 68V48"/></svg>`,
  certificates: `<svg viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax meet"><path d="M0 136h1200M300 136V96h240v40M270 96q50-8 70-44h160q20 36 70 44zM340 52q20-6 34-22h92q14 16 34 22M330 136v-28M390 136v-28M450 136v-28M510 136v-28M760 136l10-80h12l10 80M776 56V16M762 46h28M762 56h28M900 136q60-70 120 0M960 136q70-90 150 0"/></svg>`,
  community: `<svg viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax meet"><path d="M0 136h1200M300 136l8-26h64l8 26M312 110v-24h56v24M304 86q36-6 36-20 0 14 36 20zM318 66v-18h44v18M310 48q30-6 30-18 0 12 30 18zM340 30V14M520 136q90-70 180 0M548 136q62-42 124 0M780 120q30 20 60 0zM810 120V96M880 136q10-50 0-90M880 66q20 4 30 24M880 80q-18 2-28 22M960 136q10-40 0-72M960 80q18 4 28 22"/></svg>`,
  about: `<svg viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax meet"><path d="M0 136h1200M330 136V46q130-36 260 0v90M330 76q130-32 260 0M330 106q130-28 260 0M356 136v-16a12 12 0 0 1 24 0v16M408 136v-18a12 12 0 0 1 24 0v18M460 136v-20a12 12 0 0 1 24 0v20M512 136v-18a12 12 0 0 1 24 0v18M560 136v-16a10 10 0 0 1 20 0v16M760 136l14-104M800 136L786 32M774 32l6-14 6 14M766 70h30M880 136q-4-60 8-90 14 30 8 90M930 136q-4-44 6-66 12 22 8 66"/></svg>`,
  contact: `<svg viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax meet"><path d="M0 136h1200M330 136l20-40h80l20 40M350 96l14-30h52l14 30M364 66l10-24h32l10 24M374 42L390 4l16 38M250 136l14-34h26l14 34M264 102l13-42 13 42M476 136l14-34h26l14 34M490 102l13-42 13 42M700 136q40-24 100 0zM720 122q40-10 66 0M750 118V92h20M900 136V84l40-30 40 30v52M890 90l50-42 50 42"/></svg>`,
};
