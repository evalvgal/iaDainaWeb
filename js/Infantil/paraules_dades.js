/**
 * Banc de paraules d'Infantil per a l'activitat «Paraules» (vegeu paraules.js).
 *
 * Cada entrada duu la paraula en majúscules (tal com s'escriurà a les ratlles) i una
 * il·lustració SVG pròpia, dibuixada amb un estil pla comú perquè es vegi bé en
 * pissarres digitals, tauletes i mòbils sense dependre de fitxers externs.
 *
 * Per afegir una paraula nova: afegeix una entrada a PARAULES amb la seva il·lustració.
 * Convé que les lletres siguin totes diferents; si se'n repeteix alguna (VACA, ARBRE…),
 * l'activitat continua funcionant perquè la comparació es fa posició per posició.
 */

/**
 * Floc de neu: sis braços simètrics amb branquetes, per a la paraula NEU.
 */
function flocSvg(cx, cy, radi) {
  const linies = [];
  for (let i = 0; i < 6; i += 1) {
    const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
    const x2 = cx + Math.cos(angle) * radi;
    const y2 = cy + Math.sin(angle) * radi;
    linies.push(
      `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke-width="4.5"/>`
    );

    // Branquetes a mitja distància del braç, una a cada costat.
    const bx = cx + Math.cos(angle) * radi * 0.58;
    const by = cy + Math.sin(angle) * radi * 0.58;
    for (const desviacio of [-0.55, 0.55]) {
      const angleBranca = angle + desviacio;
      linies.push(
        `<line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${(bx + Math.cos(angleBranca) * radi * 0.3).toFixed(1)}" y2="${(by + Math.sin(angleBranca) * radi * 0.3).toFixed(1)}" stroke-width="3"/>`
      );
    }
  }
  return `<g stroke="#4a9fd4" stroke-linecap="round">${linies.join("")}</g>`;
}

export const PARAULES = [
  {
    id: "sol",
    paraula: "SOL",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un sol">
      <g stroke="#f5a623" stroke-width="7" stroke-linecap="round">
        <line x1="100" y1="30" x2="100" y2="14"/>
        <line x1="132" y1="43" x2="143" y2="32"/>
        <line x1="146" y1="75" x2="162" y2="75"/>
        <line x1="132" y1="107" x2="143" y2="118"/>
        <line x1="100" y1="120" x2="100" y2="136"/>
        <line x1="68" y1="107" x2="57" y2="118"/>
        <line x1="54" y1="75" x2="38" y2="75"/>
        <line x1="68" y1="43" x2="57" y2="32"/>
      </g>
      <circle cx="100" cy="75" r="34" fill="#ffd54f" stroke="#f0a020" stroke-width="4"/>
      <circle cx="89" cy="69" r="4" fill="#3a3a3a"/>
      <circle cx="111" cy="69" r="4" fill="#3a3a3a"/>
      <path d="M87 83 q13 11 26 0" fill="none" stroke="#3a3a3a" stroke-width="4" stroke-linecap="round"/>
      <circle cx="79" cy="80" r="5" fill="#ffb84d" opacity="0.65"/>
      <circle cx="121" cy="80" r="5" fill="#ffb84d" opacity="0.65"/>
    </svg>`
  },
  {
    id: "lluna",
    paraula: "LUNA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una lluna">
      <path d="M101.4 119 A44 44 0 1 0 138.8 54.2 A38 38 0 1 1 101.4 119 Z" fill="#ffe08a" stroke="#e0b020" stroke-width="4" stroke-linejoin="round"/>
      <path d="M46 34 l3.5 7 7 3.5 -7 3.5 -3.5 7 -3.5 -7 -7 -3.5 7 -3.5z" fill="#ffd54f"/>
      <path d="M160 96 l2.5 5 5 2.5 -5 2.5 -2.5 5 -2.5 -5 -5 -2.5 5 -2.5z" fill="#ffd54f"/>
      <circle cx="42" cy="112" r="4" fill="#ffe9a8"/>
      <circle cx="150" cy="34" r="3" fill="#ffe9a8"/>
      <circle cx="176" cy="120" r="3" fill="#ffe9a8"/>
    </svg>`
  },
  {
    id: "gat",
    paraula: "GAT",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un gat">
      <path d="M66 56 L74 12 L96 46 Z" fill="#e8a33d" stroke="#b8781f" stroke-width="4" stroke-linejoin="round"/>
      <path d="M134 56 L126 12 L104 46 Z" fill="#e8a33d" stroke="#b8781f" stroke-width="4" stroke-linejoin="round"/>
      <path d="M72 44 L77 22 L88 40 Z" fill="#f7c98b"/>
      <path d="M128 44 L123 22 L112 40 Z" fill="#f7c98b"/>
      <circle cx="100" cy="88" r="44" fill="#f0b95a" stroke="#b8781f" stroke-width="4"/>
      <ellipse cx="85" cy="80" rx="5" ry="8" fill="#3a3a3a"/>
      <ellipse cx="115" cy="80" rx="5" ry="8" fill="#3a3a3a"/>
      <circle cx="87" cy="77" r="1.8" fill="#ffffff"/>
      <circle cx="117" cy="77" r="1.8" fill="#ffffff"/>
      <path d="M94 98 h12 l-6 8z" fill="#d96b5b"/>
      <path d="M100 106 q-4 8 -12 6" fill="none" stroke="#7a5230" stroke-width="3" stroke-linecap="round"/>
      <path d="M100 106 q4 8 12 6" fill="none" stroke="#7a5230" stroke-width="3" stroke-linecap="round"/>
      <g stroke="#b8781f" stroke-width="3" stroke-linecap="round">
        <line x1="58" y1="90" x2="32" y2="86"/>
        <line x1="58" y1="100" x2="32" y2="106"/>
        <line x1="142" y1="90" x2="168" y2="86"/>
        <line x1="142" y1="100" x2="168" y2="106"/>
      </g>
    </svg>`
  },
  {
    id: "gos",
    paraula: "GOS",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un gos">
      <ellipse cx="52" cy="100" rx="15" ry="28" transform="rotate(-16 52 100)" fill="#a9713a" stroke="#8f5a26" stroke-width="4"/>
      <ellipse cx="148" cy="100" rx="15" ry="28" transform="rotate(16 148 100)" fill="#a9713a" stroke="#8f5a26" stroke-width="4"/>
      <circle cx="100" cy="90" r="42" fill="#c98a4b" stroke="#8f5a26" stroke-width="4"/>
      <ellipse cx="68" cy="74" rx="10" ry="12" fill="#e8c9a0" opacity="0.45"/>
      <circle cx="86" cy="80" r="6" fill="#3a3a3a"/>
      <circle cx="114" cy="80" r="6" fill="#3a3a3a"/>
      <circle cx="88" cy="78" r="2" fill="#ffffff"/>
      <circle cx="116" cy="78" r="2" fill="#ffffff"/>
      <ellipse cx="100" cy="104" rx="23" ry="17" fill="#e8c9a0" stroke="#b98a52" stroke-width="3"/>
      <ellipse cx="100" cy="96" rx="9" ry="7" fill="#3a3a3a"/>
      <path d="M100 103 v6" stroke="#7a5230" stroke-width="3" stroke-linecap="round"/>
      <path d="M100 109 q-7 6 -13 1" fill="none" stroke="#7a5230" stroke-width="3" stroke-linecap="round"/>
      <path d="M100 109 q7 6 13 1" fill="none" stroke="#7a5230" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "flor",
    paraula: "FLOR",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una flor">
      <path d="M100 96 V138" stroke="#4a8c3f" stroke-width="6" stroke-linecap="round"/>
      <path d="M100 122 q-22 -4 -28 -22 q22 -4 28 14z" fill="#6ab04c" stroke="#4a8c3f" stroke-width="3" stroke-linejoin="round"/>
      <path d="M100 132 q22 -4 28 -22 q-22 -4 -28 14z" fill="#6ab04c" stroke="#4a8c3f" stroke-width="3" stroke-linejoin="round"/>
      <g fill="#f47fb0" stroke="#d1508a" stroke-width="3">
        <ellipse cx="100" cy="46" rx="16" ry="24"/>
        <ellipse cx="100" cy="46" rx="16" ry="24" transform="rotate(60 100 70)"/>
        <ellipse cx="100" cy="46" rx="16" ry="24" transform="rotate(120 100 70)"/>
        <ellipse cx="100" cy="46" rx="16" ry="24" transform="rotate(180 100 70)"/>
        <ellipse cx="100" cy="46" rx="16" ry="24" transform="rotate(240 100 70)"/>
        <ellipse cx="100" cy="46" rx="16" ry="24" transform="rotate(300 100 70)"/>
      </g>
      <circle cx="100" cy="70" r="15" fill="#ffd54f" stroke="#e0a800" stroke-width="3"/>
      <circle cx="96" cy="67" r="2" fill="#e0a800" opacity="0.6"/>
      <circle cx="105" cy="74" r="2" fill="#e0a800" opacity="0.6"/>
    </svg>`
  },
  {
    id: "peix",
    paraula: "PEIX",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un peix">
      <path d="M130 80 L166 54 L166 106 Z" fill="#6fb8e8" stroke="#2f7fb5" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="88" cy="80" rx="46" ry="28" fill="#6fb8e8" stroke="#2f7fb5" stroke-width="4"/>
      <path d="M88 52 q10 -16 26 -10 q-8 16 -26 10z" fill="#4a9fd4" stroke="#2f7fb5" stroke-width="3" stroke-linejoin="round"/>
      <path d="M92 86 q-16 -10 -28 -2 q6 16 28 10z" fill="#4a9fd4" stroke="#2f7fb5" stroke-width="3" stroke-linejoin="round"/>
      <path d="M102 58 q9 22 0 44" fill="none" stroke="#2f7fb5" stroke-width="3"/>
      <circle cx="60" cy="74" r="6" fill="#3a3a3a"/>
      <circle cx="62" cy="72" r="2" fill="#ffffff"/>
      <path d="M46 84 q6 4 12 0" fill="none" stroke="#2f7fb5" stroke-width="3" stroke-linecap="round"/>
      <g fill="none" stroke="#8fd4f0" stroke-width="2.5">
        <circle cx="154" cy="44" r="5"/>
        <circle cx="166" cy="32" r="4"/>
        <circle cx="150" cy="22" r="3"/>
      </g>
    </svg>`
  },
  {
    id: "bola",
    paraula: "BOLA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una bola">
      <defs><clipPath id="bola-clip"><circle cx="100" cy="76" r="44"/></clipPath></defs>
      <circle cx="100" cy="76" r="44" fill="#ffffff"/>
      <g clip-path="url(#bola-clip)" fill="none" stroke-width="16">
        <path d="M58 40 q40 36 0 72" stroke="#e74c3c"/>
        <path d="M100 32 q42 44 0 88" stroke="#3498db"/>
        <path d="M142 40 q-40 36 0 72" stroke="#f1c40f"/>
      </g>
      <circle cx="100" cy="76" r="44" fill="none" stroke="#2f3b45" stroke-width="4"/>
      <ellipse cx="82" cy="58" rx="12" ry="9" fill="#ffffff" opacity="0.4" transform="rotate(-30 82 58)"/>
    </svg>`
  },
  {
    id: "poma",
    paraula: "POMA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una poma">
      <path d="M100 44 q-10 -12 -26 -9 q-28 5 -26 42 q2 42 30 48 q11 2 22 -6 q11 8 22 6 q28 -6 30 -48 q2 -37 -26 -42 q-16 -3 -26 9z" fill="#e74c3c" stroke="#b03a2e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M100 46 q-2 -18 12 -28" fill="none" stroke="#7a4a21" stroke-width="5" stroke-linecap="round"/>
      <path d="M112 22 q22 -10 26 4 q-18 10 -26 -4z" fill="#6ab04c" stroke="#4a8c3f" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="80" cy="70" rx="9" ry="15" fill="#ffffff" opacity="0.3" transform="rotate(-22 80 70)"/>
    </svg>`
  },
  {
    id: "nuvol",
    paraula: "NÚVOL",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un núvol">
      <g fill="#9fb6cc">
        <circle cx="68" cy="88" r="25"/>
        <circle cx="98" cy="68" r="33"/>
        <circle cx="130" cy="86" r="27"/>
        <rect x="43" y="86" width="115" height="28" rx="14"/>
      </g>
      <g fill="#eaf2fb">
        <circle cx="68" cy="88" r="22"/>
        <circle cx="98" cy="68" r="30"/>
        <circle cx="130" cy="86" r="24"/>
        <rect x="46" y="89" width="109" height="22" rx="11"/>
      </g>
      <path d="M58 78 q12 -12 30 -10" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
      <g fill="#9fd4f0">
        <path d="M70 120 q5 8 0 12 q-5 -4 0 -12z"/>
        <path d="M100 124 q5 8 0 12 q-5 -4 0 -12z"/>
        <path d="M130 120 q5 8 0 12 q-5 -4 0 -12z"/>
      </g>
    </svg>`
  },
  {
    id: "neu",
    paraula: "NEU",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un floc de neu">
      ${flocSvg(100, 75, 50)}
      <circle cx="100" cy="75" r="7" fill="#ffffff" stroke="#4a9fd4" stroke-width="3"/>
      <circle cx="42" cy="34" r="3" fill="#cfe8f7"/>
      <circle cx="162" cy="44" r="4" fill="#cfe8f7"/>
      <circle cx="38" cy="116" r="4" fill="#cfe8f7"/>
      <circle cx="168" cy="124" r="3" fill="#cfe8f7"/>
    </svg>`
  },
  {
    id: "foc",
    paraula: "FOC",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un foc">
      <rect x="60" y="128" width="80" height="10" rx="5" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/>
      <path d="M100 20 C122 46 138 68 138 90 A38 38 0 1 1 62 90 C62 68 78 46 100 20 Z" fill="#f39c12" stroke="#d35400" stroke-width="4" stroke-linejoin="round"/>
      <path d="M100 56 C113 74 120 86 120 96 A20 20 0 1 1 80 96 C80 86 87 74 100 56 Z" fill="#ffd54f"/>
      <path d="M100 92 C106 100 108 104 108 106 A8 8 0 1 1 92 106 C92 104 94 100 100 92 Z" fill="#fff3c4"/>
    </svg>`
  },
  {
    id: "roca",
    paraula: "ROCA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una roca">
      <ellipse cx="100" cy="126" rx="46" ry="7" fill="#e6e9ee"/>
      <path d="M52 118 q-10 -22 3 -40 q11 -16 33 -18 q24 -2 40 12 q16 14 13 32 q-3 20 -21 24 q-33 8 -68 -10z" fill="#a3a8b0" stroke="#5f6670" stroke-width="4" stroke-linejoin="round"/>
      <path d="M64 96 q20 -12 36 -6" fill="none" stroke="#7b818a" stroke-width="3" stroke-linecap="round"/>
      <path d="M84 120 q7 -14 21 -17" fill="none" stroke="#7b818a" stroke-width="3" stroke-linecap="round"/>
      <circle cx="40" cy="120" r="6" fill="#b8bdc4" stroke="#6f757e" stroke-width="2"/>
      <circle cx="162" cy="114" r="5" fill="#b8bdc4" stroke="#6f757e" stroke-width="2"/>
    </svg>`
  },
  {
    id: "mel",
    paraula: "MEL",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un pot de mel">
      <rect x="70" y="40" width="60" height="11" rx="5.5" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/>
      <path d="M76 51 h48 q8 0 8 10 v40 q0 18 -18 18 h-28 q-18 0 -18 -18 v-40 q0 -10 8 -10z" fill="#f6b93b" stroke="#c98a1a" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="100" cy="80" rx="17" ry="11" fill="#e08e0b" opacity="0.5"/>
      <path d="M76 62 h48" stroke="#c98a1a" stroke-width="2" opacity="0.6"/>
      <g transform="translate(152 34)">
        <ellipse cx="-6" cy="-8" rx="5" ry="3" fill="#ffffff" opacity="0.85" stroke="#b9c6d4" stroke-width="1.5"/>
        <ellipse cx="2" cy="-10" rx="5" ry="3" fill="#ffffff" opacity="0.85" stroke="#b9c6d4" stroke-width="1.5"/>
        <ellipse cx="0" cy="0" rx="11" ry="8" fill="#f1c40f" stroke="#8a6a1a" stroke-width="2.5"/>
        <path d="M-4 -7 v14 M1 -8 v16" stroke="#8a6a1a" stroke-width="2"/>
        <circle cx="10" cy="-2" r="1.6" fill="#3a3a3a"/>
      </g>
    </svg>`
  },
  {
    id: "ou",
    paraula: "OU",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un ou">
      <ellipse cx="100" cy="128" rx="30" ry="6" fill="#ece6d8"/>
      <path d="M100 26 C121 26 135 57 135 86 C135 112 119 126 100 126 C81 126 65 112 65 86 C65 57 79 26 100 26 Z" fill="#fff6e0" stroke="#c9a86a" stroke-width="4"/>
      <ellipse cx="87" cy="60" rx="6" ry="13" fill="#ffffff" opacity="0.7" transform="rotate(-12 87 60)"/>
      <circle cx="112" cy="98" r="2.5" fill="#e8dcc0"/>
      <circle cx="90" cy="108" r="2" fill="#e8dcc0"/>
      <circle cx="108" cy="80" r="2" fill="#e8dcc0"/>
    </svg>`
  },
  {
    id: "tren",
    paraula: "TREN",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un tren">
      <g fill="#eaf2fb" stroke="#9fb6cc" stroke-width="2">
        <circle cx="140" cy="32" r="7"/>
        <circle cx="152" cy="22" r="5"/>
        <circle cx="160" cy="14" r="3.5"/>
      </g>
      <rect x="30" y="72" width="130" height="10" rx="5" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/>
      <path d="M40 72 V46 q0 -6 6 -6 h30 q6 0 6 6 v26z" fill="#3b82c4" stroke="#1f5c94" stroke-width="4" stroke-linejoin="round"/>
      <rect x="48" y="50" width="20" height="16" rx="3" fill="#bfe3f7" stroke="#1f5c94" stroke-width="2.5"/>
      <path d="M82 72 V32 h54 q6 0 6 6 v34z" fill="#e74c3c" stroke="#b03a2e" stroke-width="4" stroke-linejoin="round"/>
      <rect x="94" y="42" width="22" height="16" rx="3" fill="#bfe3f7" stroke="#1f5c94" stroke-width="2.5"/>
      <rect x="126" y="20" width="12" height="16" rx="3" fill="#5d4037" stroke="#3a2723" stroke-width="2.5"/>
      <g fill="#37474f" stroke="#1f2a30" stroke-width="3">
        <circle cx="54" cy="92" r="13"/>
        <circle cx="92" cy="92" r="13"/>
        <circle cx="130" cy="92" r="13"/>
      </g>
      <g fill="#90a4ae">
        <circle cx="54" cy="92" r="4"/>
        <circle cx="92" cy="92" r="4"/>
        <circle cx="130" cy="92" r="4"/>
      </g>
    </svg>`
  },
  {
    id: "vaca",
    paraula: "VACA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una vaca">
      <path d="M74 34 q-10 -12 0 -16 q8 -3 10 12" fill="none" stroke="#d9c7a0" stroke-width="6" stroke-linecap="round"/>
      <path d="M126 34 q10 -12 0 -16 q-8 -3 -10 12" fill="none" stroke="#d9c7a0" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="54" cy="60" rx="16" ry="10" transform="rotate(-24 54 60)" fill="#e8c9a0" stroke="#b8781f" stroke-width="3.5"/>
      <ellipse cx="146" cy="60" rx="16" ry="10" transform="rotate(24 146 60)" fill="#e8c9a0" stroke="#b8781f" stroke-width="3.5"/>
      <circle cx="100" cy="84" r="44" fill="#ffffff" stroke="#8a919c" stroke-width="4"/>
      <path d="M62 60 q14 -10 24 2 q10 12 -4 18 q-16 6 -20 -20z" fill="#3a3a3a"/>
      <path d="M142 98 q12 2 10 14 q-4 12 -16 8 q-12 -6 6 -22z" fill="#3a3a3a"/>
      <circle cx="82" cy="72" r="5" fill="#3a3a3a"/>
      <circle cx="118" cy="72" r="5" fill="#3a3a3a"/>
      <ellipse cx="100" cy="108" rx="26" ry="17" fill="#f7cfd8" stroke="#d98ba0" stroke-width="3.5"/>
      <ellipse cx="91" cy="108" rx="4" ry="6" fill="#b96880"/>
      <ellipse cx="109" cy="108" rx="4" ry="6" fill="#b96880"/>
    </svg>`
  },
  {
    id: "arbre",
    paraula: "ARBRE",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un arbre">
      <path d="M92 118 h16 q-3 -24 -3 -42 h-10 q0 18 -3 42z" fill="#8d6e63" stroke="#5d4037" stroke-width="4" stroke-linejoin="round"/>
      <g fill="#4f9d55" stroke="#3d7a42" stroke-width="3">
        <circle cx="72" cy="66" r="26"/>
        <circle cx="128" cy="66" r="26"/>
        <circle cx="100" cy="50" r="32"/>
      </g>
      <g fill="#6ab04c">
        <circle cx="72" cy="64" r="23"/>
        <circle cx="128" cy="64" r="23"/>
        <circle cx="100" cy="48" r="29"/>
      </g>
      <circle cx="84" cy="58" r="4" fill="#e74c3c"/>
      <circle cx="118" cy="50" r="4" fill="#e74c3c"/>
      <circle cx="100" cy="74" r="4" fill="#e74c3c"/>
    </svg>`
  },
  {
    id: "pera",
    paraula: "PERA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una pera">
      <ellipse cx="100" cy="128" rx="34" ry="6" fill="#ece6d8"/>
      <path d="M100 32 C112 32 116 42 114 54 C112 66 120 76 126 90 C134 110 120 126 100 126 C80 126 66 110 74 90 C80 76 88 66 86 54 C84 42 88 32 100 32 Z" fill="#cddc6b" stroke="#9aa836" stroke-width="4" stroke-linejoin="round"/>
      <path d="M100 32 q0 -12 10 -16" fill="none" stroke="#7a4a21" stroke-width="5" stroke-linecap="round"/>
      <path d="M110 18 q20 -10 24 4 q-16 10 -24 -4z" fill="#6ab04c" stroke="#4a8c3f" stroke-width="3"/>
      <ellipse cx="88" cy="100" rx="6" ry="12" fill="#ffffff" opacity="0.35" transform="rotate(-16 88 100)"/>
    </svg>`
  },
  {
    id: "llimona",
    paraula: "LLIMONA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una llimona">
      <ellipse cx="100" cy="128" rx="58" ry="6" fill="#ece6d8"/>
      <path d="M46 78 L26 84 L48 92 Z" fill="#ffe135" stroke="#e0b020" stroke-width="2"/>
      <path d="M154 76 L176 82 L152 90 Z" fill="#ffe135" stroke="#e0b020" stroke-width="2"/>
      <ellipse cx="100" cy="82" rx="58" ry="26" fill="#ffe135" stroke="#e0b020" stroke-width="4"/>
      <path d="M148 58 q20 -10 24 4 q-16 10 -24 -4z" fill="#6ab04c" stroke="#4a8c3f" stroke-width="3"/>
      <ellipse cx="78" cy="72" rx="14" ry="8" fill="#fff9c4" opacity="0.8" transform="rotate(-18 78 72)"/>
    </svg>`
  },
  {
    id: "figa",
    paraula: "FIGA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una figa">
      <ellipse cx="100" cy="128" rx="32" ry="6" fill="#ece6d8"/>
      <path d="M100 32 C120 56 134 78 134 96 A34 34 0 1 1 66 96 C66 78 80 56 100 32 Z" fill="#8e44ad" stroke="#6c3483" stroke-width="4" stroke-linejoin="round"/>
      <path d="M100 32 q2 -8 10 -12" fill="none" stroke="#7a4a21" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="86" cy="74" rx="8" ry="16" fill="#ffffff" opacity="0.25" transform="rotate(-20 86 74)"/>
    </svg>`
  },
  {
    id: "gelat",
    paraula: "GELAT",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un gelat">
      <path d="M74 88 L100 138 L126 88 Z" fill="#e8b06a" stroke="#b9834a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M84 102 L114 96 M88 116 L112 110" stroke="#b9834a" stroke-width="2.5" opacity="0.7"/>
      <circle cx="100" cy="66" r="28" fill="#f7a6c1" stroke="#d1508a" stroke-width="4"/>
      <path d="M76 60 q12 -10 24 -4 q12 -6 24 4" fill="none" stroke="#d1508a" stroke-width="3" opacity="0.6"/>
      <circle cx="100" cy="32" r="8" fill="#e74c3c" stroke="#b03a2e" stroke-width="3"/>
    </svg>`
  },
  {
    id: "caramel",
    paraula: "CARAMEL",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un caramel">
      <defs><clipPath id="caramel-clip"><circle cx="100" cy="76" r="27"/></clipPath></defs>
      <path d="M74 76 L46 56 L52 78 L46 98 Z" fill="#f26d7d" stroke="#c0392b" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M126 76 L154 56 L148 78 L154 98 Z" fill="#f26d7d" stroke="#c0392b" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="100" cy="76" r="27" fill="#f26d7d"/>
      <g clip-path="url(#caramel-clip)" fill="none" stroke="#ffffff" stroke-width="7" opacity="0.75">
        <path d="M58 56 Q100 76 58 98"/>
        <path d="M142 56 Q100 76 142 98"/>
      </g>
      <circle cx="100" cy="76" r="27" fill="none" stroke="#c0392b" stroke-width="4"/>
    </svg>`
  },
  {
    id: "suc",
    paraula: "SUC",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un got de suc">
      <path d="M68 42 L78 124 Q79 130 86 130 H114 Q121 130 122 124 L132 42 Z" fill="#eaf4fb" stroke="#8aa5bf" stroke-width="4" stroke-linejoin="round"/>
      <path d="M73 68 L80 122 Q81 126 87 126 H113 Q119 126 120 122 L127 68 Z" fill="#ffb347"/>
      <ellipse cx="100" cy="68" rx="27" ry="6" fill="#ffc966"/>
      <path d="M116 14 L104 84" stroke="#e74c3c" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "got",
    paraula: "GOT",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un got">
      <path d="M68 40 L78 124 Q79 130 86 130 H114 Q121 130 122 124 L132 40 Z" fill="#f2f9ff" stroke="#8aa5bf" stroke-width="4" stroke-linejoin="round"/>
      <path d="M80 50 L87 118 M100 50 L100 122 M116 52 L111 112" stroke="#bcd7ea" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
      <ellipse cx="100" cy="40" rx="32" ry="7" fill="#ffffff" stroke="#8aa5bf" stroke-width="4"/>
    </svg>`
  },
  {
    id: "plat",
    paraula: "PLAT",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un plat">
      <circle cx="100" cy="76" r="48" fill="#ffffff" stroke="#9aa6b4" stroke-width="4"/>
      <circle cx="100" cy="76" r="30" fill="#eaf3fb" stroke="#b9cfe0" stroke-width="3.5"/>
      <circle cx="100" cy="76" r="12" fill="#f7fbfe" stroke="#cfe0ec" stroke-width="3"/>
    </svg>`
  },
  {
    id: "clau",
    paraula: "CLAU",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una clau">
      <circle cx="54" cy="76" r="18" fill="#f6c445" stroke="#c9a227" stroke-width="4"/>
      <circle cx="54" cy="76" r="8" fill="#f4f7fb" stroke="#c9a227" stroke-width="3"/>
      <rect x="72" y="70" width="78" height="12" rx="6" fill="#f6c445" stroke="#c9a227" stroke-width="4"/>
      <rect x="128" y="82" width="11" height="22" rx="4" fill="#f6c445" stroke="#c9a227" stroke-width="3"/>
      <rect x="145" y="82" width="11" height="28" rx="4" fill="#f6c445" stroke="#c9a227" stroke-width="3"/>
    </svg>`
  },
  {
    id: "vela",
    paraula: "VELA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una vela">
      <path d="M100 24 C108 38 112 46 112 52 A12 12 0 1 1 88 52 C88 46 92 38 100 24 Z" fill="#ffd54f" stroke="#f0a020" stroke-width="3.5"/>
      <path d="M100 54 v8" stroke="#3a3a3a" stroke-width="3" stroke-linecap="round"/>
      <rect x="86" y="62" width="28" height="58" rx="8" fill="#f7a6c1" stroke="#d1508a" stroke-width="4"/>
      <path d="M86 72 q6 10 0 18" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.6"/>
      <ellipse cx="100" cy="126" rx="30" ry="8" fill="#c0392b" stroke="#8e2b20" stroke-width="3.5"/>
    </svg>`
  },
  {
    id: "bota",
    paraula: "BOTA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una bota">
      <path d="M66 30 H104 V84 Q104 94 114 98 Q136 106 146 118 Q152 124 152 128 H70 Q62 128 62 120 V40 Q62 30 66 30 Z" fill="#3b82c4" stroke="#1f5c94" stroke-width="4" stroke-linejoin="round"/>
      <path d="M104 44 h22 v16 h-22z" fill="#bfe3f7" stroke="#1f5c94" stroke-width="2.5"/>
      <path d="M62 124 H152 V128 Q152 134 146 134 H68 Q62 134 62 128 Z" fill="#2c3e50" stroke="#1f2a30" stroke-width="3"/>
    </svg>`
  },
  {
    id: "mitjo",
    paraula: "MITJÓ",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un mitjó">
      <path d="M80 30 H112 V74 Q112 86 122 92 Q140 102 148 116 Q154 128 142 132 Q132 134 126 124 Q116 108 100 102 Q84 96 84 84 V30 Z" fill="#f4f6fb" stroke="#9aa6b4" stroke-width="4" stroke-linejoin="round"/>
      <rect x="78" y="28" width="36" height="16" rx="5" fill="#e74c3c"/>
      <rect x="78" y="44" width="36" height="8" rx="4" fill="#ffd54f"/>
      <path d="M96 96 Q110 106 118 120" fill="none" stroke="#cfd8e2" stroke-width="3" opacity="0.8"/>
    </svg>`
  },
  {
    id: "cometa",
    paraula: "COMETA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un cometa">
      <path d="M100 20 L138 64 L100 108 L62 64 Z" fill="#6fb8e8" stroke="#2f7fb5" stroke-width="4" stroke-linejoin="round"/>
      <path d="M100 20 V108 M62 64 H138" stroke="#2f7fb5" stroke-width="2.5" opacity="0.6"/>
      <path d="M100 108 Q106 122 96 134" fill="none" stroke="#8a6a4a" stroke-width="3"/>
      <path d="M104 118 l9 3 -7 7z" fill="#e74c3c"/>
      <path d="M99 130 l-9 1 6 7z" fill="#f1c40f"/>
    </svg>`
  },
  {
    id: "regal",
    paraula: "REGAL",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un regal">
      <rect x="58" y="72" width="84" height="54" rx="6" fill="#e74c3c" stroke="#b03a2e" stroke-width="4"/>
      <rect x="92" y="72" width="16" height="54" fill="#ffd54f" stroke="#e0a800" stroke-width="2"/>
      <rect x="52" y="58" width="96" height="18" rx="4" fill="#c0392b" stroke="#8e2b20" stroke-width="3.5"/>
      <rect x="92" y="58" width="16" height="18" fill="#ffd54f" stroke="#e0a800" stroke-width="2"/>
      <path d="M100 56 C92 42 78 40 76 48 C74 56 88 58 100 56 Z" fill="#ffd54f" stroke="#e0a800" stroke-width="3"/>
      <path d="M100 56 C108 42 122 40 124 48 C126 56 112 58 100 56 Z" fill="#ffd54f" stroke="#e0a800" stroke-width="3"/>
      <circle cx="100" cy="56" r="5" fill="#e0a800"/>
    </svg>`
  },
  {
    id: "cargol",
    paraula: "CARGOL",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un cargol">
      <rect x="42" y="94" width="112" height="24" rx="12" fill="#e8c9a0" stroke="#b8781f" stroke-width="4"/>
      <path d="M124 96 Q122 72 138 66 L146 72 Q134 78 136 96 Z" fill="#e8c9a0" stroke="#b8781f" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="144" cy="62" r="13" fill="#e8c9a0" stroke="#b8781f" stroke-width="4"/>
      <path d="M138 52 L128 38 M150 50 L156 34" stroke="#b8781f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="127" cy="36" r="4" fill="#b8781f"/>
      <circle cx="157" cy="32" r="4" fill="#b8781f"/>
      <circle cx="82" cy="78" r="34" fill="#f0b95a" stroke="#b8781f" stroke-width="4"/>
      <path d="M98 78 A16 16 0 1 1 82 62 A9 9 0 1 0 91 80" fill="none" stroke="#b8781f" stroke-width="4" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "formiga",
    paraula: "FORMIGA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una formiga">
      <ellipse cx="134" cy="82" rx="26" ry="20" fill="#4a4a4a" stroke="#262626" stroke-width="4"/>
      <ellipse cx="92" cy="80" rx="17" ry="13" fill="#4a4a4a" stroke="#262626" stroke-width="4"/>
      <circle cx="58" cy="78" r="15" fill="#4a4a4a" stroke="#262626" stroke-width="4"/>
      <circle cx="54" cy="74" r="4.5" fill="#ffffff"/>
      <circle cx="64" cy="74" r="4.5" fill="#ffffff"/>
      <path d="M50 66 L42 50 M66 66 L74 50" stroke="#262626" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="41" cy="48" r="4" fill="#262626"/>
      <circle cx="75" cy="48" r="4" fill="#262626"/>
      <g stroke="#262626" stroke-width="3.5" fill="none" stroke-linecap="round">
        <path d="M84 90 L76 112 L68 118"/>
        <path d="M92 92 L92 114 L86 122"/>
        <path d="M100 90 L108 112 L116 118"/>
      </g>
    </svg>`
  },
  {
    id: "dofi",
    paraula: "DOFÍ",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un dofí">
      <ellipse cx="92" cy="76" rx="52" ry="24" transform="rotate(-14 92 76)" fill="#7fb3d9" stroke="#4a7fa5" stroke-width="4"/>
      <path d="M84 58 Q90 34 110 32 Q102 46 100 62 Z" fill="#5f93bd" stroke="#4a7fa5" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M140 64 Q160 62 172 72 Q160 82 138 78 Z" fill="#7fb3d9" stroke="#4a7fa5" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M44 66 Q26 54 20 58 Q28 70 26 82 Q40 86 54 78 Z" fill="#5f93bd" stroke="#4a7fa5" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="136" cy="68" r="4.5" fill="#26313a"/>
      <path d="M148 80 q8 -2 12 -6" fill="none" stroke="#4a7fa5" stroke-width="3" stroke-linecap="round"/>
      <path d="M16 122 Q36 112 56 122 Q76 132 96 122 Q116 112 136 122 Q156 132 184 122" fill="none" stroke="#6fb8e8" stroke-width="5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "cebra",
    paraula: "CEBRA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una zebra">
      <path d="M66 46 L58 16 L88 40 Z" fill="#ffffff" stroke="#6b7280" stroke-width="4" stroke-linejoin="round"/>
      <path d="M134 46 L142 16 L112 40 Z" fill="#ffffff" stroke="#6b7280" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 40 L64 26 L80 38 Z" fill="#3a3a3a"/>
      <path d="M132 40 L136 26 L120 38 Z" fill="#3a3a3a"/>
      <ellipse cx="100" cy="84" rx="42" ry="46" fill="#ffffff" stroke="#6b7280" stroke-width="4"/>
      <g stroke="#3a3a3a" stroke-width="7" stroke-linecap="round" fill="none">
        <path d="M100 44 v14"/>
        <path d="M82 50 q-4 8 -2 16"/>
        <path d="M118 50 q4 8 2 16"/>
        <path d="M70 78 q6 6 8 14"/>
        <path d="M130 78 q-6 6 -8 14"/>
      </g>
      <ellipse cx="100" cy="112" rx="26" ry="18" fill="#e5e7eb" stroke="#6b7280" stroke-width="3.5"/>
      <ellipse cx="91" cy="112" rx="4" ry="6" fill="#4b5563"/>
      <ellipse cx="109" cy="112" rx="4" ry="6" fill="#4b5563"/>
      <circle cx="84" cy="74" r="5" fill="#3a3a3a"/>
      <circle cx="116" cy="74" r="5" fill="#3a3a3a"/>
    </svg>`
  },
  {
    id: "tigre",
    paraula: "TIGRE",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un tigre">
      <circle cx="62" cy="50" r="15" fill="#f39c3d" stroke="#c96a1a" stroke-width="4"/>
      <circle cx="138" cy="50" r="15" fill="#f39c3d" stroke="#c96a1a" stroke-width="4"/>
      <circle cx="62" cy="50" r="7" fill="#f7c98b"/>
      <circle cx="138" cy="50" r="7" fill="#f7c98b"/>
      <circle cx="100" cy="86" r="46" fill="#f39c3d" stroke="#c96a1a" stroke-width="4"/>
      <g stroke="#3a3a3a" stroke-width="6" stroke-linecap="round" fill="none">
        <path d="M100 44 v16"/>
        <path d="M84 48 q-2 8 0 14"/>
        <path d="M116 48 q2 8 0 14"/>
        <path d="M66 78 q8 4 10 12"/>
        <path d="M134 78 q-8 4 -10 12"/>
      </g>
      <ellipse cx="100" cy="104" rx="24" ry="16" fill="#fdf3e3" stroke="#c96a1a" stroke-width="3"/>
      <path d="M94 96 h12 l-6 8z" fill="#3a3a3a"/>
      <path d="M100 104 q-3 7 -10 5 M100 104 q3 7 10 5" fill="none" stroke="#7a5230" stroke-width="3" stroke-linecap="round"/>
      <circle cx="84" cy="80" r="5" fill="#3a3a3a"/>
      <circle cx="116" cy="80" r="5" fill="#3a3a3a"/>
    </svg>`
  },
  {
    id: "col",
    paraula: "COL",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una col">
      <ellipse cx="100" cy="126" rx="48" ry="7" fill="#e2ecd4"/>
      <circle cx="100" cy="80" r="44" fill="#689f38" stroke="#4a7a26" stroke-width="4"/>
      <circle cx="86" cy="70" r="24" fill="#9ccc65" stroke="#689f38" stroke-width="3"/>
      <circle cx="116" cy="70" r="24" fill="#9ccc65" stroke="#689f38" stroke-width="3"/>
      <circle cx="100" cy="92" r="26" fill="#aed581" stroke="#689f38" stroke-width="3"/>
      <path d="M100 92 q-16 -10 -14 -28 M100 92 q16 -10 14 -28 M100 92 q0 14 0 20" fill="none" stroke="#689f38" stroke-width="3"/>
    </svg>`
  },
  {
    id: "sal",
    paraula: "SAL",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una salera">
      <path d="M74 54 H126 L134 118 Q134 126 126 126 H74 Q66 126 66 118 Z" fill="#eef3f8" stroke="#9aa6b4" stroke-width="4" stroke-linejoin="round"/>
      <rect x="70" y="38" width="60" height="18" rx="9" fill="#c0392b" stroke="#8e2b20" stroke-width="3.5"/>
      <g fill="#8e2b20">
        <circle cx="84" cy="47" r="2.5"/>
        <circle cx="93" cy="47" r="2.5"/>
        <circle cx="102" cy="47" r="2.5"/>
        <circle cx="111" cy="47" r="2.5"/>
      </g>
      <path d="M84 66 v44 M100 66 v44 M116 66 v44" stroke="#cfd8e2" stroke-width="3" opacity="0.8"/>
    </svg>`
  },
  {
    id: "sucre",
    paraula: "SUCRE",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sucre">
      <g fill="#ffffff" stroke="#b9c6d4" stroke-width="3">
        <rect x="74" y="44" width="20" height="20" rx="3" transform="rotate(-8 84 54)"/>
        <rect x="102" y="40" width="20" height="20" rx="3" transform="rotate(6 112 50)"/>
        <rect x="88" y="58" width="20" height="20" rx="3" transform="rotate(-4 98 68)"/>
      </g>
      <path d="M56 84 H144 Q144 112 116 122 H84 Q56 112 56 84 Z" fill="#f4f6fb" stroke="#9aa6b4" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="100" cy="84" rx="44" ry="8" fill="#ffffff" stroke="#9aa6b4" stroke-width="3.5"/>
    </svg>`
  },
  {
    id: "gota",
    paraula: "GOTA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una gota">
      <path d="M100 22 C122 54 136 76 136 96 A36 36 0 1 1 64 96 C64 76 78 54 100 22 Z" fill="#6fb8e8" stroke="#2f7fb5" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="84" cy="96" rx="9" ry="16" fill="#ffffff" opacity="0.35" transform="rotate(-14 84 96)"/>
    </svg>`
  },
  {
    id: "bosc",
    paraula: "BOSC",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un bosc">
      <ellipse cx="100" cy="126" rx="78" ry="10" fill="#c8dfae"/>
      <rect x="46" y="104" width="8" height="18" fill="#8d6e63"/>
      <path d="M50 42 L74 76 H26 Z" fill="#2e8b57" stroke="#1f6b43" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M50 64 L78 100 H22 Z" fill="#3aa76d" stroke="#1f6b43" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="96" y="92" width="8" height="22" fill="#8d6e63"/>
      <path d="M100 22 L126 58 H74 Z" fill="#2e8b57" stroke="#1f6b43" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M100 48 L130 86 H70 Z" fill="#3aa76d" stroke="#1f6b43" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="146" y="104" width="8" height="18" fill="#8d6e63"/>
      <path d="M150 42 L174 76 H126 Z" fill="#2e8b57" stroke="#1f6b43" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M150 64 L178 100 H122 Z" fill="#3aa76d" stroke="#1f6b43" stroke-width="3.5" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: "pont",
    paraula: "PONT",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un pont">
      <path d="M40 122 Q100 10 160 122 Z" fill="#c8b28a" stroke="#8d7448" stroke-width="4" stroke-linejoin="round"/>
      <path d="M62 112 Q100 48 138 112" fill="none" stroke="#8d7448" stroke-width="2.5" opacity="0.7"/>
      <rect x="26" y="56" width="148" height="14" rx="5" fill="#8d6e63" stroke="#5d4037" stroke-width="3.5"/>
      <g stroke="#5d4037" stroke-width="3">
        <line x1="42" y1="56" x2="42" y2="44"/>
        <line x1="72" y1="56" x2="72" y2="44"/>
        <line x1="100" y1="56" x2="100" y2="44"/>
        <line x1="128" y1="56" x2="128" y2="44"/>
        <line x1="158" y1="56" x2="158" y2="44"/>
      </g>
      <path d="M30 44 H170" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
      <path d="M14 134 Q34 126 54 134 Q74 142 94 134 Q114 126 134 134 Q154 142 186 134" fill="none" stroke="#6fb8e8" stroke-width="5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "dent",
    paraula: "DENT",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una dent">
      <path d="M68 38 Q100 24 132 38 Q146 46 144 66 Q142 80 134 94 Q126 108 124 120 Q122 130 113 130 Q106 130 104 118 Q102 106 100 106 Q98 106 96 118 Q94 130 87 130 Q78 130 76 120 Q74 108 66 94 Q58 80 56 66 Q54 46 68 38 Z" fill="#ffffff" stroke="#b0bec5" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="84" cy="58" rx="10" ry="14" fill="#e3f2fd" transform="rotate(-16 84 58)"/>
    </svg>`
  },
  {
    id: "porta",
    paraula: "PORTA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una porta">
      <rect x="50" y="20" width="100" height="112" rx="8" fill="#78909c" stroke="#546e7a" stroke-width="4"/>
      <rect x="60" y="30" width="80" height="102" rx="5" fill="#3b82c4" stroke="#1f5c94" stroke-width="4"/>
      <rect x="72" y="42" width="56" height="34" rx="4" fill="#5aa0e8" stroke="#1f5c94" stroke-width="3"/>
      <rect x="72" y="86" width="56" height="34" rx="4" fill="#5aa0e8" stroke="#1f5c94" stroke-width="3"/>
      <circle cx="130" cy="80" r="6" fill="#ffd54f" stroke="#e0a800" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: "goma",
    paraula: "GOMA",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Una goma">
      <ellipse cx="100" cy="122" rx="52" ry="7" fill="#ece6d8"/>
      <rect x="56" y="66" width="88" height="46" rx="8" fill="#f8bbd0" stroke="#c2185b" stroke-width="4"/>
      <rect x="56" y="56" width="88" height="24" rx="8" fill="#5c6bc0" stroke="#283593" stroke-width="4"/>
      <path d="M70 96 h60" stroke="#f48fb1" stroke-width="3" opacity="0.9"/>
      <path d="M70 88 h60" stroke="#f48fb1" stroke-width="3" opacity="0.6"/>
    </svg>`
  }
];
