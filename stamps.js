/* Passport stamps and hero illustration, drawn as SVG so they stay sharp on any screen. */
const STAMPS = [
  { id: "projects", label: "Projects", city: "SINGAPORE", word: "PROJECTS", ink: "#4434a8", shape: "perf",
    art: `<path d="M68 122h64l8 10H60zM74 122V86h52v36M84 112V96M92 112V96M108 112V96M116 112V96M80 96q20-10 40 0"/>` },
  { id: "experience", label: "Experience", city: "HONG KONG", word: "EXPERIENCE", ink: "#8d2f6b", shape: "circle",
    art: `<path d="M62 118h62l-10 14H74zM92 118V72M92 74q26 16 24 40H92M88 82q-20 12-20 32h20M130 118V88h8v-10l4-8 4 8v40M52 138q8-6 16 0t16 0 16 0 16 0 16 0 16 0"/>` },
  { id: "education", label: "Education", city: "LONDON", word: "EDUCATION", ink: "#242a68", shape: "hex",
    art: `<path d="M112 134V78l10-18 10 18v56M112 90h20M54 134v-30h58M62 104V94M74 104V94M86 104V94M98 104V94M62 134v-16M74 134v-16M86 134v-16M98 134v-16M48 134h104"/><circle cx="122" cy="102" r="6"/>` },
  { id: "achievements", label: "Achievements", city: "TOKYO", word: "AWARDS", ink: "#8d2f6b", shape: "circle",
    art: `<path d="M54 134l32-54h28l32 54M80 90l10 8 10-8 10 8 10-8M86 108h28v8q0 12-14 14-14-2-14-14zM86 112h-8q0 10 10 10M114 112h8q0 10-10 10M100 130v6M90 138h20"/>` },
  { id: "certificates", label: "Certificates", city: "SEOUL", word: "CERTIFICATES", ink: "#4434a8", shape: "square",
    art: `<path d="M54 134v-30h92v30M46 104q20-4 28-22h52q8 18 28 22zM66 82q14-4 20-16h28q6 12 20 16M88 134v-14q12-14 24 0v14"/>` },
  { id: "community", label: "Community", city: "HANGZHOU", word: "COMMUNITY", ink: "#242a68", shape: "oval",
    art: `<path d="M52 128q48-44 96 0M70 128q30-24 60 0M100 92V66M86 92h28M80 80q20-4 20-14 0 10 20 14M50 138q8-5 16 0t16 0 16 0 16 0 16 0 16 0"/>` },
  { id: "about", label: "About me", city: "KYOTO", word: "ABOUT ME", ink: "#8d2f6b", shape: "perf",
    art: `<path d="M66 94h16l6-10h24l6 10h16v40H66z"/><circle cx="100" cy="113" r="14"/><circle cx="100" cy="113" r="6"/><path d="M52 72q20-6 34 4M58 66v10M72 68v10M120 70h30M126 62h18M135 56v26"/>` },
  { id: "contact", label: "Contact", city: "BANGKOK", word: "CONTACT", ink: "#4434a8", shape: "oval",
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
        <text font-size="19" letter-spacing="2"><textPath href="#t-${s.id}" startOffset="50%">${s.city}</textPath></text>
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
  <g transform="translate(58 0) rotate(7 390 250)"><rect x="310" y="160" width="180" height="200" rx="14" fill="#fffaf2" stroke="#d9cfe8" stroke-width="2"/>
    <g fill="#242a68" font-family="Inter, sans-serif" font-weight="600"><text x="362" y="192" font-size="13" letter-spacing="1">BOARDING PASS</text><text x="364" y="236" font-size="24" textLength="104" lengthAdjust="spacingAndGlyphs">SIN → NRT</text><text x="370" y="268" font-size="11" opacity=".65">FLIGHT</text><text x="370" y="286" font-size="16">WS 2028</text><text x="458" y="268" font-size="11" opacity=".65">SEAT</text><text x="458" y="286" font-size="16">24A</text></g>
    <path d="M372 312v30M378 312v30M383 312v30M392 312v30M396 312v30M405 312v30M412 312v30M416 312v30M426 312v30M434 312v30M439 312v30M448 312v30M456 312v30M461 312v30M470 312v30" stroke="#242a68" stroke-width="2.5"/></g>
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
