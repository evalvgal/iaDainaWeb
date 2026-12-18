/**
 * Operacions amb fraccions pas a pas (suma, resta, multiplicació i divisió) — model lògic i vista
 * interactiva adaptats a iaDaina-web a partir dels programes de Python d'Operacions/Fraccions
 * (diccionari*Fraccio.py, grafics_*Fraccio.py i *Fraccio.py).
 */
import {
  escapeHtml,
  nombreAleatori,
  netejarEinesOperacionsXifresCapcalera,
  muntarEinesCapcalera,
  vincularTeclat,
  confetiHtml
} from "../operacions_comu.js";

export { netejarEinesOperacionsXifresCapcalera as netejarEinesFraccionsCapcalera };

const mcdEnters = (a, b) => (b === 0 ? a : mcdEnters(b, a % b));
const mcmEnters = (a, b) => (a / mcdEnters(a, b)) * b;

function passosDescomposicioVertical(n) {
  if (n <= 1) return [[{ nombre: n, divisor: null }]];
  const etapes = [];
  const files = [];
  let actual = n;
  let divisor = 2;
  while (actual > 1) {
    while (actual % divisor === 0) {
      files.push({ nombre: actual, divisor });
      actual /= divisor;
      etapes.push([...files.map((f) => ({ ...f })), { nombre: actual, divisor: null }]);
    }
    divisor += 1;
  }
  return etapes;
}

function factorsPrimers(n) {
  const factors = [];
  let temp = n;
  for (let d = 2; n >= 2 && d * d <= temp; d++) {
    while (temp % d === 0) {
      factors.push(d);
      temp /= d;
    }
  }
  if (temp > 1 && n >= 2) factors.push(temp);
  return factors;
}

function comptar(llista) {
  const m = new Map();
  llista.forEach((x) => m.set(x, (m.get(x) || 0) + 1));
  return m;
}

function textFactors(llista, per) {
  return llista.length ? llista.join(" × ") : String(per);
}

function calcularMcd(num, den) {
  const fa = factorsPrimers(num);
  const fb = factorsPrimers(den);
  const ca = comptar(fa);
  const cb = comptar(fb);
  const comuns = [];
  [...ca.keys()]
    .filter((p) => cb.has(p))
    .sort((x, y) => x - y)
    .forEach((p) => {
      for (let i = 0; i < Math.min(ca.get(p), cb.get(p)); i++) comuns.push(p);
    });
  const mcd = mcdEnters(num, den);
  const desc = `Descomposem ${num} = ${textFactors(fa, num)} i ${den} = ${textFactors(fb, den)}. `;
  const explicacio = comuns.length
    ? `${desc}Els factors primers comuns amb menor exponent són ${comuns.join(" × ")}, per tant M.C.D.(${num}, ${den}) = ${mcd}.`
    : `${desc}No tenen factors primers comuns (a part d'1), per tant M.C.D.(${num}, ${den}) = 1.`;
  return { mcd, explicacio };
}

function calcularMcm(b, d) {
  const fb = factorsPrimers(b);
  const fd = factorsPrimers(d);
  const cb = comptar(fb);
  const cd = comptar(fd);
  const primers = [...new Set([...cb.keys(), ...cd.keys()])].sort((x, y) => x - y);
  const factors = [];
  primers.forEach((p) => {
    for (let i = 0; i < Math.max(cb.get(p) || 0, cd.get(p) || 0); i++) factors.push(p);
  });
  const mcm = mcmEnters(b, d);
  const explicacio = factors.length
    ? `Descomposem ${b} = ${textFactors(fb, b)} i ${d} = ${textFactors(fd, d)}. Agafem els factors primers comuns i no comuns amb major exponent: ${factors.join(" × ")} = ${mcm}. Per tant, m.c.m.(${b}, ${d}) = ${mcm}.`
    : `m.c.m.(${b}, ${d}) = ${mcm}.`;
  return { mcm, explicacio };
}

const ESTAT_REDUCCIO = {
  numARed: null,
  denARed: null,
  descNum: [],
  descDen: [],
  mcd: null,
  divNumFet: false,
  divDenFet: false,
  numReduit: null,
  denReduit: null
};

function descripcioDescomposicio(etapes, i, nombre) {
  const act = etapes[Math.min(i, etapes.length - 1)];
  if (i < etapes.length && act.length >= 2 && act[act.length - 2].divisor !== null) {
    const ant = act[act.length - 2];
    return `En ${nombre}: ${ant.nombre} ÷ ${ant.divisor} = ${act[act.length - 1].nombre}`;
  }
  if (i >= etapes.length) return `La descomposició de ${nombre} ja és completa`;
  return null;
}

function afegirReduccio(st, passos, push, num, den) {
  const etapesNum = passosDescomposicioVertical(num);
  const etapesDen = passosDescomposicioVertical(den);
  const { mcd, explicacio: expMcd } = calcularMcd(num, den);
  const numRed = num / mcd;
  const denRed = den / mcd;
  const n = Math.max(etapesNum.length, etapesDen.length);
  const cap = `Reducció de ${num}/${den}`;

  for (let i = 0; i < n; i++) {
    const parts = [descripcioDescomposicio(etapesNum, i, num), descripcioDescomposicio(etapesDen, i, den)].filter(Boolean);
    push(
      "reduccio_descomposicio",
      `${cap}: descomposició en factors primers`,
      `${cap} (pas ${i + 1} de ${n}): ${parts.length ? parts.join(". ") + "." : `Iniciem la descomposició de ${num} i ${den}.`}`,
      {
        numARed: num,
        denARed: den,
        descNum: etapesNum[Math.min(i, etapesNum.length - 1)],
        descDen: etapesDen[Math.min(i, etapesDen.length - 1)],
        mcd: null,
        divNumFet: false,
        divDenFet: false,
        numReduit: null,
        denReduit: null
      }
    );
  }

  const fixos = { numARed: num, denARed: den, descNum: etapesNum[etapesNum.length - 1], descDen: etapesDen[etapesDen.length - 1] };
  push("reduccio_mcd", `${cap}: conclusió del M.C.D.`, `${cap}: ${expMcd}`, { ...fixos, mcd, divNumFet: false, divDenFet: false, numReduit: null, denReduit: null });
  push(
    "reduccio_div_num",
    `${cap}: dividim el numerador entre ${mcd}`,
    `${cap}: dividim el numerador (${num}) entre el M.C.D. (${mcd}): ${num} ÷ ${mcd} = ${numRed}.`,
    { ...fixos, mcd, divNumFet: true, divDenFet: false, numReduit: numRed, denReduit: null }
  );
  const final =
    mcd > 1
      ? `${cap}: dividim el denominador (${den}) entre el M.C.D. (${mcd}): ${den} ÷ ${mcd} = ${denRed}. La fracció reduïda al màxim és ${numRed}/${denRed}.`
      : `${cap}: dividim el denominador (${den}) entre el M.C.D. (1): ${den} ÷ 1 = ${denRed}. Com que el M.C.D. és 1, la fracció ja és irreductible: ${numRed}/${denRed}.`;
  push("reduccio_final", `${cap}: dividim el denominador entre ${mcd}`, final, {
    ...fixos,
    mcd,
    divNumFet: true,
    divDenFet: true,
    numReduit: numRed,
    denReduit: denRed
  });
  return { numRed, denRed };
}

const OPS = {
  suma: {
    signe: "+",
    titol: "Suma",
    verb: "sumar",
    imperatiu: "Sumem",
    nom: "suma",
    calc: (x, y) => x + y,
    nomFase: "suma"
  },
  resta: {
    signe: "−",
    titol: "Resta",
    verb: "restar",
    imperatiu: "Restem",
    nom: "resta",
    calc: (x, y) => x - y,
    nomFase: "resta"
  }
};

function nouEstatBase(tipus, a, b, c, d) {
  return {
    tipus,
    a,
    b,
    c,
    d,
    mcm: null,
    mcmComplet: false,
    descB: [],
    descD: [],
    factorA: null,
    factorC: null,
    aEq: null,
    cEq: null,
    numResultat: null,
    denResultat: null,
    calcNum: null,
    calcDen: null,
    ...ESTAT_REDUCCIO
  };
}

function construirAritmetica(tipus, a, b, c, d) {
  const op = OPS[tipus];
  const mateix = b === d;
  const st = nouEstatBase(tipus, a, b, c, d);
  const passos = [];
  const push = (fase, titolPas, explicacio, patch) => {
    Object.assign(st, patch);
    passos.push({ ...st, fase, titolPas, explicacio });
  };
  let numRes;
  let denRes;

  if (mateix) {
    const den = b;
    numRes = op.calc(a, c);
    denRes = den;
    st.mcm = den;
    st.mcmComplet = true;
    const nota = tipus === "resta" ? ` (la segona fracció és menor que la primera, ja que ${c}/${den} < ${a}/${den})` : "";
    push(
      "inici",
      "1. Mateix denominador",
      `Volem ${op.verb} ${a}/${den} ${op.signe} ${c}/${den}${nota}. Com que tenen el mateix denominador (${den}), conservem ${den} i ${tipus === "suma" ? "sumarem" : "restem"} els numeradors (${a} ${op.signe} ${c}).`,
      {}
    );
    push(
      "calc_directa",
      `2. ${op.imperatiu} els numeradors`,
      `${op.imperatiu} els numeradors: ${a} ${op.signe} ${c} = ${numRes}, i mantenim el denominador comú ${denRes}. Obtenim la fracció ${op.nom === "suma" ? "suma" : "resultat"} ${numRes}/${denRes}.`,
      { numResultat: numRes, denResultat: denRes }
    );
  } else {
    const etapesB = passosDescomposicioVertical(b);
    const etapesD = passosDescomposicioVertical(d);
    const { mcm, explicacio: expMcm } = calcularMcm(b, d);
    const factorA = mcm / b;
    const factorC = mcm / d;
    const aEq = a * factorA;
    const cEq = c * factorC;
    numRes = op.calc(aEq, cEq);
    denRes = mcm;

    const n = Math.max(etapesB.length, etapesD.length);
    for (let i = 0; i < n; i++) {
      const parts = [descripcioDescomposicio(etapesB, i, b), descripcioDescomposicio(etapesD, i, d)].filter(Boolean);
      const intro = tipus === "resta" ? `Per restar ${a}/${b} - ${c}/${d} (on ${c}/${d} < ${a}/${b}), calculem` : "Calculem";
      push(
        "mcm_descomposicio",
        `1. Càlcul del m.c.m.(${b}, ${d}): descomposició en factors primers`,
        `${intro} el m.c.m.(${b}, ${d}) (pas ${i + 1} de ${n}): ${parts.length ? parts.join(". ") + "." : `Descomposem ${b} i ${d}.`}`,
        {
          mcmComplet: false,
          descB: etapesB[Math.min(i, etapesB.length - 1)],
          descD: etapesD[Math.min(i, etapesD.length - 1)]
        }
      );
    }
    push("mcm", `1. Conclusió del denominador comú: m.c.m.(${b}, ${d}) = ${mcm}`, expMcm, {
      mcm,
      mcmComplet: true,
      descB: etapesB[etapesB.length - 1],
      descD: etapesD[etapesD.length - 1]
    });
    push(
      "eq_primera",
      `2. Passem ${a}/${b} a denominador ${mcm}`,
      `Dividim el nou denominador (${mcm}) entre el denominador de la primera fracció (${b}): ${mcm} ÷ ${b} = ${factorA}. Multipliquem el numerador pel mateix factor: ${a} × ${factorA} = ${aEq}. Així, ${a}/${b} = ${aEq}/${mcm}.`,
      { factorA, aEq }
    );
    push(
      "eq_segona",
      `3. Passem ${c}/${d} a denominador ${mcm}`,
      `Dividim el nou denominador (${mcm}) entre el denominador de la segona fracció (${d}): ${mcm} ÷ ${d} = ${factorC}. Multipliquem el numerador pel mateix factor: ${c} × ${factorC} = ${cEq}. Així, ${c}/${d} = ${cEq}/${mcm}.`,
      { factorC, cEq }
    );
    push(
      "calc_equivalents",
      `4. ${op.imperatiu} les fraccions equivalents`,
      `Ara que tenen el mateix denominador (${mcm}), ${tipus === "suma" ? "sumem" : "restem"} els numeradors: ${aEq} ${op.signe} ${cEq} = ${numRes} i conservem el denominador ${denRes}. El resultat de la ${op.nom} és ${numRes}/${denRes}.`,
      { numResultat: numRes, denResultat: denRes }
    );
  }

  const { numRed, denRed } = afegirReduccio(st, passos, push, numRes, denRes);
  return { tipus, a, b, c, d, numReduit: numRed, denReduit: denRed, passos, clau: [tipus, a, b, c, d].join("|") };
}

function construirProducte(tipus, a, b, c, d) {
  const st = nouEstatBase(tipus, a, b, c, d);
  const passos = [];
  const push = (fase, titolPas, explicacio, patch) => {
    Object.assign(st, patch);
    passos.push({ ...st, fase, titolPas, explicacio });
  };
  let numRes;
  let denRes;
  if (tipus === "multiplicacio") {
    numRes = a * c;
    denRes = b * d;
    push(
      "calc_num",
      "1. Multipliquem els numeradors",
      `Per multiplicar ${a}/${b} × ${c}/${d}, multipliquem el numerador de la primera fracció pel numerador de la segona: ${a} × ${c} = ${numRes}.`,
      { calcNum: `Numeradors: ${a} × ${c} = ${numRes}` }
    );
    push(
      "calc_den",
      "2. Multipliquem els denominadors",
      `Multipliquem el denominador de la primera fracció pel denominador de la segona: ${b} × ${d} = ${denRes}. Obtenim la fracció resultant ${numRes}/${denRes}.`,
      { calcDen: `Denominadors: ${b} × ${d} = ${denRes}`, numResultat: numRes, denResultat: denRes }
    );
  } else {
    numRes = a * d;
    denRes = b * c;
    push(
      "calc_num",
      "1. Calculem el numerador del resultat",
      `Per dividir ${a}/${b} ÷ ${c}/${d}, el numerador del resultat és el producte del numerador de la primera fracció (${a}) pel denominador de la segona (${d}): ${a} × ${d} = ${numRes}.`,
      { calcNum: `Numerador resultat (1a num × 2a den): ${a} × ${d} = ${numRes}` }
    );
    push(
      "calc_den",
      "2. Calculem el denominador del resultat",
      `El denominador del resultat és el producte del denominador de la primera fracció (${b}) pel numerador de la segona (${c}): ${b} × ${c} = ${denRes}. Així obtenim la fracció resultat ${numRes}/${denRes}.`,
      { calcDen: `Denominador resultat (1a den × 2a num): ${b} × ${c} = ${denRes}`, numResultat: numRes, denResultat: denRes }
    );
  }
  const { numRed, denRed } = afegirReduccio(st, passos, push, numRes, denRes);
  return { tipus, a, b, c, d, numReduit: numRed, denReduit: denRed, passos, clau: [tipus, a, b, c, d].join("|") };
}

function generarAritmetica(tipus, mateix, ultim) {
  for (let i = 0; i < 400; i++) {
    const reduible = Math.random() < 0.75;
    let a;
    let b;
    let c;
    let d;

    if (mateix) {
      if (tipus === "suma") {
        if (reduible) {
          const factor = nombreAleatori(2, 18);
          b = nombreAleatori(1, Math.max(1, Math.floor(999 / factor)));
          const maxN = Math.max(1, Math.floor((999 * factor) / (2 * factor)));
          a = nombreAleatori(1, maxN);
          c = nombreAleatori(1, maxN);
        } else {
          a = nombreAleatori(1, 999);
          c = nombreAleatori(1, 999);
          b = nombreAleatori(1, 999);
        }
      } else if (reduible) {
        const factor = nombreAleatori(2, 18);
        b = nombreAleatori(1, Math.max(1, Math.floor(999 / factor)));
        a = nombreAleatori(2, Math.max(2, Math.floor(999 / factor))) * factor;
        c = nombreAleatori(1, Math.max(1, Math.floor((a - 1) / factor))) * factor;
        a = Math.min(999, a);
        c = Math.min(999, c);
      } else {
        b = nombreAleatori(1, 999);
        a = nombreAleatori(2, 999);
        c = nombreAleatori(1, a - 1);
      }
      d = b;
      if (tipus === "resta" && !(a > c)) continue;
    } else if (tipus === "suma") {
      if (reduible) {
        const factor = nombreAleatori(2, 6);
        const maxD = Math.max(2, Math.floor(50 / factor));
        b = nombreAleatori(2, maxD);
        d = nombreAleatori(2, maxD);
        if (b === d) d = (d % maxD) + 1;
      } else {
        b = nombreAleatori(1, 50);
        d = nombreAleatori(1, 50);
      }
      a = nombreAleatori(1, 50);
      c = nombreAleatori(1, 50);
      if (b === d) continue;
    } else {
      b = nombreAleatori(1, 50);
      d = nombreAleatori(1, 50);
      if (b === d) continue;
      a = nombreAleatori(1, 50);
      const maxC = Math.floor((a * d - 1) / b);
      if (maxC < 1) continue;
      c = nombreAleatori(1, Math.min(50, maxC));
      if (!(a * d > c * b)) continue;
    }

    const clau = [tipus, a, b, c, d].join("|");
    if (clau === ultim) continue;
    return construirAritmetica(tipus, a, b, c, d);
  }

  return mateix
    ? construirAritmetica(tipus, tipus === "suma" ? 4 : 10, 18, tipus === "suma" ? 8 : 4, 18)
    : construirAritmetica(tipus, tipus === "suma" ? 1 : 5, 6, 1, 4);
}

function generarProducte(tipus, ultim) {
  for (let i = 0; i < 200; i++) {
    const [a, b, c, d] = [0, 0, 0, 0].map(() => nombreAleatori(1, 30));
    if ([tipus, a, b, c, d].join("|") === ultim) continue;
    return construirProducte(tipus, a, b, c, d);
  }
  return construirProducte(tipus, 4, 6, 3, 8);
}

export function generarExerciciFraccions(tipus, mateix, ultim = null) {
  return tipus === "suma" || tipus === "resta" ? generarAritmetica(tipus, mateix, ultim) : generarProducte(tipus, ultim);
}

// ---------- Vista ----------

const COLORS_RATLLA = { verd: "#27ae60", lila: "#8e44ad", blau: "#2980b9", taronja: "#e67e22" };

function frac(n, d, cn = "", cd = "", cr = "", mida = "") {
  const estil = cr ? ` style="--fr-ratlla:${COLORS_RATLLA[cr]}"` : "";
  return `<span class="fr ${mida}"${estil}><span class="fr-n ${cn}">${n}</span><span class="fr-d ${cd}">${d}</span></span>`;
}

function fracColor(n, d, color, mida = "") {
  return frac(n, d, color, color, color.replace("c-", ""), mida);
}

function descomposicioHtml(files, color) {
  if (!files || !files.length) return "";
  return `<div class="fr-desc">${files
    .map(
      (f) =>
        `<div class="fr-desc-fila"><span class="fr-desc-n ${f.divisor === null ? "c-verd" : color}">${f.nombre}</span><span class="fr-desc-d ${f.divisor === null ? "fr-desc-final" : "c-lila"}">${f.divisor === null ? "" : f.divisor}</span></div>`
    )
    .join("")}</div>`;
}

function signeOperacio(tipus) {
  return { suma: "+", resta: "−", multiplicacio: "×", divisio: "÷" }[tipus];
}

function construirEsquema(exercici, pas) {
  const { tipus, a, b, c, d } = pas;
  const mateix = (tipus === "suma" || tipus === "resta") && b === d;
  const signe = signeOperacio(tipus);
  const arit = tipus === "suma" || tipus === "resta";
  const colorsA = arit
    ? mateix
      ? ["c-blau", "", "c-taronja", ""]
      : ["c-blau", "c-blau", "c-taronja", "c-taronja"]
    : tipus === "divisio"
      ? ["c-blau", "c-taronja", "c-taronja", "c-blau"]
      : ["c-blau", "c-taronja", "c-blau", "c-taronja"];

  let html = "";
  const mostraResultat = pas.numResultat !== null && (!arit || mateix);

  let expressio = `${frac(a, b, colorsA[0], colorsA[1])}<span class="fr-op">${signe}</span>${frac(c, d, colorsA[2], colorsA[3])}`;
  if (mostraResultat) expressio += `<span class="fr-op">=</span>${fracColor(pas.numResultat, pas.denResultat, "c-verd")}`;
  if (arit && !mateix && pas.mcm !== null) expressio += `<span class="fr-etiqueta c-lila">m.c.m. = ${pas.mcm}</span>`;
  html += `<div class="fr-fila">${expressio}</div>`;

  if (!arit) {
    if (pas.calcNum) html += `<div class="fr-linia-text c-blau">${escapeHtml(pas.calcNum)}</div>`;
    if (pas.calcDen) html += `<div class="fr-linia-text c-taronja">${escapeHtml(pas.calcDen)}</div>`;
  } else if (!mateix) {
    if (pas.descB.length || pas.descD.length) {
      html += `<div class="fr-desc-parell">
        <div><div class="fr-etiqueta c-blau">Factors de ${b}:</div>${descomposicioHtml(pas.descB, "c-blau")}</div>
        <div><div class="fr-etiqueta c-taronja">Factors de ${d}:</div>${descomposicioHtml(pas.descD, "c-taronja")}</div>
      </div>`;
      if (pas.mcmComplet) html += `<div class="fr-linia-text c-lila">m.c.m.(${b}, ${d}) = ${pas.mcm}</div>`;
    }
    if (pas.aEq !== null || pas.cEq !== null) {
      html += `<div class="fr-fila fr-fila-petita">`;
      if (pas.aEq !== null) html += `<span class="fr-etiqueta c-blau">×${pas.factorA} →</span>${fracColor(pas.aEq, pas.mcm, "c-blau", "fr-petita")}`;
      if (pas.cEq !== null) html += `<span class="fr-etiqueta c-taronja">×${pas.factorC} →</span>${fracColor(pas.cEq, pas.mcm, "c-taronja", "fr-petita")}`;
      html += `</div>`;
    }
    if (pas.numResultat !== null) {
      html += `<div class="fr-fila fr-fila-petita"><span class="fr-etiqueta c-verd">${tipus === "suma" ? "Suma" : "Resta"}:</span>
        ${fracColor(pas.aEq, pas.mcm, "c-blau", "fr-petita")}<span class="fr-op">${signe}</span>${fracColor(pas.cEq, pas.mcm, "c-taronja", "fr-petita")}
        <span class="fr-op">=</span>${fracColor(pas.numResultat, pas.denResultat, "c-verd", "fr-petita")}</div>`;
    }
  }

  let reduccio = "";
  if (pas.numARed !== null) {
    const { numARed: n, denARed: dn } = pas;
    reduccio = `<div class="fr-reduccio">
      <div class="fr-fila fr-fila-petita"><span class="fr-etiqueta c-lila fr-etiqueta-gran">Reducció de</span>${fracColor(n, dn, "c-lila", "fr-petita")}</div>
      <div class="fr-desc-parell">
        <div><div class="fr-etiqueta c-blau">Factors de ${n}:</div>${descomposicioHtml(pas.descNum, "c-blau")}</div>
        <div><div class="fr-etiqueta c-taronja">Factors de ${dn}:</div>${descomposicioHtml(pas.descDen, "c-taronja")}</div>
      </div>
      ${pas.mcd !== null ? `<div class="fr-linia-text c-lila fr-negreta">M.C.D.(${n}, ${dn}) = ${pas.mcd}</div>` : ""}
      ${pas.divNumFet ? `<div class="fr-linia-text c-blau">Num.: ${n} ÷ ${pas.mcd} = ${pas.numReduit}</div>` : ""}
      ${
        pas.divDenFet
          ? `<div class="fr-fila fr-fila-petita"><span class="fr-linia-text c-taronja">Den.: ${dn} ÷ ${pas.mcd} = ${pas.denReduit}</span>${fracColor(pas.numReduit, pas.denReduit, "c-verd", "fr-petita")}</div>`
          : ""
      }
    </div>`;
  }
  return { calcul: html, reduccio };
}

function estatInicial(exercici) {
  return { ...nouEstatBase(exercici.tipus, exercici.a, exercici.b, exercici.c, exercici.d) };
}

const TITOLS = { suma: "Suma", resta: "Resta", multiplicacio: "Multiplicació", divisio: "Divisió" };
const TIPUS_PER_DEMO = {
  "fraccions-suma": "suma",
  "fraccions-resta": "resta",
  "fraccions-multiplicacio": "multiplicacio",
  "fraccions-divisio": "divisio"
};

export function muntarFraccions(context, contenidor) {
  const tipus = TIPUS_PER_DEMO[context.exercici.demoTipus];
  const mateix = Boolean(context.denominador && context.denominador.id === "igual");
  let exercici = generarExerciciFraccions(tipus, mateix);
  let pasActual = 0;

  const { btnPas, btnNou } = muntarEinesCapcalera();

  contenidor.innerHTML = `
    <section class="panell-sumes-portades" aria-label="Activitat de ${TITOLS[tipus]} de fraccions">
      <div id="fraccions-contingut-dinamic" class="sumes-contingut-dinamic"></div>
    </section>
  `;
  const zona = contenidor.querySelector("#fraccions-contingut-dinamic");

  const renderitzar = () => {
    const { passos } = exercici;
    const completat = pasActual >= passos.length;
    const pas = pasActual > 0 ? passos[pasActual - 1] : null;

    btnPas.disabled = completat;
    btnPas.textContent = completat ? "Completat" : "Següent pas";

    const mateixDen = (tipus === "suma" || tipus === "resta") && exercici.b === exercici.d;
    const enunciat = `${TITOLS[tipus]}: ${exercici.a}/${exercici.b} ${signeOperacio(tipus)} ${exercici.c}/${exercici.d}`;
    const titolDreta = pas ? pas.titolPas : "Explicació pas a pas:";
    const text = pas
      ? pas.explicacio
      : `Prem "Següent pas" per veure gràficament com es fa la ${TITOLS[tipus].toLowerCase()}${
          tipus === "suma" || tipus === "resta" ? (mateixDen ? "" : ", la descomposició en ratlla vertical per trobar el m.c.m.") : ""
        } i la reducció de la fracció amb l'M.C.D.`;
    const final = completat ? ` Resultat final reduït: ${exercici.numReduit}/${exercici.denReduit}` : "";
    const esquema = construirEsquema(exercici, pas || estatInicial(exercici));

    zona.innerHTML = `
      <div class="op-targeta">
        ${completat ? confetiHtml() : ""}
        <div class="op-targeta-capcalera">
          <span class="op-targeta-titol">${escapeHtml(enunciat)}</span>
          <span class="op-targeta-pas ${completat ? "es-completat" : ""}">Pas ${pasActual} de ${passos.length}</span>
        </div>
        <div class="op-targeta-cos fr-cos">
          <div class="op-columna-operacio fr-columna">${esquema.calcul}</div>
          <div class="op-columna-operacio fr-columna">${esquema.reduccio}</div>
          <div class="op-columna-explicacio">
            <h3 class="op-explicacio-titol">${escapeHtml(titolDreta)}</h3>
            <p class="op-explicacio-text ${pas ? "" : "op-suau-text"}" role="status" aria-live="polite">${escapeHtml(text)}</p>
            ${completat ? `<p class="op-explicacio-text op-titol-verd">${escapeHtml(final.trim())}</p>` : ""}
          </div>
        </div>
      </div>
    `;
  };

  const ferPas = () => {
    if (pasActual < exercici.passos.length) {
      pasActual += 1;
      renderitzar();
    }
  };

  const ferNou = () => {
    exercici = generarExerciciFraccions(tipus, mateix, exercici.clau);
    pasActual = 0;
    renderitzar();
  };

  btnPas.addEventListener("click", ferPas);
  btnNou.addEventListener("click", ferNou);
  vincularTeclat(zona, ferPas, ferNou);
  renderitzar();
}
