/**
 * Anàlisi sintàctica (arbre sintàctic descendent) — model i vista adaptats a iaDaina-web a partir de
 * analisisSintactic.py, diccionariAnalisisSintactic.py i grafics_analisisSintactic.py.
 */
import {
  escapeHtml,
  nombreAleatori,
  muntarEinesCapcalera,
  vincularTeclat,
  confetiHtml
} from "../operacions_comu.js";

const triar = (llista) => llista[nombreAleatori(0, llista.length - 1)];

export function construirArbreOracio(subjecteSpec, verbText, complementsSpec, nivellNom, exId) {
  const tokens = [];
  const passos = [];

  const idxArtS = tokens.length;
  tokens.push({ text: subjecteSpec.art, cat: "Art.", rol: "subj" });
  const idxSustS = tokens.length;
  tokens.push({ text: subjecteSpec.sust, cat: "Sust.", rol: "subj" });

  let idxAdjS = null;
  if (subjecteSpec.adj) {
    idxAdjS = tokens.length;
    tokens.push({ text: subjecteSpec.adj, cat: "Adj.", rol: "subj" });
  }

  const idxVerb = tokens.length;
  tokens.push({ text: verbText, cat: "Verb", rol: "pred" });

  const blocsComplements = [];
  for (const comp of complementsSpec) {
    const iniciIdx = tokens.length;
    for (const [paraula, cat] of comp.paraules) {
      tokens.push({ text: paraula, cat, rol: "pred" });
    }
    blocsComplements.push({
      funcio: comp.funcio,
      nom_llarg: comp.nom_llarg,
      estructura: comp.estructura,
      inici: iniciIdx,
      fi: tokens.length - 1,
      text_complet: comp.paraules.map(([p]) => p).join(" ")
    });
  }

  const fraseCompleta = tokens.map((t) => t.text).join(" ");

  const resumCats = tokens.map((t) => `${t.text} (${t.cat})`).join(",  ");
  passos.push({
    titol: "1. Identifiquem la categoria de cada paraula",
    mostrar_categories: true,
    connectors: [],
    explicacio:
      "Escrivim a sota de cada paraula la seva categoria gramatical: " +
      "Article (Art.), Substantiu (Sust.), Verb, Adjectiu (Adj.), Preposició (Prep.) o Adverbi (Adv.).",
    detall: resumCats
  });

  const connectorsAcumulats = [];
  const detallsPas2 = [];
  connectorsAcumulats.push({
    tipus: "branca",
    x1_idx: idxArtS,
    x2_idx: idxSustS,
    x_tronc_idx: idxSustS,
    y_nivell: 1,
    y_fi_tronc: 3,
    etiqueta_branca: "Det.",
    etiqueta_branca_idx: idxArtS,
    color_rol: "det"
  });
  detallsPas2.push(`«${subjecteSpec.art}» fa de Determinant (Det.) del nucli «${subjecteSpec.sust}»`);

  if (idxAdjS !== null) {
    connectorsAcumulats.push({
      tipus: "branca",
      x1_idx: idxSustS,
      x2_idx: idxAdjS,
      x_tronc_idx: idxSustS,
      y_nivell: 1.45,
      y_fi_tronc: 3,
      etiqueta_branca: "C.N / S.Adj.",
      etiqueta_branca_idx: idxAdjS,
      color_rol: "cn"
    });
    detallsPas2.push(`«${subjecteSpec.adj}» fa de Complement del Nom (C.N / S.Adj.)`);
  }

  for (const bloc of blocsComplements) {
    const est = bloc.estructura;
    const i0 = bloc.inici;
    if (est === "det_sust") {
      connectorsAcumulats.push({
        tipus: "branca",
        x1_idx: i0,
        x2_idx: i0 + 1,
        x_tronc_idx: i0 + 1,
        y_nivell: 1,
        y_fi_tronc: 2.2,
        etiqueta_branca: "Det.",
        etiqueta_branca_idx: i0,
        color_rol: "det"
      });
      bloc.nucli_idx = i0 + 1;
      detallsPas2.push(`«${tokens[i0].text}» és Det. de «${tokens[i0 + 1].text}»`);
    } else if (est === "det_sust_adj") {
      connectorsAcumulats.push({
        tipus: "branca",
        x1_idx: i0,
        x2_idx: i0 + 1,
        x_tronc_idx: i0 + 1,
        y_nivell: 1,
        y_fi_tronc: 2.2,
        etiqueta_branca: "Det.",
        etiqueta_branca_idx: i0,
        color_rol: "det"
      });
      connectorsAcumulats.push({
        tipus: "branca",
        x1_idx: i0 + 1,
        x2_idx: i0 + 2,
        x_tronc_idx: i0 + 1,
        y_nivell: 1.45,
        y_fi_tronc: 2.2,
        etiqueta_branca: "C.N / S.Adj.",
        etiqueta_branca_idx: i0 + 2,
        color_rol: "cn"
      });
      bloc.nucli_idx = i0 + 1;
      detallsPas2.push(
        `«${tokens[i0].text}» és Det. i «${tokens[i0 + 2].text}» és C.N / S.Adj. de «${tokens[i0 + 1].text}»`
      );
    } else if (est === "prep_det_sust") {
      connectorsAcumulats.push({
        tipus: "branca",
        x1_idx: i0 + 1,
        x2_idx: i0 + 2,
        x_tronc_idx: i0 + 2,
        y_nivell: 1,
        y_fi_tronc: 1.75,
        etiqueta_branca: "Det.",
        etiqueta_branca_idx: i0 + 1,
        color_rol: "det"
      });
      connectorsAcumulats.push({
        tipus: "branca",
        x1_idx: i0,
        x2_idx: i0 + 2,
        x_tronc_idx: i0 + 1,
        y_nivell: 1.75,
        y_fi_tronc: 2.35,
        etiqueta_branca: "Enllaç",
        etiqueta_branca_idx: i0,
        color_rol: "cn"
      });
      bloc.nucli_idx = i0 + 1;
      detallsPas2.push(`«${tokens[i0].text}» (Enllaç) introdueix el sintagma preposicional «${bloc.text_complet}»`);
    } else if (est === "prep_sust") {
      connectorsAcumulats.push({
        tipus: "branca",
        x1_idx: i0,
        x2_idx: i0 + 1,
        x_tronc_idx: i0 + 1,
        y_nivell: 1.25,
        y_fi_tronc: 2.2,
        etiqueta_branca: "Enllaç",
        etiqueta_branca_idx: i0,
        color_rol: "cn"
      });
      bloc.nucli_idx = i0 + 1;
      detallsPas2.push(`«${tokens[i0].text}» (Enllaç) s'uneix al nucli «${tokens[i0 + 1].text}»`);
    } else {
      connectorsAcumulats.push({ tipus: "tronc", x_idx: i0, y_inici: 0, y_fi: 2.2, color_rol: "cn" });
      bloc.nucli_idx = i0;
      detallsPas2.push(`«${tokens[i0].text}» és un adverbi que funciona com a nucli directe`);
    }
  }

  passos.push({
    titol: "2. Agrupem determinants, enllaços i complements del nom",
    mostrar_categories: true,
    connectors: [...connectorsAcumulats],
    explicacio:
      "Unim cada article amb el seu substantiu indicant «Det.», els adjectius amb «C.N / S.Adj.» " +
      "i les preposicions amb «Enllaç» mitjançant línies rectes descendents.",
    detall: detallsPas2.slice(0, 3).join(" · ")
  });

  let yEixVerbActual = 0;
  blocsComplements.forEach((bloc, idxB) => {
    const yConn = 2.2 + idxB * 0.48;
    yEixVerbActual = Math.max(yEixVerbActual, yConn);
    connectorsAcumulats.push({
      tipus: "complement_verb",
      x_verb_idx: idxVerb,
      x_comp_idx: bloc.nucli_idx,
      y_inici_verb: idxB === 0 ? 0 : 2.2 + (idxB - 1) * 0.48,
      y_inici_comp: 2.2,
      y_conn: yConn,
      etiqueta: bloc.funcio,
      color_rol: "comp"
    });

    passos.push({
      titol: `${passos.length + 1}. Identifiquem el ${bloc.funcio} (${bloc.nom_llarg})`,
      mostrar_categories: true,
      connectors: [...connectorsAcumulats],
      explicacio:
        `El grup «${bloc.text_complet}» complementa el verb «${verbText}» i fa la funció ` +
        `de ${bloc.nom_llarg} (${bloc.funcio}). L'unim a l'eix del verb.`,
      detall: `Funció sintàctica: ${bloc.funcio} = «${bloc.text_complet}»`
    });
  });

  const yOracio = Math.max(3.15, 2.2 + blocsComplements.length * 0.48 + 0.35);
  connectorsAcumulats.push({
    tipus: "oracio_final",
    x_subj_idx: idxSustS,
    x_pred_idx: idxVerb,
    y_inici_subj: 3,
    y_inici_pred: blocsComplements.length ? yEixVerbActual : 0,
    y_oracio: yOracio,
    color_rol: "oracio"
  });

  const subjTxt = [subjecteSpec.art, subjecteSpec.sust, ...(subjecteSpec.adj ? [subjecteSpec.adj] : [])].join(" ");
  const predTxt = [verbText, ...blocsComplements.map((b) => b.text_complet)].join(" ");

  passos.push({
    titol: `${passos.length + 1}. Unim Subjecte (Subj.) i Predicat (Pred.) en l'Oració (O)`,
    mostrar_categories: true,
    connectors: [...connectorsAcumulats],
    explicacio:
      "Finalment, prolonguem l'eix principal del substantiu nucli com a Subjecte (Subj.) " +
      "i l'eix del verb com a Predicat (Pred.), i els unim a la base en el node O (Oració).",
    detall: `Subj.: «${subjTxt}»   |   Pred.: «${predTxt}»`
  });

  return {
    id: exId,
    nivell: nivellNom,
    frase: fraseCompleta,
    tokens,
    y_max_arbre: yOracio + 0.65,
    solucio_resum: `Subj.: ${subjTxt}  |  Pred.: ${predTxt}`,
    passos
  };
}

const CD = "Complement Directe";
const LLOC = "Complement Circumstancial de Lloc";
const TEMPS = "Complement Circumstancial de Temps";
const MODE = "Complement Circumstancial de Mode";

const cdAdj = (paraules) => ({ funcio: "C.D", nom_llarg: CD, estructura: "det_sust_adj", paraules });
const cd = (paraules) => ({ funcio: "C.D", nom_llarg: CD, estructura: "det_sust", paraules });
const cc = (funcio, nomLlarg, estructura, paraules) => ({ funcio, nom_llarg: nomLlarg, estructura, paraules });

const SUBJECTES_FACILS = [
  { art: "El", sust: "gat", adj: null },
  { art: "La", sust: "nena", adj: null },
  { art: "El", sust: "nen", adj: null },
  { art: "El", sust: "gos", adj: null },
  { art: "La", sust: "mestra", adj: null },
  { art: "L'", sust: "avi", adj: null },
  { art: "La", sust: "mare", adj: null },
  { art: "El", sust: "pare", adj: null },
  { art: "El", sust: "forner", adj: null },
  { art: "La", sust: "pintora", adj: null }
];

const PREDICATS_FACILS = [
  { verb: "menja", complements: [cdAdj([["un", "Art."], ["peix", "Sust."], ["blau", "Adj."]])] },
  { verb: "llegeix", complements: [cdAdj([["un", "Art."], ["llibre", "Sust."], ["nou", "Adj."]])] },
  { verb: "compra", complements: [cdAdj([["una", "Art."], ["poma", "Sust."], ["vermella", "Adj."]])] },
  { verb: "dibuixa", complements: [cdAdj([["una", "Art."], ["casa", "Sust."], ["gran", "Adj."]])] },
  { verb: "mira", complements: [cd([["la", "Art."], ["lluna", "Sust."]])] },
  { verb: "porta", complements: [cdAdj([["una", "Art."], ["motxilla", "Sust."], ["verda", "Adj."]])] },
  { verb: "escriu", complements: [cdAdj([["una", "Art."], ["carta", "Sust."], ["llarga", "Adj."]])] },
  { verb: "obre", complements: [cdAdj([["la", "Art."], ["finestra", "Sust."], ["petita", "Adj."]])] }
];

export function generarFraseFacil(ultimaId = null) {
  if (ultimaId === null) {
    return construirArbreOracio(
      SUBJECTES_FACILS[0],
      PREDICATS_FACILS[0].verb,
      PREDICATS_FACILS[0].complements,
      "facil",
      "FACIL:El gat menja un peix blau"
    );
  }
  for (let i = 0; i < 200; i++) {
    const subj = triar(SUBJECTES_FACILS);
    const pred = triar(PREDICATS_FACILS);
    const fraseProv =
      `${subj.art} ${subj.sust} ${pred.verb} ` +
      pred.complements.flatMap((c) => c.paraules.map(([p]) => p)).join(" ");
    const exId = `FACIL:${fraseProv}`;
    if (exId === ultimaId) continue;
    return construirArbreOracio(subj, pred.verb, pred.complements, "facil", exId);
  }
  return generarFraseFacil(null);
}

const SUBJECTES_DIFICILS = [
  { art: "El", sust: "gat", adj: "negre" },
  { art: "La", sust: "nena", adj: "petita" },
  { art: "El", sust: "nen", adj: "ros" },
  { art: "La", sust: "mestra", adj: "nova" },
  { art: "El", sust: "gos", adj: "blanc" },
  { art: "El", sust: "cuiner", adj: "expert" },
  { art: "La", sust: "noia", adj: "alegre" },
  { art: "El", sust: "germà", adj: "gran" }
];

const PLANTILLES_DIFICILS = [
  {
    verb: "menja",
    complements: [
      cdAdj([["un", "Art."], ["peix", "Sust."], ["blau", "Adj."]]),
      cc("C.C.Lloc", LLOC, "prep_det_sust", [["a", "Prep."], ["la", "Art."], ["cuina", "Sust."]])
    ]
  },
  {
    verb: "llegeix",
    complements: [cd([["un", "Art."], ["conte", "Sust."]]), cc("C.C.Temps", TEMPS, "adv", [["ahir", "Adv."]])]
  },
  {
    verb: "juga",
    complements: [
      cc("C.C.Lloc", LLOC, "prep_det_sust", [["al", "Prep."], ["parc", "Sust."]]),
      cc("C.C.Temps", TEMPS, "adv", [["avui", "Adv."]])
    ]
  },
  {
    verb: "escriu",
    complements: [cd([["la", "Art."], ["redacció", "Sust."]]), cc("C.C.Mode", MODE, "adv", [["ràpidament", "Adv."]])]
  },
  {
    verb: "passeja",
    complements: [
      cc("C.C.Companyia", "Complement Circumstancial de Companyia", "prep_det_sust", [
        ["amb", "Prep."],
        ["els", "Art."],
        ["amics", "Sust."]
      ]),
      cc("C.C.Lloc", LLOC, "prep_det_sust", [["per", "Prep."], ["la", "Art."], ["platja", "Sust."]])
    ]
  },
  {
    verb: "talla",
    complements: [
      cd([["el", "Art."], ["pa", "Sust."]]),
      cc("C.C.Instrument", "Complement Circumstancial d'Instrument", "prep_det_sust", [
        ["amb", "Prep."],
        ["un", "Art."],
        ["ganivet", "Sust."]
      ])
    ]
  },
  {
    verb: "estudia",
    complements: [
      cd([["la", "Art."], ["lliçó", "Sust."]]),
      cc("C.C.Quantitat", "Complement Circumstancial de Quantitat", "adv", [["molt", "Adv."]])
    ]
  },
  {
    verb: "pinta",
    complements: [
      cd([["un", "Art."], ["quadre", "Sust."]]),
      cc("C.C.Mode", MODE, "adv", [["bé", "Adv."]]),
      cc("C.C.Temps", TEMPS, "adv", [["demà", "Adv."]])
    ]
  }
];

export function generarFraseDificil(ultimaId = null) {
  for (let i = 0; i < 200; i++) {
    const subj = triar(SUBJECTES_DIFICILS);
    const pred = triar(PLANTILLES_DIFICILS);
    const ajustats = pred.complements.map((c) =>
      c.paraules.length === 2 && c.paraules[0][1] === "Prep." ? { ...c, estructura: "prep_sust" } : c
    );
    const fraseProv =
      `${subj.art} ${subj.sust} ${subj.adj} ${pred.verb} ` +
      ajustats.flatMap((c) => c.paraules.map(([p]) => p)).join(" ");
    const exId = `DIFICIL:${fraseProv}`;
    if (exId === ultimaId) continue;
    return construirArbreOracio(subj, pred.verb, ajustats, "dificil", exId);
  }
  return generarFraseDificil(null);
}

const COLORS = {
  det: ["#247bb3", "#e8f4fd"],
  cn: ["#8e44ad", "#f5ecfa"],
  comp: ["#e67e22", "#fef3e2"],
  altres: ["#43a047", "#e8f5e9"]
};
const BLAU = "#247bb3";
const VERMELL = "#e54335";
const VERD = "#43a047";
const AMPLE_VB = 1000;
const ESCALA_Y = 66;

function badge(text, cx, cy, fs, colorTxt, colorFons, ample) {
  const w = text.length * fs * 0.62 + 14;
  const h = fs + 8;
  const x = Math.max(4, Math.min(ample - 4 - w, cx - w / 2));
  const y = Math.max(4, cy - h / 2);
  return (
    `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="5" fill="${colorFons}"/>` +
    `<text x="${(x + w / 2).toFixed(1)}" y="${(y + h / 2).toFixed(1)}" class="as-etiq" font-size="${fs}" fill="${colorTxt}" text-anchor="middle" dominant-baseline="central">${escapeHtml(text)}</text>`
  );
}

function linia(x1, y1, x2, y2, color, gruix) {
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${gruix}" stroke-linecap="round"/>`;
}

export function dibuixarArbre(exercici, pasActual) {
  const tokens = exercici.tokens;
  const n = tokens.length;
  const pasInfo = pasActual > 0 ? exercici.passos[pasActual - 1] : null;
  const mostrarCats = pasInfo ? pasInfo.mostrar_categories : false;
  const connectors = pasInfo ? pasInfo.connectors : [];

  const fsParaula = n <= 6 ? 30 : n <= 8 ? 26 : 22;
  const fsCat = n <= 7 ? 20 : 17;
  const fsEtiq = 16;

  const pesos = tokens.map((t) => Math.max(t.text.length * fsParaula * 0.58, t.cat.length * fsCat * 0.6) + 16);
  const suma = Math.max(1, pesos.reduce((a, b) => a + b, 0));
  const marge = 24;
  const util = AMPLE_VB - 2 * marge;
  const centres = [];
  let cursor = marge;
  for (const p of pesos) {
    const w = (p / suma) * util;
    centres.push(cursor + w / 2);
    cursor += w;
  }

  const yParaules = 20 + fsParaula;
  const yCats = yParaules + fsCat + 8;
  const yBase = yCats + 14;
  const yPx = (nivell) => yBase + nivell * ESCALA_Y;
  const alt = Math.ceil(yPx(exercici.y_max_arbre) + 20);

  let svg = "";
  tokens.forEach((tok, i) => {
    svg += `<text x="${centres[i].toFixed(1)}" y="${yParaules}" class="as-paraula" font-size="${fsParaula}" text-anchor="middle">${escapeHtml(tok.text)}</text>`;
    if (mostrarCats) {
      svg += `<text x="${centres[i].toFixed(1)}" y="${yCats}" class="as-cat" font-size="${fsCat}" fill="${tok.cat === "Verb" ? VERMELL : BLAU}" text-anchor="middle">${escapeHtml(tok.cat)}</text>`;
    }
  });

  for (const c of connectors) {
    const [colLinia, colFons] = COLORS[c.color_rol] || COLORS.altres;
    if (c.tipus === "branca") {
      const x1 = centres[c.x1_idx];
      const x2 = centres[c.x2_idx];
      const xt = centres[c.x_tronc_idx];
      const yn = yPx(c.y_nivell);
      svg += linia(x1, yBase, x1, yn, colLinia, 2.5);
      svg += linia(x2, yBase, x2, yn, colLinia, 2.5);
      svg += linia(Math.min(x1, x2), yn, Math.max(x1, x2), yn, colLinia, 2.5);
      svg += linia(xt, yn, xt, yPx(c.y_fi_tronc), colLinia, 2.5);
      if (c.etiqueta_branca) {
        svg += badge(c.etiqueta_branca, centres[c.etiqueta_branca_idx], yn + 15, fsEtiq, colLinia, colFons, AMPLE_VB);
      }
    } else if (c.tipus === "tronc") {
      const xt = centres[c.x_idx];
      svg += linia(xt, yPx(c.y_inici), xt, yPx(c.y_fi), colLinia, 2.5);
    } else if (c.tipus === "complement_verb") {
      const xv = centres[c.x_verb_idx];
      const xc = centres[c.x_comp_idx];
      const yc = yPx(c.y_conn);
      svg += linia(xv, yPx(c.y_inici_verb), xv, yc, VERMELL, 3.5);
      svg += linia(xc, yPx(c.y_inici_comp), xc, yc, colLinia, 2.5);
      svg += linia(Math.min(xv, xc), yc, Math.max(xv, xc), yc, colLinia, 2.5);
      svg += badge(c.etiqueta, xc, yc + 15, fsEtiq, colLinia, colFons, AMPLE_VB);
    } else if (c.tipus === "oracio_final") {
      const xs = centres[c.x_subj_idx];
      const xp = centres[c.x_pred_idx];
      const yo = yPx(c.y_oracio);
      svg += linia(xs, yPx(c.y_inici_subj), xs, yo, BLAU, 3.5);
      svg += linia(xp, yPx(c.y_inici_pred), xp, yo, VERMELL, 3.5);
      svg += badge("Subj.", xs - 30, yo - 20, fsEtiq, BLAU, "#e8f4fd", AMPLE_VB);
      svg += badge("Pred.", xp + 32, yo - 20, fsEtiq, VERMELL, "#fdedec", AMPLE_VB);
      svg += linia(xs, yo, xp, yo, VERD, 3.5);
      const xm = (xs + xp) / 2;
      svg += linia(xm, yo, xm, yo + 16, VERD, 3.5);
      svg += badge("O", xm, yo + 30, 20, VERD, "#e8f5e9", AMPLE_VB);
    }
  }

  return `<svg class="as-arbre" viewBox="0 0 ${AMPLE_VB} ${alt}" preserveAspectRatio="xMidYMin meet" role="img" aria-label="Arbre sintàctic">${svg}</svg>`;
}

export function muntarAnalisiSintactica(context, contenidor) {
  const nivell = context && context.opcio && context.opcio.id === "dificil" ? "dificil" : "facil";
  const crear = (ultimaId) => (nivell === "facil" ? generarFraseFacil(ultimaId) : generarFraseDificil(ultimaId));
  let exercici = crear(null);
  let pasActual = 0;

  const { btnPas, btnNou } = muntarEinesCapcalera();

  contenidor.innerHTML = `
    <section class="panell-sumes-portades" aria-label="Activitat d'Anàlisi sintàctica">
      <div id="as-contingut-dinamic" class="sumes-contingut-dinamic"></div>
    </section>
  `;
  const zona = contenidor.querySelector("#as-contingut-dinamic");

  const renderitzar = () => {
    const total = exercici.passos.length;
    const completat = pasActual >= total;
    const pas = pasActual > 0 ? exercici.passos[pasActual - 1] : null;

    btnPas.disabled = completat;
    btnPas.textContent = completat ? "Completat" : "Següent pas";

    const explicacio = pas
      ? pas.explicacio
      : "Llegeix atentament l'oració de l'esquerra. Prem «Pas següent» (o la barra espaiadora) " +
        "per anar construint l'arbre sintàctic pas a pas: primer les categories, després els " +
        "determinants i complements, i finalment el Subjecte, el Predicat i l'Oració (O).";

    zona.innerHTML = `
      <div class="op-targeta">
        ${completat ? confetiHtml() : ""}
        <div class="op-targeta-capcalera">
          <span class="op-targeta-titol">Anàlisi sintàctica: ${escapeHtml(exercici.frase)}</span>
          <span class="op-targeta-pas ${completat ? "es-completat" : ""}">Pas ${pasActual} de ${total}</span>
        </div>
        <div class="op-targeta-cos as-cos">
          <div class="op-columna-operacio as-pissarra">${dibuixarArbre(exercici, pasActual)}</div>
          <div class="op-columna-explicacio">
            <h3 class="op-explicacio-titol">Explicació del pas:</h3>
            <div class="as-titol-pas">${escapeHtml(pas ? pas.titol : "Comencem!")}</div>
            <p class="op-explicacio-text ${pas ? "" : "op-suau-text"}" role="status" aria-live="polite">${escapeHtml(explicacio)}</p>
            ${pas ? `<div class="as-nota">${escapeHtml(pas.detall)}</div>` : ""}
            ${completat ? `<div class="as-final">Completat!  ${escapeHtml(exercici.solucio_resum)}</div>` : ""}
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
    exercici = crear(exercici.id);
    pasActual = 0;
    renderitzar();
  };

  btnPas.addEventListener("click", ferPas);
  btnNou.addEventListener("click", ferNou);
  vincularTeclat(zona, ferPas, ferNou);
  renderitzar();
}
