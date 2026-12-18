/**
 * Operacions amb polinomis (sumes, restes, multiplicacions i divisions) — model lògic i vista interactiva
 * adaptats a partir de polinomis.py, diccionariPolinomis.py i grafics_polinomis.py.
 */
import {
  escapeHtml,
  nombreAleatori,
  muntarEinesCapcalera,
  vincularTeclat,
  confetiHtml
} from "../operacions_comu.js";

const SUPERINDEX = { 2: "²", 3: "³", 4: "⁴", 5: "⁵" };
const SUP_A_DIGIT = { "²": "2", "³": "3", "⁴": "4", "⁵": "5" };

const triar = (llista) => llista[nombreAleatori(0, llista.length - 1)];
const noZero = (min, max) => triar(Array.from({ length: max - min + 1 }, (_, i) => min + i).filter((n) => n !== 0));

function supGrau(grau) {
  return SUPERINDEX[grau] || `^${grau}`;
}

export function termeStr(coef, grau, esPrimer = false) {
  if (coef === 0) return "";
  const signe = coef < 0 ? "-" : esPrimer ? "" : "+";
  const absC = Math.abs(coef);
  let cos;
  if (grau === 0) cos = String(absC);
  else if (grau === 1) cos = absC === 1 ? "x" : `${absC}x`;
  else cos = absC === 1 ? `x${supGrau(grau)}` : `${absC}x${supGrau(grau)}`;
  if (esPrimer) return coef < 0 ? `-${cos}` : cos;
  return ` ${signe} ${cos}`;
}

export function polinomiStr(coefs) {
  const graMax = coefs.length - 1;
  const parts = [];
  coefs.forEach((c, idx) => {
    if (c === 0) return;
    parts.push(termeStr(c, graMax - idx, parts.length === 0));
  });
  return parts.length ? parts.join("") : "0";
}

function etiquetaGrau(grau) {
  if (grau === 0) return "terme independent";
  if (grau === 1) return "terme en x";
  return `terme en x${supGrau(grau)}`;
}

function celMonomi(coef, grau, forcarSigne = false, mostrarZero = false) {
  if (coef === 0) return mostrarZero ? "0" : "";
  const absC = Math.abs(coef);
  let base;
  if (grau === 0) base = String(absC);
  else if (grau === 1) base = absC === 1 ? "x" : `${absC}x`;
  else base = absC === 1 ? `x${supGrau(grau)}` : `${absC}x${supGrau(grau)}`;
  if (coef < 0) return forcarSigne ? `- ${base}` : `-${base}`;
  return forcarSigne ? `+ ${base}` : base;
}

function capcaleresGrau(grauMax) {
  const caps = [];
  for (let g = grauMax; g >= 0; g--) {
    caps.push(g === 0 ? "Indep." : g === 1 ? "x" : `x${supGrau(g)}`);
  }
  return caps;
}

function coefsAleatoris(grau, min, max, tots) {
  const primer = noZero(min, max);
  const resta = Array.from({ length: grau }, () => (tots ? noZero(min, max) : nombreAleatori(min, max)));
  return [primer, ...resta];
}

export function generarSuma(ultimId = null) {
  for (let i = 0; i < 200; i++) {
    const grau = triar([2, 3]);
    const p = coefsAleatoris(grau, -6, 6, false);
    const q = coefsAleatoris(grau, -6, 6, false);
    const pStr = polinomiStr(p);
    const qStr = polinomiStr(q);
    const id = `SUMA:${pStr}|${qStr}`;
    if (id === ultimId) continue;

    const res = p.map((c, k) => c + q[k]);
    const cels = (coefs) => coefs.map((c, k) => celMonomi(c, grau - k, k > 0, true));
    const filaR = cels(res);

    const passos = [
      {
        titol: "1. Ordenem i col·loquem un polinomi sota l'altre",
        files_visibles: 2,
        cols_resultat: 0,
        explicacio:
          "Escrivim P(x) a dalt i Q(x) just a sota, alineant cada monomi a la seva columna " +
          "segons el grau (x³, x², x i terme independent). Si falta algun grau posem 0.",
        detall: `P(x) = ${pStr}   |   Q(x) = ${qStr}`
      }
    ];
    for (let idx = 0; idx <= grau; idx++) {
      const gActual = grau - idx;
      passos.push({
        titol: `${idx + 2}. Sumem la columna del ${etiquetaGrau(gActual)}`,
        files_visibles: 3,
        cols_resultat: idx + 1,
        col_destacada: idx,
        explicacio: `Sumem els coeficients del ${etiquetaGrau(gActual)}: (${p[idx]}) + (${q[idx]}) = ${res[idx]}.`,
        detall: `Resultat a aquesta columna: ${filaR[idx]}`
      });
    }

    return {
      id,
      tipus: "suma",
      titol_mode: "Suma de Polinomis:  P(x) + Q(x)",
      enunciat: `(${pStr})  +  (${qStr})`,
      solucio_text: `P(x) + Q(x) = ${polinomiStr(res)}`,
      res,
      graella: {
        capcaleres: capcaleresGrau(grau),
        operador: "+",
        files: [
          { etiqueta: "P(x)", cel_les: cels(p) },
          { etiqueta: "Q(x)", cel_les: cels(q) },
          { etiqueta: "Suma", cel_les: filaR, es_resultat: true }
        ]
      },
      passos
    };
  }
  return generarSuma(null);
}

export function generarResta(ultimId = null) {
  for (let i = 0; i < 200; i++) {
    const grau = triar([2, 3]);
    const p = coefsAleatoris(grau, -6, 6, false);
    const q = coefsAleatoris(grau, -6, 6, false);
    const pStr = polinomiStr(p);
    const qStr = polinomiStr(q);
    const id = `RESTA:${pStr}|${qStr}`;
    if (id === ultimId) continue;

    const qOposat = q.map((c) => -c);
    const res = p.map((c, k) => c + qOposat[k]);
    const caps = capcaleresGrau(grau);
    const cels = (coefs) => coefs.map((c, k) => celMonomi(c, grau - k, k > 0, true));
    const filaP = cels(p);
    const filaR = cels(res);

    const passos = [
      {
        titol: "1. Col·loquem els polinomis alineats per grau",
        usar_oposat: false,
        files_visibles: 2,
        cols_resultat: 0,
        explicacio: "Col·loquem P(x) a dalt i Q(x) a sota ordenats per columnes segons el seu grau.",
        detall: `Volem calcular P(x) - Q(x) = (${pStr}) - (${qStr})`
      },
      {
        titol: "2. Canviem el signe a tot el segon polinomi (-Q(x))",
        usar_oposat: true,
        files_visibles: 2,
        cols_resultat: 0,
        explicacio:
          "Restar Q(x) és el mateix que sumar el seu oposat -Q(x): canviem '+' per '-' i '-' per '+' " +
          "a cada terme del polinomi de sota.",
        detall: `-Q(x) = ${polinomiStr(qOposat)}`
      }
    ];
    for (let idx = 0; idx <= grau; idx++) {
      const gActual = grau - idx;
      passos.push({
        titol: `${idx + 3}. Operem la columna del ${etiquetaGrau(gActual)}`,
        usar_oposat: true,
        files_visibles: 3,
        cols_resultat: idx + 1,
        col_destacada: idx,
        explicacio: `Ara sumem els coeficients del ${etiquetaGrau(gActual)}: (${p[idx]}) + (${qOposat[idx]}) = ${res[idx]}.`,
        detall: `Terme resultant: ${filaR[idx]}`
      });
    }

    return {
      id,
      tipus: "resta",
      titol_mode: "Resta de Polinomis:  P(x) - Q(x)",
      enunciat: `(${pStr})  -  (${qStr})`,
      solucio_text: `P(x) - Q(x) = ${polinomiStr(res)}`,
      res,
      graella_inicial: {
        capcaleres: caps,
        operador: "-",
        files: [
          { etiqueta: "P(x)", cel_les: filaP },
          { etiqueta: "Q(x)", cel_les: cels(q) },
          { etiqueta: "Resta", cel_les: filaR, es_resultat: true }
        ]
      },
      graella_oposat: {
        capcaleres: caps,
        operador: "+",
        files: [
          { etiqueta: "P(x)", cel_les: filaP },
          { etiqueta: "-Q(x)", cel_les: cels(qOposat) },
          { etiqueta: "Resta", cel_les: filaR, es_resultat: true }
        ]
      },
      passos
    };
  }
  return generarResta(null);
}

export function generarMultiplicacio(ultimId = null) {
  for (let i = 0; i < 200; i++) {
    const gP = 2;
    const gQ = triar([1, 2]);
    const p = coefsAleatoris(gP, -4, 4, true);
    const q = coefsAleatoris(gQ, -4, 4, true);
    const pStr = polinomiStr(p);
    const qStr = polinomiStr(q);
    const id = `MULT:${pStr}|${qStr}`;
    if (id === ultimId) continue;

    const gTotal = gP + gQ;
    const caps = capcaleresGrau(gTotal);

    const alinear = (coefs, gPetit) => {
      const pad = gTotal - gPetit;
      const complets = [...Array(pad).fill(0), ...coefs];
      return complets.map((c, k) => celMonomi(c, gTotal - k, c > 0 && k > pad, false));
    };

    const filesParcials = [];
    const acumulat = Array(gTotal + 1).fill(0);
    const passos = [
      {
        titol: "1. Col·loquem P(x) a dalt i Q(x) a sota",
        files_visibles: 2,
        explicacio:
          "Escrivim el polinomi P(x) a dalt i Q(x) a sota, reservant columnes a l'esquerra " +
          `fins al grau ${gTotal} (que és la suma dels graus ${gP} + ${gQ}).`,
        detall: "Multiplicarem cada terme de Q(x) (de dreta a esquerra) per tot P(x)."
      }
    ];

    for (let gTermeQ = 0; gTermeQ <= gQ; gTermeQ++) {
      const coefQ = q[gQ - gTermeQ];
      const parcial = Array(gTotal + 1).fill(0);
      p.forEach((coefP, idxP) => {
        const gRes = gP - idxP + gTermeQ;
        parcial[gTotal - gRes] = coefP * coefQ;
      });
      parcial.forEach((v, k) => {
        acumulat[k] += v;
      });
      const celesParc = parcial.map((v, k) => celMonomi(v, gTotal - k, true, false));
      const termeQ = termeStr(coefQ, gTermeQ, true);
      filesParcials.push({ etiqueta: `× (${termeQ})`, cel_les: celesParc });
      passos.push({
        titol: `${gTermeQ + 2}. Multipliquem P(x) per ${termeQ}`,
        files_visibles: 2 + filesParcials.length,
        explicacio:
          `Multipliquem cada terme de P(x) per ${termeQ} (recorda: es multipliquen els coeficients ` +
          "i se sumen els exponents de la 'x') i col·loquem cada resultat a la seva columna.",
        detall: `Fila parcial: ${polinomiStr(parcial)}`
      });
    }

    const filaTotal = acumulat.map((v, k) => celMonomi(v, gTotal - k, k > 0, true));
    passos.push({
      titol: `${passos.length + 1}. Sumem les columnes per obtenir el producte`,
      files_visibles: 2 + filesParcials.length + 1,
      explicacio: "Sumem verticalment tots els termes semblants de cada columna per obtenir el polinomi final.",
      detall: `Resultat final: P(x) · Q(x) = ${polinomiStr(acumulat)}`
    });

    return {
      id,
      tipus: "multiplicacio",
      titol_mode: "Multiplicació de Polinomis:  P(x) · Q(x)",
      enunciat: `(${pStr})  ·  (${qStr})`,
      solucio_text: `P(x) · Q(x) = ${polinomiStr(acumulat)}`,
      res: acumulat,
      p,
      q,
      graella: {
        capcaleres: caps,
        operador: "×",
        files: [
          { etiqueta: "P(x)", cel_les: alinear(p, gP) },
          { etiqueta: "Q(x)", cel_les: alinear(q, gQ), linia_sota: true },
          ...filesParcials,
          { etiqueta: "Total", cel_les: filaTotal, es_resultat: true }
        ]
      },
      passos
    };
  }
  return generarMultiplicacio(null);
}

export function generarDivisio(ultimId = null) {
  return triar(["ruffini", "caixa"]) === "ruffini" ? generarRuffini(ultimId) : generarCaixa(ultimId);
}

export function generarRuffini(ultimId = null) {
  for (let i = 0; i < 200; i++) {
    const arrel = noZero(-4, 4);
    const c3 = noZero(-3, 3);
    const c2 = nombreAleatori(-5, 5);
    const c1 = nombreAleatori(-6, 6);
    const c0 = nombreAleatori(-8, 8);
    const p = [c3, c2, c1, c0];
    const divisor = [1, -arrel];
    const pStr = polinomiStr(p);
    const divStr = polinomiStr(divisor);
    const id = `RUFFINI:${pStr}|${divStr}`;
    if (id === ultimId) continue;

    const filaSup = [c3, c2, c1, c0];
    const filaMig = [null, null, null, null];
    const filaInf = [c3, null, null, null];
    for (let k = 1; k < 4; k++) {
      const prod = filaInf[k - 1] * arrel;
      filaMig[k] = prod;
      filaInf[k] = filaSup[k] + prod;
    }
    const quocient = filaInf.slice(0, 3);
    const residu = filaInf[3];
    const qStr = polinomiStr(quocient);

    const passos = [
      {
        titol: "1. Preparem la taula de Ruffini",
        cols_fetes: 0,
        explicacio:
          `Com que el divisor és (${divStr}), podem aplicar la regla de Ruffini! ` +
          `Posem l'arrel r = ${arrel} (el nombre canviat de signe) a l'esquerra, ` +
          "i els coeficients complets de P(x) a la fila superior.",
        detall: `Coeficients de P(x): ${c3},  ${c2},  ${c1},  ${c0}   |   Arrel a l'esquerra: r = ${arrel}`
      },
      {
        titol: "2. Baixem el primer coeficient",
        cols_fetes: 1,
        explicacio: `Baixem directament el primer coeficient (${c3}) a sota de la línia horitzontal.`,
        detall: `Primer coeficient del quocient: ${c3}`
      }
    ];
    const nomsCol = ["x²", "x", "terme independent (residu)"];
    for (let col = 1; col < 4; col++) {
      const prev = filaInf[col - 1];
      const prod = filaMig[col];
      const sup = filaSup[col];
      const suma = filaInf[col];
      passos.push({
        titol: `${col + 2}. Multipliquem per ${arrel} i sumem (columna ${col + 1})`,
        cols_fetes: col + 1,
        explicacio:
          `Multipliquem ${prev} · (${arrel}) = ${prod} i ho posem sota ${sup}. ` +
          `Després sumem verticalment: ${sup} + (${prod}) = ${suma}.`,
        detall:
          col === 3
            ? `Aquest últim nombre (${residu}) és el RESIDU de la divisió!`
            : `Obtenim el coeficient de ${nomsCol[col - 1]}: ${suma}`
      });
    }

    return {
      id,
      tipus: "divisio",
      subtipus: "ruffini",
      titol_mode: "Divisió de Polinomis:  Regla de Ruffini",
      enunciat: `(${pStr})  :  (${divStr})`,
      solucio_text: `Quocient: ${qStr}   |   Residu: ${residu}`,
      p,
      arrel,
      quocient,
      residu,
      ruffini: {
        arrel,
        capcaleres: ["x³", "x²", "x", "Indep."],
        fila_sup: filaSup,
        fila_mig: filaMig,
        fila_inf: filaInf
      },
      passos
    };
  }
  return generarRuffini(null);
}

export function generarCaixa(ultimId = null) {
  for (let i = 0; i < 200; i++) {
    const d1 = noZero(-4, 4);
    const d0 = noZero(-4, 4);
    const divisor = [1, d1, d0];
    const q1 = noZero(-3, 3);
    const q0 = noZero(-4, 4);
    const quocient = [q1, q0];
    const r1 = nombreAleatori(-5, 5);
    const r0 = nombreAleatori(-6, 6);
    const residu = [r1, r0];

    const p3 = q1;
    const p2 = q0 + d1 * q1;
    const p1 = d1 * q0 + d0 * q1 + r1;
    const p0 = d0 * q0 + r0;
    const dividend = [p3, p2, p1, p0];

    const pStr = polinomiStr(dividend);
    const dStr = polinomiStr(divisor);
    const qStr = polinomiStr(quocient);
    const rStr = polinomiStr(residu);
    const id = `CAIXA:${pStr}|${dStr}`;
    if (id === ultimId) continue;

    const sub1 = [-q1, -q1 * d1, -q1 * d0];
    const resta1 = [p2 + sub1[1], p1 + sub1[2], p0];
    const sub2 = [-q0, -q0 * d1, -q0 * d0];

    const blocsPas1 = [
      `${termeStr(sub1[0], 3, true)}${termeStr(sub1[1], 2, false)}${termeStr(sub1[2], 1, false)}`,
      `   ${polinomiStr(resta1)}`
    ];
    const blocsPas2 = [
      `   ${termeStr(sub2[0], 2, true)}${termeStr(sub2[1], 1, false)}${termeStr(sub2[2], 0, false)}`,
      `      Residu: ${rStr}`
    ];

    const q1Txt = termeStr(q1, 1, true);
    const q0Txt = termeStr(q0, 0, false).trim();

    const prodQ0 = [0, q0, d1 * q0, d0 * q0];
    const prodQ1x = [q1, d1 * q1, d0 * q1, 0];
    const prodTotal = prodQ0.map((v, k) => v + prodQ1x[k]);
    const filaResidu = [0, 0, r1, r0];
    const sumaFinal = prodTotal.map((v, k) => v + filaResidu[k]);

    const filaCels = (valors, forcar, zero) => valors.map((v, k) => celMonomi(v, 3 - k, forcar(k), zero));

    const provaGraella = {
      capcaleres: capcaleresGrau(3),
      files: [
        {
          etiqueta: "d(x)",
          cel_les: ["", celMonomi(1, 2, false), celMonomi(d1, 1, true), celMonomi(d0, 0, true)]
        },
        {
          etiqueta: "× Q(x)",
          linia_sota: true,
          cel_les: ["", "", celMonomi(q1, 1, false), celMonomi(q0, 0, true)]
        },
        { etiqueta: `× (${q0Txt})`, cel_les: filaCels(prodQ0, () => true, false) },
        { etiqueta: `× (${q1Txt})`, cel_les: filaCels(prodQ1x, () => true, false) },
        { etiqueta: "Producte", linia_sobre: true, cel_les: filaCels(prodTotal, (k) => k > 0, true) },
        { etiqueta: "+ R(x)", cel_les: filaCels(filaResidu, () => true, false) },
        {
          etiqueta: "D(x)",
          linia_sobre: true,
          es_resultat: true,
          cel_les: filaCels(sumaFinal, (k) => k > 0, true)
        }
      ]
    };

    const passos = [
      {
        titol: "1. Col·loquem el dividend a l'esquerra i el divisor a la caixa",
        nivell_caixa: 0,
        explicacio:
          "Ordenem el dividend D(x) i el divisor d(x) de major a menor grau. " +
          "Dividirem sempre el primer terme del dividend entre el primer terme del divisor.",
        detall: `Dividend: ${pStr}   |   Divisor: ${dStr}`
      },
      {
        titol: `2. Dividim ${termeStr(p3, 3, true)} entre x² → ${q1Txt}`,
        nivell_caixa: 1,
        explicacio:
          `El primer terme del quocient és ${q1Txt}. Multipliquem (${q1Txt}) · (${dStr}), ` +
          "canviem els signes per restar i baixem el terme següent.",
        detall: `Quocient parcial: ${q1Txt}   |   Resta parcial: ${polinomiStr(resta1)}`
      },
      {
        titol: `3. Dividim ${termeStr(resta1[0], 2, true)} entre x² → ${q0Txt}`,
        nivell_caixa: 2,
        explicacio:
          `El segon terme del quocient és ${q0Txt}. Multipliquem (${q0Txt}) · (${dStr}), ` +
          "canviem els signes i sumem per obtenir el residu final.",
        detall: `Com que el grau del residu (${rStr}) és menor que el del divisor (grau 2), la divisió acaba.`
      },
      {
        titol: "4. Prova (pas 1): Multipliquem el divisor pel terme independent del quocient",
        nivell_caixa: 3,
        files_prova: 3,
        explicacio:
          `Comencem la prova col·locant d(x) = (${dStr}) a dalt i Q(x) = (${qStr}) a sota. ` +
          `Multipliquem tot el divisor per ${q0Txt}.`,
        detall: `1r producte parcial: (${dStr}) · (${q0Txt}) = ${polinomiStr(prodQ0)}`
      },
      {
        titol: "5. Prova (pas 2): Multipliquem pel terme en x i sumem el producte",
        nivell_caixa: 3,
        files_prova: 5,
        explicacio:
          `Ara multipliquem el divisor (${dStr}) per ${q1Txt} i sumem les columnes ` +
          "per obtenir el resultat complet de multiplicar d(x) · Q(x).",
        detall: `Producte d(x) · Q(x) = ${polinomiStr(prodTotal)}`
      },
      {
        titol: "6. Prova (pas 3): Sumem el residu R(x) al producte",
        nivell_caixa: 3,
        files_prova: 7,
        explicacio:
          `Finalment, col·loquem el residu R(x) = (${rStr}) a sota del producte i sumem per columnes. ` +
          "Comprovem que obtenim exactament el dividend inicial D(x)!",
        detall: `Comprovat!  ${polinomiStr(prodTotal)} + (${rStr}) = ${pStr} = D(x)`
      }
    ];

    return {
      id,
      tipus: "divisio",
      subtipus: "caixa",
      titol_mode: "Divisió de Polinomis:  Mètode Tradicional (Caixa)",
      enunciat: `(${pStr})  :  (${dStr})`,
      solucio_text: `Quocient: ${qStr}   |   Residu: ${rStr}`,
      dividend,
      divisor,
      quocient,
      residu,
      caixa_div: {
        dividend: pStr,
        divisor: dStr,
        quocient_pas1: q1Txt,
        quocient_complet: qStr,
        linies_pas1: blocsPas1,
        linies_pas2: blocsPas2,
        prova_graella: provaGraella
      },
      passos
    };
  }
  return generarCaixa(null);
}

const MODES = {
  sumes: generarSuma,
  restes: generarResta,
  multiplicacions: generarMultiplicacio,
  divisions: generarDivisio
};

function html(text) {
  return escapeHtml(text)
    .replace(/x([²³⁴⁵])/g, (_, s) => `x<sup>${SUP_A_DIGIT[s]}</sup>`)
    .replace(/x\^(\d+)/g, "x<sup>$1</sup>");
}

function vistaGraella(exercici, pasActual) {
  const passos = exercici.passos;
  const pasInfo = passos[pasActual > 0 ? pasActual - 1 : 0];
  let graella = exercici.graella;
  if (exercici.tipus === "resta") {
    const oposat = pasActual > 0 && pasInfo.usar_oposat;
    graella = oposat ? exercici.graella_oposat : exercici.graella_inicial;
  }
  const { capcaleres, files, operador } = graella;
  const nCols = capcaleres.length;
  let filesVisibles = 2;
  let colsResultat = 0;
  let colDest = null;
  if (pasActual > 0) {
    filesVisibles = pasInfo.files_visibles ?? files.length;
    colsResultat = pasInfo.cols_resultat ?? nCols;
    colDest = pasInfo.col_destacada ?? null;
  }

  const cap = capcaleres
    .map((c, i) => `<th class="pol-cap ${colDest === i ? "pol-destacada" : ""}">${html(c)}</th>`)
    .join("");

  const cos = files
    .slice(0, filesVisibles)
    .map((fila, fIdx) => {
      const res = Boolean(fila.es_resultat);
      const etiq = fIdx === 1 ? `${operador}  ${fila.etiqueta}` : fila.etiqueta;
      const cels = fila.cel_les
        .map((t, c) => {
          if (res && c >= colsResultat) return `<td class="pol-buit"></td>`;
          const cls = res ? "pol-cel pol-cel-res" : colDest === c ? "pol-cel pol-cel-dest" : "pol-cel";
          return `<td class="${cls}">${html(t)}</td>`;
        })
        .join("");
      const cl = [res ? "pol-fila-res" : "", fila.linia_sota ? "pol-linia-sota" : ""].join(" ");
      return `<tr class="${cl}"><th class="pol-etiq ${res ? "pol-etiq-res" : ""}">${html(etiq)}</th>${cels}</tr>`;
    })
    .join("");

  return `
    <div class="pol-pissarra">
      <div class="pol-pissarra-titol">RESOLUCIÓ GRÀFICA PAS A PAS:</div>
      <table class="pol-taula"><thead><tr><th></th>${cap}</tr></thead><tbody>${cos}</tbody></table>
    </div>`;
}

function vistaRuffini(exercici, pasActual) {
  const ruf = exercici.ruffini;
  const colsFetes = pasActual === 0 ? 0 : exercici.passos[pasActual - 1].cols_fetes;
  const caps = ruf.capcaleres.map((c) => `<span class="pol-ruf-cap">${html(c)}</span>`).join("");
  const sup = ruf.fila_sup
    .map((v, i) => `<span class="pol-ruf-num ${i === 0 ? "pol-ruf-v" : ""}">${v}</span>`)
    .join("");
  const mig = ruf.fila_mig
    .map((v, i) => {
      const visible = i >= 1 && i < Math.min(colsFetes, 4) && v !== null;
      return `<span class="pol-ruf-num pol-ruf-prod ${i === 0 ? "pol-ruf-v" : ""}">${visible ? v : ""}</span>`;
    })
    .join("");
  const inf = ruf.fila_inf
    .map((v, i) => {
      const visible = i < Math.min(colsFetes, 4) && v !== null;
      const cls = i === 3 ? "pol-ruf-residu" : "pol-ruf-quoc";
      return `<span class="pol-ruf-num pol-ruf-linia ${i === 0 ? "pol-ruf-v" : ""}">${
        visible ? `<span class="pol-ruf-cel ${cls}">${v}</span>` : ""
      }</span>`;
    })
    .join("");

  return `
    <div class="pol-pissarra">
      <div class="pol-pissarra-titol">RESOLUCIÓ GRÀFICA PAS A PAS:</div>
      <div class="pol-ruf">
        <span></span>${caps}
        <span class="pol-ruf-buit"></span>${sup}
        <span class="pol-ruf-arrel"><span class="pol-ruf-arrel-cel">${ruf.arrel}</span></span>${mig}
        <span class="pol-ruf-buit pol-ruf-linia"></span>${inf}
      </div>
      ${colsFetes >= 4 ? `<div class="pol-ruf-nota">${html(exercici.solucio_text)}</div>` : ""}
    </div>`;
}

function vistaProva(prova, filesVisibles) {
  const cap = prova.capcaleres.map((c) => `<th class="pol-cap pol-cap-mini">${html(c)}</th>`).join("");
  const cos = prova.files
    .slice(0, filesVisibles)
    .map((fila) => {
      const res = Boolean(fila.es_resultat);
      const cels = fila.cel_les
        .map((t) => `<td class="pol-cel pol-cel-mini ${res ? "pol-cel-res" : ""}">${html(t)}</td>`)
        .join("");
      const cl = [fila.linia_sobre ? "pol-linia-sobre" : "", fila.linia_sota ? "pol-linia-sota" : ""].join(" ");
      return `<tr class="${cl}"><th class="pol-etiq pol-etiq-mini ${res ? "pol-etiq-res" : ""}">${html(fila.etiqueta)}</th>${cels}</tr>`;
    })
    .join("");
  return `
    <div class="pol-prova">
      <div class="pol-prova-titol">PROVA DE LA DIVISIÓ:  d(x) · Q(x) + R(x) = D(x)</div>
      <table class="pol-taula pol-taula-mini"><thead><tr><th></th>${cap}</tr></thead><tbody>${cos}</tbody></table>
    </div>`;
}

function vistaCaixa(exercici, pasActual) {
  const cx = exercici.caixa_div;
  const pasInfo = exercici.passos[pasActual > 0 ? pasActual - 1 : 0];
  const nivell = pasActual === 0 ? 0 : pasInfo.nivell_caixa;

  let quocient = "";
  if (nivell === 1) quocient = `<span class="pol-c-blau">${html(cx.quocient_pas1)}</span>`;
  else if (nivell >= 2) quocient = `<span class="pol-c-verd">${html(cx.quocient_complet)}</span>`;

  let linies = "";
  if (nivell >= 1) {
    linies += cx.linies_pas1
      .map((l, i) => `<div class="pol-linia-txt ${i === 0 ? "pol-c-blau pol-linia-sep" : ""}">${html(l)}</div>`)
      .join("");
  }
  if (nivell >= 2) {
    linies += cx.linies_pas2
      .map(
        (l, i) =>
          `<div class="pol-linia-txt ${i === 0 ? "pol-c-blau pol-linia-sep" : "pol-c-taronja"}">${html(l)}</div>`
      )
      .join("");
  }

  const prova = nivell >= 3 ? vistaProva(cx.prova_graella, pasInfo.files_prova ?? 3) : "";

  return `
    <div class="pol-pissarra">
      <div class="pol-pissarra-titol">RESOLUCIÓ GRÀFICA PAS A PAS:</div>
      <div class="pol-caixa">
        <div class="pol-caixa-esq">
          <div class="pol-caixa-fila">${html(cx.dividend)}</div>
          ${linies}
        </div>
        <div class="pol-caixa-dre">
          <div class="pol-caixa-fila pol-caixa-divisor">${html(cx.divisor)}</div>
          <div class="pol-caixa-fila">${quocient}</div>
        </div>
      </div>
      ${prova}
    </div>`;
}

function vistaOperacio(exercici, pasActual) {
  if (exercici.tipus !== "divisio") return vistaGraella(exercici, pasActual);
  return exercici.subtipus === "ruffini" ? vistaRuffini(exercici, pasActual) : vistaCaixa(exercici, pasActual);
}

export function muntarPolinomis(context, contenidor) {
  const idOpcio = context && context.opcio && context.opcio.id ? context.opcio.id : "sumes";
  const generar = MODES[idOpcio] || generarSuma;
  let exercici = generar();
  let pasActual = 0;

  const { btnPas, btnNou } = muntarEinesCapcalera();

  contenidor.innerHTML = `
    <section class="panell-sumes-portades" aria-label="Activitat d'Operacions amb polinomis">
      <div id="pol-contingut-dinamic" class="sumes-contingut-dinamic"></div>
    </section>
  `;
  const zona = contenidor.querySelector("#pol-contingut-dinamic");

  const renderitzar = () => {
    const passos = exercici.passos;
    const completat = pasActual >= passos.length;
    const pas = pasActual > 0 ? passos[pasActual - 1] : null;

    btnPas.disabled = completat;
    btnPas.textContent = completat ? "Completat" : "Següent pas";

    let explicacio;
    if (!pas) {
      explicacio = `
        <div class="pol-pas-titol">Comencem!</div>
        <p class="op-explicacio-text op-suau-text" role="status" aria-live="polite">Observa els polinomis de l'esquerra. Prem «Pas següent» (o la barra espaiadora) per veure com es col·loquen i es resolen pas a pas amb l'explicació detallada.</p>`;
    } else {
      explicacio = `
        <div class="pol-pas-titol">${html(pas.titol)}</div>
        <p class="op-explicacio-text" role="status" aria-live="polite">${html(pas.explicacio)}</p>
        <div class="pol-detall">${html(pas.detall)}</div>`;
    }
    const final = completat
      ? `<div class="pol-final">Completat!  ${html(exercici.solucio_text)}</div>`
      : "";

    zona.innerHTML = `
      <div class="op-targeta">
        ${completat ? confetiHtml() : ""}
        <div class="op-targeta-capcalera">
          <span class="op-targeta-titol">Calcula: ${html(exercici.enunciat)}</span>
          <span class="op-targeta-pas ${completat ? "es-completat" : ""}">Pas ${pasActual} de ${passos.length}</span>
        </div>
        <div class="op-targeta-cos">
          <div class="op-columna-operacio">${vistaOperacio(exercici, pasActual)}</div>
          <div class="op-columna-explicacio">
            <h3 class="op-explicacio-titol">Explicació del pas:</h3>
            ${explicacio}
            ${final}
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
    exercici = generar(exercici.id);
    pasActual = 0;
    renderitzar();
  };

  btnPas.addEventListener("click", ferPas);
  btnNou.addEventListener("click", ferNou);
  vincularTeclat(zona, ferPas, ferNou);
  renderitzar();
}
