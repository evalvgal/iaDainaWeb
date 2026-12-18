/**
 * Sistemes d'equacions lineals amb 2 incògnites — model i vista adaptats de
 * diccionariSistemes.py, sistemes.py i grafics_sistemes.py.
 */
import { escapeHtml, muntarEinesCapcalera, vincularTeclat, confetiHtml } from "../operacions_comu.js";

const NOMS_METODE = {
  substitucio: "Substitució",
  igualacio: "Igualació",
  reduccio: "Reducció"
};

const TITOLS_METODE = {
  substitucio: "Resol el sistema pel mètode de substitució",
  igualacio: "Resol el sistema pel mètode d'igualació",
  reduccio: "Resol el sistema pel mètode de reducció"
};

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

function triar(llista) {
  return llista[Math.floor(Math.random() * llista.length)];
}

function interval(min, max, exclosos = []) {
  const r = [];
  for (let n = min; n <= max; n++) if (!exclosos.includes(n)) r.push(n);
  return r;
}

function formatCoefTerme(coef, v, esPrimer = false) {
  if (coef === 0) return "";
  const abs = Math.abs(coef);
  const num = abs === 1 ? "" : String(abs);
  if (esPrimer) return coef < 0 ? `-${num}${v}` : `${num}${v}`;
  return ` ${coef > 0 ? "+" : "-"} ${num}${v}`;
}

function formatEquacioLineal(a, b, c) {
  const parts = [];
  if (a !== 0) parts.push(formatCoefTerme(a, "x", true));
  if (b !== 0) parts.push(formatCoefTerme(b, "y", parts.length === 0));
  const esq = parts.length ? parts.join("") : "0";
  return `${esq} = ${c}`;
}

function formatNumeradorAillat(c, coefAltre, varAltre) {
  const coefPassat = -coefAltre;
  if (coefPassat === 0) return String(c);
  const signe = coefPassat > 0 ? "+" : "-";
  const abs = Math.abs(coefPassat);
  const num = abs === 1 ? "" : String(abs);
  if (c === 0) return coefPassat < 0 ? `-${num}${varAltre}` : `${num}${varAltre}`;
  return `${c} ${signe} ${num}${varAltre}`;
}

export function generarSistema(ultimId = null) {
  for (let i = 0; i < 300; i++) {
    const dificultat = triar(["facil", "dificil"]);
    const xSol = triar(interval(-7, 7, [0]));
    const ySol = triar(interval(-7, 7, [0]));
    let a1, b1, a2, b2, nivell;

    if (dificultat === "facil") {
      a1 = triar([-1, 1]);
      b1 = triar(interval(-5, 5, [0]));
      a2 = triar(interval(-5, 5, [0, a1]));
      b2 = triar(interval(-5, 5, [0]));
      nivell = "Nivell Bàsic";
    } else {
      a1 = triar(interval(-6, 6, [-1, 0, 1]));
      b1 = triar(interval(-6, 6, [0]));
      a2 = triar(interval(-6, 6, [0, a1]));
      b2 = triar(interval(-6, 6, [0, b1]));
      nivell = "Nivell Avançat";
    }

    if (a1 * b2 - a2 * b1 === 0) continue;

    const c1 = a1 * xSol + b1 * ySol;
    const c2 = a2 * xSol + b2 * ySol;
    const eq1 = formatEquacioLineal(a1, b1, c1);
    const eq2 = formatEquacioLineal(a2, b2, c2);
    const id = `${eq1} | ${eq2}`;
    if (id === ultimId) continue;

    return {
      id,
      nivell,
      a1,
      b1,
      c1,
      a2,
      b2,
      c2,
      eq1,
      eq2,
      xSol,
      ySol,
      solucioText: `x = ${xSol} ,   y = ${ySol}`
    };
  }
  return generarSistema(null);
}

const text = (valor) => ({ tipus: "text", valor });
const verd = (valor) => ({ tipus: "text_verd", valor });
const fraccio = (num, den) => ({ tipus: "fraccio", num: String(num), den: String(den) });

function blocsTrobarX(a1, b1, c1, xSol, ySol) {
  if (a1 === 1) {
    const yPar = ySol < 0 ? `(${ySol})` : String(ySol);
    return [text(`x = ${c1} ${b1 > 0 ? "-" : "+"} ${Math.abs(b1)}·${yPar}`), verd(`→   x = ${xSol}`)];
  }
  return [text("x ="), fraccio(c1 - b1 * ySol, a1), verd(`→   x = ${xSol}`)];
}

function passosSubstitucio(s) {
  const { a1, b1, c1, a2, b2, c2, xSol, ySol } = s;
  const numX = formatNumeradorAillat(c1, b1, "y");
  const passos = [];

  passos.push({
    titol: "1. Aïllem la 'x' a la 1a equació",
    blocs: a1 === 1 ? [text(`x = ${numX}`)] : [text("x ="), fraccio(numX, a1)],
    explicacio: `Agafem la primera equació (${s.eq1}) i deixem la incògnita 'x' sola a l'esquerra.`,
    detall:
      a1 === 1
        ? `Com que la 'x' té coeficient 1, queda aïllada directament: x = ${numX}`
        : `Passem ${formatCoefTerme(b1, "y", true)} a la dreta i dividim per ${a1} en forma de fracció.`
  });

  passos.push({
    titol: "2. Substituïm 'x' a la 2a equació",
    blocs:
      a1 === 1
        ? [text(`${a2}·(${numX}) ${formatCoefTerme(b2, "y", false)} = ${c2}`)]
        : [text(`${a2} ·`), fraccio(numX, a1), text(`${formatCoefTerme(b2, "y", false)} = ${c2}`)],
    explicacio:
      `A la segona equació (${s.eq2}), canviem la 'x' per l'expressió que hem trobat al pas 1. ` +
      "Ara ja només tenim una única incògnita: la 'y'.",
    detall: "Posem parèntesis per multiplicar tot el numerador pel coeficient de davant."
  });

  const coefY = a1 * b2 - a2 * b1;
  const indepY = a1 * c2 - a2 * c1;
  const exprDesenvolupada =
    `${a2 * c1}${formatCoefTerme(-a2 * b1, "y", false)}` +
    `${formatCoefTerme(a1 * b2, "y", false)} = ${a1 * c2}`;

  passos.push({
    titol: "3. Operem parèntesis i denominadors",
    blocs: [text(`${exprDesenvolupada}   →   ${formatCoefTerme(coefY, "y", true)} = ${indepY}`)],
    explicacio:
      a1 === 1
        ? "Multipliquem el parèntesi i agrupem les 'y' a l'esquerra i els nombres a la dreta."
        : `Multipliquem tota l'equació per ${a1} per treure el denominador, operem i agrupem les 'y'.`,
    detall: `Ens queda una equació de 1r grau molt senzilla: ${formatCoefTerme(coefY, "y", true)} = ${indepY}`
  });

  passos.push({
    titol: "4. Calculem el valor de 'y' en fracció",
    blocs: [text("y ="), fraccio(indepY, coefY), verd(`→   y = ${ySol}`)],
    explicacio:
      `El coeficient ${coefY} passa dividint a sota de ${indepY} en forma de fracció. ` +
      `En simplificar la divisió obtenim y = ${ySol}.`,
    detall: `Ja tenim la primera incògnita: y = ${ySol}`
  });

  passos.push({
    titol: "5. Substituïm 'y' i trobem 'x'",
    blocs: blocsTrobarX(a1, b1, c1, xSol, ySol),
    explicacio: `Tornem a l'expressió aïllada del pas 1 i substituïm y = ${ySol} per obtenir el valor de 'x'.`,
    detall: `Solució del sistema: x = ${xSol} ,  y = ${ySol}`
  });

  return passos;
}

function passosIgualacio(s) {
  const { a1, b1, c1, a2, b2, c2, xSol, ySol } = s;
  const numX1 = formatNumeradorAillat(c1, b1, "y");
  const numX2 = formatNumeradorAillat(c2, b2, "y");
  const expr1 = a1 === 1 ? text(numX1) : fraccio(numX1, a1);
  const expr2 = a2 === 1 ? text(numX2) : fraccio(numX2, a2);
  const passos = [];

  passos.push({
    titol: "1. Aïllem la mateixa incògnita ('x') a les 2 equacions",
    blocs: [text("x ="), expr1, text("   |   x ="), expr2],
    explicacio:
      "Deixem sola la 'x' tant a la primera equació com a la segona, " +
      "escrivint els divisors en format de fracció.",
    detall: "Si x és igual a la 1a expressió i també a la 2a, totes dues expressions han de ser iguals entre si."
  });

  passos.push({
    titol: "2. Igualem les dues expressions obtingudes",
    blocs: [expr1, text(" = "), expr2],
    explicacio:
      "Escrivim la igualtat entre les dues expressions de la 'x'. " +
      "D'aquesta manera desapareix la 'x' i ens queda una equació només amb 'y'.",
    detall: "Per treure els denominadors de les fraccions, multipliquem en creu!"
  });

  const coefY = a1 * b2 - a2 * b1;
  const indepY = a1 * c2 - a2 * c1;
  const esqCreu = a2 !== 1 ? `${a2}·(${numX1})` : numX1;
  const drtCreu = a1 !== 1 ? `${a1}·(${numX2})` : numX2;

  passos.push({
    titol: "3. Multipliquem en creu i agrupem les 'y'",
    blocs: [text(`${esqCreu} = ${drtCreu}   →   ${formatCoefTerme(coefY, "y", true)} = ${indepY}`)],
    explicacio:
      "Multipliquem cada denominador pel numerador contrari, operem els parèntesis " +
      "i passem les 'y' a l'esquerra i els nombres a la dreta.",
    detall: `Reduïm els termes semblants i obtenim: ${formatCoefTerme(coefY, "y", true)} = ${indepY}`
  });

  passos.push({
    titol: "4. Aïllem la 'y' en format fracció",
    blocs: [text("y ="), fraccio(indepY, coefY), verd(`→   y = ${ySol}`)],
    explicacio:
      `Passem el coeficient ${coefY} dividint sota ${indepY} en format fracció ` +
      `i calculem el resultat: y = ${ySol}.`,
    detall: `Ja coneixem el valor de y: y = ${ySol}`
  });

  passos.push({
    titol: "5. Substituïm 'y' per trobar 'x'",
    blocs: blocsTrobarX(a1, b1, c1, xSol, ySol),
    explicacio:
      `Substituïm y = ${ySol} a qualsevol de les dues expressions aïllades del pas 1 ` +
      "per calcular el valor de 'x'.",
    detall: `Solució del sistema: x = ${xSol} ,  y = ${ySol}`
  });

  return passos;
}

function passosReduccio(s) {
  const { a1, b1, c1, a2, b2, c2, xSol, ySol } = s;

  const mcmA = (Math.abs(a1) * Math.abs(a2)) / gcd(a1, a2);
  const m1 = mcmA / Math.abs(a1);
  let m2 = mcmA / Math.abs(a2);
  if (m1 * a1 * (m2 * a2) > 0) m2 = -m2;

  const na1 = m1 * a1;
  const nb1 = m1 * b1;
  const nc1 = m1 * c1;
  const na2 = m2 * a2;
  const nb2 = m2 * b2;
  const nc2 = m2 * c2;
  const neq1 = formatEquacioLineal(na1, nb1, nc1);
  const neq2 = formatEquacioLineal(na2, nb2, nc2);
  const passos = [];

  passos.push({
    titol: "1. Aconseguim coeficients oposats per a la 'x'",
    blocs: [text(`1a eq. (× ${m1}):  ${neq1}     |     2a eq. (× ${m2}):  ${neq2}`)],
    explicacio:
      `Multipliquem la 1a equació per ${m1} i la 2a equació per ${m2} perquè els termes amb 'x' ` +
      `tinguin el mateix nombre però signe contrari (${na1}x i ${na2}x).`,
    detall: `En sumar ${na1}x + (${na2}x) obtindrem 0x i eliminarem la 'x'!`
  });

  const coefY = nb1 + nb2;
  const indepY = nc1 + nc2;
  passos.push({
    titol: "2. Sumem les dues equacions verticalment",
    blocs: [
      text(
        `(${na1}x + ${na2}x) + (${nb1}y + ${nb2}y) = ${nc1} + ${nc2}   →   ${formatCoefTerme(coefY, "y", true)} = ${indepY}`
      )
    ],
    explicacio: "Sumem les 'x' amb les 'x' (s'anul·len!), les 'y' amb les 'y' i els nombres sols entre si.",
    detall: `Ens queda una equació amb una sola incògnita: ${formatCoefTerme(coefY, "y", true)} = ${indepY}`
  });

  passos.push({
    titol: "3. Aïllem la 'y' en format fracció",
    blocs: [text("y ="), fraccio(indepY, coefY), verd(`→   y = ${ySol}`)],
    explicacio:
      `El coeficient ${coefY} passa dividint sota ${indepY} en format de fracció. ` +
      `En resoldre la divisió obtenim y = ${ySol}.`,
    detall: `Primera incògnita resolta: y = ${ySol}`
  });

  const yPar = ySol < 0 ? `(${ySol})` : String(ySol);
  const b1PerY = b1 * ySol;
  const numX = c1 - b1PerY;
  const termA1 = formatCoefTerme(a1, "x", true);

  passos.push({
    titol: "4. Substituïm 'y' a la 1a equació original",
    blocs: [text(`${termA1} ${b1 >= 0 ? "+" : "-"} ${Math.abs(b1)}·${yPar} = ${c1}   →   ${termA1} = ${numX}`)],
    explicacio:
      `Canviem la 'y' per ${ySol} a la primera equació (${s.eq1}), ` +
      `calculem ${b1}·${yPar} = ${b1PerY} i el passem a la dreta canviant el signe.`,
    detall: `Ara només falta aïllar la 'x' de ${termA1} = ${numX}`
  });

  passos.push({
    titol: "5. Aïllem la 'x' en format fracció",
    blocs:
      a1 === 1
        ? [verd(`x = ${xSol}`)]
        : [text("x ="), fraccio(numX, a1), verd(`→   x = ${xSol}`)],
    explicacio:
      a1 === 1
        ? `Com que el coeficient de 'x' és 1, obtenim directament x = ${xSol}.`
        : `Passem el coeficient ${a1} dividint sota ${numX} en forma de fracció i obtenim x = ${xSol}.`,
    detall: `Solució del sistema: x = ${xSol} ,  y = ${ySol}`
  });

  return passos;
}

export function obtenirPassosMetode(sistema, metode) {
  if (metode === "substitucio") return passosSubstitucio(sistema);
  if (metode === "igualacio") return passosIgualacio(sistema);
  return passosReduccio(sistema);
}

function blocsHtml(blocs) {
  return blocs
    .map((b) => {
      if (b.tipus === "fraccio") {
        return `<span class="sis-frac"><span class="sis-frac-num">${escapeHtml(b.num)}</span><span class="sis-frac-den">${escapeHtml(b.den)}</span></span>`;
      }
      return `<span class="sis-text${b.tipus === "text_verd" ? " sis-verd" : ""}">${escapeHtml(b.valor)}</span>`;
    })
    .join("");
}

let sistemaActual = null;

export function muntarSistemes(context, contenidor) {
  const metode =
    context && context.opcio && NOMS_METODE[context.opcio.id] ? context.opcio.id : "substitucio";
  let sistema = sistemaActual || generarSistema();
  sistemaActual = sistema;
  let passos = obtenirPassosMetode(sistema, metode);
  let pasActual = 0;

  const { btnPas, btnNou } = muntarEinesCapcalera();

  contenidor.innerHTML = `
    <section class="panell-sumes-portades" aria-label="Sistemes d'equacions lineals">
      <div id="sis-contingut-dinamic" class="sumes-contingut-dinamic"></div>
    </section>
  `;
  const zona = contenidor.querySelector("#sis-contingut-dinamic");

  const renderitzar = () => {
    const total = passos.length;
    const completat = pasActual >= total;
    const pas = pasActual > 0 ? passos[pasActual - 1] : null;

    btnPas.disabled = completat;
    btnPas.textContent = completat ? "Completat" : "Següent pas";

    const targetes = passos
      .slice(0, pasActual)
      .map((p, idx) => {
        const ultim = idx === pasActual - 1;
        const cls = ultim ? (completat ? " sis-pas-final" : " sis-pas-actiu") : "";
        return `<div class="sis-pas${cls}">${blocsHtml(p.blocs)}</div>`;
      })
      .join("");

    let explicacio;
    if (!pas) {
      explicacio = `
        <p class="op-explicacio-text sis-comencem">Comencem!</p>
        <p class="op-explicacio-text op-suau-text" role="status" aria-live="polite">Observa el sistema d'equacions de l'esquerra. Pots triar qualsevol dels 3 mètodes (substitució, igualació o reducció) i prémer «Pas següent» per veure com es resol pas a pas.</p>`;
    } else {
      explicacio = `
        <p class="op-explicacio-text sis-titol-pas">${escapeHtml(pas.titol)}</p>
        <p class="op-explicacio-text" role="status" aria-live="polite">${escapeHtml(pas.explicacio)}</p>
        <div class="sis-nota">${escapeHtml(pas.detall)}</div>`;
    }
    if (completat) {
      explicacio += `<div class="sis-final">Completat!&nbsp;&nbsp; ${escapeHtml(sistema.solucioText)}</div>`;
    }

    zona.innerHTML = `
      <div class="op-targeta">
        ${completat ? confetiHtml() : ""}
        <div class="op-targeta-capcalera">
          <span class="op-targeta-titol">${TITOLS_METODE[metode]}</span>
          <span class="op-targeta-pas ${completat ? "es-completat" : ""}">Pas ${pasActual} de ${total}</span>
        </div>
        <div class="op-targeta-cos">
          <div class="op-columna-operacio sis-columna">
            <div class="sis-sistema">
              <span class="sis-clau">{</span>
              <div class="sis-equacions">
                <span>${escapeHtml(sistema.eq1)}</span>
                <span>${escapeHtml(sistema.eq2)}</span>
              </div>
              <div class="sis-info">
                <span class="sis-metode">Mètode de ${NOMS_METODE[metode]}</span>
                <span class="sis-nivell">${escapeHtml(sistema.nivell)} · 2 equacions amb 2 incògnites (x, y)</span>
              </div>
            </div>
            <div class="sis-pissarra">
              <div class="sis-pissarra-titol">Resolució gràfica pas a pas (amb fraccions):</div>
              ${targetes}
            </div>
          </div>
          <div class="op-columna-explicacio">
            <h3 class="op-explicacio-titol">Explicació del pas:</h3>
            ${explicacio}
          </div>
        </div>
      </div>
    `;
  };

  const ferPas = () => {
    if (pasActual < passos.length) {
      pasActual += 1;
      renderitzar();
    }
  };

  const ferNou = () => {
    sistema = generarSistema(sistema.id);
    sistemaActual = sistema;
    passos = obtenirPassosMetode(sistema, metode);
    pasActual = 0;
    renderitzar();
  };

  btnPas.addEventListener("click", ferPas);
  btnNou.addEventListener("click", ferNou);
  vincularTeclat(zona, ferPas, ferNou);
  renderitzar();
}
