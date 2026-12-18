/**
 * Divisions pas a pas (divisor d'1, 2 o 3 xifres) amb el mètode de la caixa i la prova de la divisió —
 * model lògic i vista interactiva adaptats a iaDaina-web a partir de divisio.py,
 * diccionaridivisio.py i grafics_divisio.py.
 */
import {
  NOMS_POSICIO,
  escapeHtml,
  xifresDretaAEsquerra,
  enter,
  nombreAleatori,
  netejarEinesOperacionsXifresCapcalera,
  muntarEinesCapcalera,
  vincularTeclat,
  graellaVertical,
  confetiHtml
} from "../operacions_comu.js";
import { construirPassosMultiplicacio } from "./multiplicacions.js";

export { netejarEinesOperacionsXifresCapcalera as netejarEinesDivisionsCapcalera };

function nomPosicio(idx) {
  return NOMS_POSICIO[idx] || `columna ${idx + 1}`;
}

function construirPassosProva({ dividend, divisor, quocient, residu, filesCalcul, quocientDigits }) {
  const base = { filesCalcul, quocientDigits, quocientParcial: quocient };
  const mult = construirPassosMultiplicacio(quocient, divisor);
  const passos = [];

  let ultimaMult = null;
  for (const p of mult.passos) {
    const fase = p.tipus === "suma_final" ? "sumant_parcials" : "multiplicant";
    ultimaMult = p;
    passos.push({
      ...base,
      tipus: p.tipus === "suma_final" ? "prova_suma_parcials" : "prova_mult_pas",
      explicacio: `Prova — ${p.explicacio}`,
      pas: p,
      prova: {
        fase,
        filesParcials: p.filesParcials,
        portadesSortida: p.portadesSortida,
        sumaParcial: p.sumaParcial,
        portadesSuma: p.portadesSuma,
        producte: null,
        digitsResidu: [],
        portadesResidu: [],
        total: null
      }
    });
  }

  const producte = quocient * divisor;
  const filesParcials = ultimaMult ? ultimaMult.filesParcials : [[]];
  const portadesSortida = ultimaMult ? ultimaMult.portadesSortida : [[]];
  const sumaParcial = ultimaMult && ultimaMult.sumaParcial ? ultimaMult.sumaParcial : null;
  const portadesSuma = ultimaMult ? ultimaMult.portadesSuma : [];

  const digitsProd = xifresDretaAEsquerra(producte);
  const digitsRes = residu > 0 ? xifresDretaAEsquerra(residu) : [0];
  const nCols = Math.max(digitsProd.length, digitsRes.length);
  while (digitsProd.length < nCols) digitsProd.push(0);
  while (digitsRes.length < nCols) digitsRes.push(0);

  const digitsSuma = [];
  const portadesResidu = Array(nCols).fill(0);
  let portadaR = 0;

  const instantaniaResidu = (fase, extra) => ({
    ...base,
    ...extra,
    prova: {
      fase,
      filesParcials,
      portadesSortida,
      sumaParcial,
      portadesSuma,
      producte,
      digitsResidu: [...digitsSuma],
      portadesResidu: [...portadesResidu],
      total: null
    }
  });

  for (let col = 0; col < nCols; col++) {
    const dp = digitsProd[col];
    const dr = digitsRes[col];
    const total = dp + dr + portadaR;
    const xifra = total % 10;
    const portadaNova = Math.floor(total / 10);
    digitsSuma.push(xifra);
    portadesResidu[col] = portadaNova;
    const final = portadaNova > 0 ? ` i ens emportem ${portadaNova}.` : ".";

    let explicacio;
    if (residu === 0) {
      explicacio = `Prova — residu 0 (${nomPosicio(col)}): Quocient × Divisor té ${dp} a les ${nomPosicio(col)} i sumem 0 del residu → ${xifra}.`;
    } else if (portadaR > 0) {
      explicacio = `Prova — sumem el residu (${nomPosicio(col)}): fem ${dp} + ${dr} més la portada ${portadaR} = ${total}. Posem ${xifra}${final}`;
    } else {
      explicacio = `Prova — sumem el residu (${nomPosicio(col)}): fem ${dp} + ${dr} = ${total}. Posem ${xifra}${final}`;
    }

    passos.push(
      instantaniaResidu("sumant_residu", {
        tipus: "prova_suma_residu_pas",
        colSuma: col,
        portadaEntrant: portadaR,
        portadaNova,
        explicacio
      })
    );
    portadaR = portadaNova;
  }

  if (portadaR > 0) {
    digitsSuma.push(portadaR);
    passos.push(
      instantaniaResidu("sumant_residu", {
        tipus: "prova_suma_residu_pas",
        colSuma: nCols,
        portadaEntrant: portadaR,
        portadaNova: 0,
        explicacio: `Prova — sumem el residu (${nomPosicio(nCols)}): baixem la portada ${portadaR}.`
      })
    );
  }

  const totalAmbResidu = producte + residu;
  const explicacioFi =
    residu > 0
      ? `Prova completada! ${producte} + ${residu} = ${totalAmbResidu}, que és exactament igual al dividend (${dividend}).`
      : `Prova completada! Sense residu, ${producte} + 0 = ${totalAmbResidu}, que és exactament igual al dividend (${dividend}).`;

  const fi = instantaniaResidu("completada", {
    tipus: "prova_completada",
    colSuma: null,
    explicacio: explicacioFi
  });
  fi.prova.total = totalAmbResidu;
  passos.push(fi);

  return passos;
}

export function construirPassosDivisio(dividend, divisor) {
  const digitsDiv = Array.from(String(dividend), Number);
  const n = digitsDiv.length;

  const passos = [];
  const quocientDigits = [];
  const filesCalcul = [];

  let idx = 0;
  let valorActual = 0;
  let colIniciGrup = 0;
  let primerGrup = true;

  const copiaFiles = () => filesCalcul.map((f) => ({ ...f }));

  while (idx < n) {
    if (primerGrup) {
      colIniciGrup = idx;
      valorActual = digitsDiv[idx];
      while (idx + 1 < n && valorActual < divisor) {
        idx += 1;
        valorActual = valorActual * 10 + digitsDiv[idx];
      }
      primerGrup = false;
    } else {
      const residuAnterior = valorActual;
      const xifraBaixada = digitsDiv[idx];
      valorActual = residuAnterior * 10 + xifraBaixada;

      const nova = { text: String(valorActual), colFi: idx, esResidu: false, esBaixada: true };
      if (filesCalcul.length && filesCalcul[filesCalcul.length - 1].colFi === idx - 1) {
        filesCalcul[filesCalcul.length - 1] = nova;
      } else {
        filesCalcul.push(nova);
      }

      passos.push({
        tipus: "baixa_xifra",
        valorActual,
        divisor,
        xifraBaixada,
        colInici: colIniciGrup,
        colFi: idx,
        colBaixada: idx,
        quocientDigits: [...quocientDigits],
        quocientParcial: quocientDigits.length ? enter([...quocientDigits].reverse()) : 0,
        filesCalcul: copiaFiles(),
        prova: null,
        explicacio:
          `Baixem el ${xifraBaixada} del dividend` +
          (residuAnterior > 0 ? ` al costat del residu ${residuAnterior}` : "") +
          ` i formem el ${valorActual}.`
      });
    }

    const xifraQ = Math.floor(valorActual / divisor);
    const producte = xifraQ * divisor;
    const residuPas = valorActual - producte;
    quocientDigits.push(xifraQ);
    filesCalcul.push({ text: String(residuPas), colFi: idx, esResidu: false, esBaixada: false });

    const comu =
      `Dividim ${valorActual} entre ${divisor}: busquem quin nombre multiplicat per ${divisor} s'acosta més sense passar-se. ` +
      `És ${xifraQ} (${xifraQ} × ${divisor} = ${producte}). `;
    const explicacio =
      residuPas === 0
        ? `${comu}Fem ${valorActual} − ${producte} = 0 (sense residu en aquest pas).`
        : `${comu}Fem ${valorActual} − ${producte} = ${residuPas} de residu.`;

    passos.push({
      tipus: "divisio_pas",
      valorActual,
      divisor,
      xifraQ,
      producte,
      residuPas,
      colInici: colIniciGrup,
      colFi: idx,
      colBaixada: null,
      quocientDigits: [...quocientDigits],
      quocientParcial: enter([...quocientDigits].reverse()),
      filesCalcul: copiaFiles(),
      prova: null,
      explicacio
    });

    valorActual = residuPas;
    idx += 1;
  }

  const quocient = enter([...quocientDigits].reverse());
  const residu = valorActual;
  if (filesCalcul.length) filesCalcul[filesCalcul.length - 1].esResidu = true;

  passos.push(
    ...construirPassosProva({
      dividend,
      divisor,
      quocient,
      residu,
      filesCalcul: copiaFiles(),
      quocientDigits: [...quocientDigits]
    })
  );

  return { dividend, divisor, quocient, residu, esExacta: residu === 0, passos };
}

export function generarExerciciDivisio(xifresDivisor, ultim = null) {
  for (let i = 0; i < 400; i++) {
    let divisor = 0;
    for (let k = 0; k < xifresDivisor; k++) {
      divisor = divisor * 10 + nombreAleatori(1, 9);
    }

    let dividend;
    if (Math.random() < 0.5) {
      const maxQ = Math.max(1, Math.floor(9999 / divisor));
      dividend = nombreAleatori(1, maxQ) * divisor;
    } else {
      dividend = nombreAleatori(divisor, 9999);
    }

    if (ultim && ultim.dividend === dividend && ultim.divisor === divisor) continue;
    return { ...construirPassosDivisio(dividend, divisor), xifresDivisor };
  }

  const divisor = xifresDivisor === 1 ? 4 : xifresDivisor === 2 ? 24 : 125;
  return { ...construirPassosDivisio(975, divisor), xifresDivisor };
}

function construirCaixaDivisio(exercici, pas) {
  const strDiv = String(exercici.dividend);
  const n = strDiv.length;

  let digits = "";
  Array.from(strDiv).forEach((ch, i) => {
    let cls = "";
    if (pas && pas.tipus === "baixa_xifra" && pas.colBaixada === i) cls = "div-baixada";
    else if (pas && pas.tipus === "divisio_pas" && i >= pas.colInici && i <= pas.colFi) cls = "div-grup";
    digits += `<span class="div-digit ${cls}" style="grid-column:${i + 1};grid-row:1">${ch}</span>`;
  });

  const qDigits = pas ? pas.quocientDigits.join("") : "";
  const files = pas ? pas.filesCalcul : [];

  const calcul = files
    .map((fila, fIdx) => {
      const ultim = fIdx === files.length - 1;
      let cls = "div-calc-suau";
      if (fila.esResidu) cls = exercici.residu > 0 ? "div-calc-residu" : "div-calc-exacte";
      else if (ultim && fila.esBaixada) cls = "div-calc-baixada";
      else if (ultim) cls = "div-calc-actiu";
      return `<span class="div-calc ${cls}" style="grid-column:1 / span ${fila.colFi + 1};grid-row:${fIdx + 2}">${escapeHtml(fila.text)}</span>`;
    })
    .join("");

  return `
    <div class="div-caixa" style="--div-digits:${n}">
      ${digits}
      <span class="div-divisor" style="grid-column:${n + 1};grid-row:1">${exercici.divisor}</span>
      <span class="div-quocient" style="grid-column:${n + 1};grid-row:2">${qDigits}</span>
      ${calcul}
    </div>
  `;
}

function construirVistaProva(exercici, pas) {
  const { prova } = pas;
  const q = exercici.quocient;
  const d = exercici.divisor;
  const strQ = String(q);
  const strD = String(d);
  const nFilesD = strD.length;
  const nCols =
    Math.max(
      strQ.length,
      strD.length,
      String(exercici.dividend).length,
      prova.producte !== null ? String(prova.producte).length : 0
    ) + 1;

  const pm = pas.tipus === "prova_mult_pas" ? pas.pas : null;
  const ps = pas.tipus === "prova_suma_parcials" ? pas.pas : null;

  const files = [];

  // Portades
  const cPortades = {};
  const marcar = (colDesti, valor, actiu) => {
    cPortades[colDesti] = { t: `+${valor}`, cls: actiu ? "op-portada op-portada-activa" : "op-portada" };
  };
  if (pm) {
    pm.portadesSortida[pm.idxFila].forEach((p, cIdx) => {
      if (p > 0 && (pm.tipus === "baixa_portada" || cIdx <= pm.posX)) {
        const colDesti = cIdx + 1;
        const actiu =
          pm.tipus === "producte_xifra" &&
          ((pm.portadaEntrant > 0 && colDesti === pm.posX) || colDesti === pm.posX + 1);
        marcar(colDesti, p, actiu);
      }
    });
  } else if (ps) {
    prova.portadesSuma.forEach((p, cIdx) => {
      if (p > 0 && cIdx <= ps.posX) marcar(cIdx + 1, p, cIdx + 1 === ps.posX + 1);
    });
  } else if (pas.tipus === "prova_suma_residu_pas") {
    prova.portadesResidu.forEach((p, cIdx) => {
      if (p > 0 && cIdx <= pas.colSuma) marcar(cIdx + 1, p, cIdx + 1 === pas.colSuma + 1);
    });
  }
  files.push({ cels: cPortades, classe: "op-fila-portades" });

  const cQ = {};
  xifresDretaAEsquerra(q).forEach((dig, col) => {
    const actiu = pm && pm.tipus === "producte_xifra" && pm.posX === col;
    cQ[col] = { t: String(dig), cls: actiu ? "op-actiu-blau" : "" };
  });
  files.push({ cels: cQ });

  const cD = {};
  xifresDretaAEsquerra(d).forEach((dig, col) => {
    const actiu = pm && pm.idxFila === col;
    cD[col] = { t: String(dig), cls: actiu ? "op-actiu-lila" : "" };
  });
  files.push({ cels: cD, signe: "×" });
  files.push({ linia: true });

  for (let idxF = 0; idxF < nFilesD; idxF++) {
    const cels = {};
    for (let desp = 0; desp < idxF; desp++) cels[desp] = { t: "·", cls: "op-suau" };
    const fila = prova.filesParcials[idxF] || [];
    fila.forEach((dig, pos) => {
      const colReal = idxF + pos;
      const nou = pm && pm.idxFila === idxF && pos === fila.length - 1;
      const colSuma = ps && ps.posX === colReal;
      cels[colReal] = { t: String(dig), cls: nou ? "op-nou" : colSuma ? "op-blau" : "" };
    });
    files.push({ cels, signe: nFilesD > 1 && idxF === nFilesD - 1 ? "+" : "" });
  }

  if (nFilesD > 1 && prova.sumaParcial) {
    files.push({ linia: true });
    const cS = {};
    prova.sumaParcial.forEach((dig, col) => {
      cS[col] = { t: String(dig), cls: ps && ps.posX === col ? "op-nou" : "op-blau" };
    });
    files.push({ cels: cS });
  }

  if (prova.producte !== null) {
    const cR = {};
    xifresDretaAEsquerra(exercici.residu).forEach((dig, col) => {
      cR[col] = { t: String(dig), cls: "op-taronja" };
    });
    files.push({ cels: cR, signe: "+" });
    files.push({ linia: true });
    const cT = {};
    prova.digitsResidu.forEach((dig, col) => {
      const nou = pas.tipus === "prova_suma_residu_pas" && pas.colSuma === col;
      cT[col] = { t: String(dig), cls: nou || prova.fase === "completada" ? "op-nou" : "op-blau" };
    });
    files.push({ cels: cT });
  }

  return graellaVertical(files, nCols);
}

export function muntarDivisions(context, contenidor) {
  const xifres = context && context.xifres ? context.xifres : 1;
  let exercici = generarExerciciDivisio(xifres);
  let pasActual = 0;

  const { btnPas, btnNou } = muntarEinesCapcalera();

  contenidor.innerHTML = `
    <section class="panell-sumes-portades" aria-label="Activitat de Divisions pas a pas">
      <div id="div-contingut-dinamic" class="sumes-contingut-dinamic"></div>
    </section>
  `;
  const zona = contenidor.querySelector("#div-contingut-dinamic");

  const renderitzar = () => {
    const { dividend, divisor, passos } = exercici;
    const pas = pasActual > 0 ? passos[pasActual - 1] : null;
    const completat = pasActual >= passos.length;
    const esProva = Boolean(pas && pas.tipus.startsWith("prova_"));

    btnPas.disabled = completat;
    btnPas.textContent = completat ? "Completat" : "Següent pas";

    let explicacio;
    if (!pas) {
      explicacio = `Posem el dividend (${dividend}) a l'esquerra i el divisor (${divisor}) dins la caixa. Prem "Següent pas" per anar resolent la divisió i veure'n la prova pas a pas al final.`;
    } else if (pas.tipus === "baixa_xifra") {
      explicacio = `${pas.explicacio} Nou nombre per dividir: ${pas.valorActual} ÷ ${pas.divisor}.`;
    } else if (pas.tipus === "divisio_pas") {
      explicacio = `${pas.explicacio} Quocient fins ara: ${pas.quocientParcial} | Residu d'aquest pas: ${pas.residuPas}.`;
    } else {
      explicacio = pas.explicacio;
    }

    const tipus = exercici.esExacta ? "sense residu (exacta)" : "amb residu";
    const resultat = completat
      ? `${exercici.quocient}${exercici.residu > 0 ? ` (residu ${exercici.residu})` : ""}`
      : "?";

    zona.innerHTML = `
      <div class="op-targeta">
        ${completat ? confetiHtml() : ""}
        <div class="op-targeta-capcalera">
          <span class="op-targeta-titol">Divideix: ${dividend} ÷ ${divisor} (${tipus})${completat ? ` = ${resultat}` : ""}</span>
          <span class="op-targeta-pas ${completat ? "es-completat" : ""}">Pas ${pasActual} de ${passos.length}</span>
        </div>
        <div class="op-targeta-cos">
          <div class="op-columna-operacio">${construirCaixaDivisio(exercici, pas)}</div>
          <div class="op-columna-explicacio">
            <h3 class="op-explicacio-titol ${esProva ? "op-titol-verd" : ""}">${esProva ? "Prova de la divisió (pas a pas):" : "Explicació del pas:"}</h3>
            <p class="op-explicacio-text ${pas ? "" : "op-suau-text"}" role="status" aria-live="polite">${escapeHtml(explicacio)}</p>
            ${esProva ? `<div class="div-prova">${construirVistaProva(exercici, pas)}</div>` : ""}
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
    exercici = generarExerciciDivisio(xifres, { dividend: exercici.dividend, divisor: exercici.divisor });
    pasActual = 0;
    renderitzar();
  };

  btnPas.addEventListener("click", ferPas);
  btnNou.addEventListener("click", ferNou);
  vincularTeclat(zona, ferPas, ferNou);
  renderitzar();
}
