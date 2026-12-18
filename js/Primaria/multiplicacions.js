/**
 * Multiplicacions amb portades (1, 2 o 3 xifres al multiplicador) — model lògic i vista interactiva
 * adaptats a iaDaina-web a partir de multiplicacio.py, diccionarimultiplicacio.py i grafics_multiplicacio.py.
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

export { netejarEinesOperacionsXifresCapcalera as netejarEinesMultiplicacionsCapcalera };

const NOMS_MULTIPLICADOR = ["unitats", "desenes", "centenes"];

function nomPosicio(idx) {
  return NOMS_POSICIO[idx] || `posició ${idx + 1}`;
}

function tePortades(x, multiplicador) {
  const xifresX = xifresDretaAEsquerra(x);
  for (const dm of xifresDretaAEsquerra(multiplicador)) {
    let portada = 0;
    for (const dx of xifresX) {
      const total = dx * dm + portada;
      if (total >= 10) return true;
      portada = Math.floor(total / 10);
    }
  }
  return false;
}

export function construirPassosMultiplicacio(x, multiplicador) {
  const xifresX = xifresDretaAEsquerra(x);
  const xifresM = xifresDretaAEsquerra(multiplicador);
  const nFiles = xifresM.length;

  const filesParcials = xifresM.map(() => []);
  const portadesSortida = xifresM.map(() => xifresX.map(() => 0));
  const passos = [];

  const instantania = (extra) => ({
    filesParcials: filesParcials.map((f) => [...f]),
    portadesSortida: portadesSortida.map((p) => [...p]),
    sumaParcial: null,
    portadesSuma: [],
    ...extra
  });

  xifresM.forEach((dm, idxFila) => {
    let portadaEntrant = 0;
    const nomM = NOMS_MULTIPLICADOR[idxFila] || `posició ${idxFila + 1}`;

    xifresX.forEach((dx, posX) => {
      const producteBase = dx * dm;
      const total = producteBase + portadaEntrant;
      const xifra = total % 10;
      const portadaNova = Math.floor(total / 10);

      filesParcials[idxFila].push(xifra);
      portadesSortida[idxFila][posX] = portadaNova;

      const final = portadaNova > 0 ? ` i ens emportem ${portadaNova}.` : ".";
      const explicacio =
        portadaEntrant > 0
          ? `Fila de les ${nomM} (multiplicant per ${dm}): fem ${dx} (${nomPosicio(posX)}) × ${dm} = ${producteBase}, hi sumem la portada ${portadaEntrant} → ${total}. Escrivim ${xifra}${final}`
          : `Fila de les ${nomM} (multiplicant per ${dm}): fem ${dx} (${nomPosicio(posX)}) × ${dm} = ${producteBase}. Escrivim ${xifra}${final}`;

      passos.push(
        instantania({
          tipus: "producte_xifra",
          idxFila,
          posX,
          dx,
          dm,
          producteBase,
          portadaEntrant,
          total,
          xifra,
          portadaNova,
          explicacio
        })
      );
      portadaEntrant = portadaNova;
    });

    if (portadaEntrant > 0) {
      filesParcials[idxFila].push(portadaEntrant);
      passos.push(
        instantania({
          tipus: "baixa_portada",
          idxFila,
          posX: xifresX.length,
          dm,
          portadaEntrant,
          total: portadaEntrant,
          xifra: portadaEntrant,
          portadaNova: 0,
          explicacio: `Fila de les ${nomM}: com que no queden més xifres a ${x}, baixem directament la portada ${portadaEntrant} i obtenim el producte parcial ${idxFila + 1}.`
        })
      );
    }
  });

  let resultatFinal;
  if (nFiles === 1) {
    resultatFinal = enter(filesParcials[0]);
  } else {
    const alineats = filesParcials.map((digits, idxFila) => [...Array(idxFila).fill(0), ...digits]);
    const maxLen = Math.max(...alineats.map((a) => a.length));
    alineats.forEach((a) => {
      while (a.length < maxLen) a.push(0);
    });

    const digitsSuma = [];
    const portadesSuma = Array(maxLen).fill(0);
    let portadaS = 0;

    for (let col = 0; col < maxLen; col++) {
      const sumands = alineats.map((a) => a[col]);
      const totalCol = sumands.reduce((a, b) => a + b, 0) + portadaS;
      const xifra = totalCol % 10;
      const portadaNova = Math.floor(totalCol / 10);
      digitsSuma.push(xifra);
      portadesSuma[col] = portadaNova;

      const detall = sumands.join(" + ");
      const final = portadaNova > 0 ? ` i ens emportem ${portadaNova}.` : ".";
      const explicacio =
        portadaS > 0
          ? `Suma final (${nomPosicio(col)}): sumem ${detall} més la portada ${portadaS} = ${totalCol}. Posem ${xifra}${final}`
          : `Suma final (${nomPosicio(col)}): sumem ${detall} = ${totalCol}. Posem ${xifra}${final}`;

      passos.push(
        instantania({
          tipus: "suma_final",
          posX: col,
          portadaEntrant: portadaS,
          total: totalCol,
          xifra,
          portadaNova,
          sumaParcial: [...digitsSuma],
          portadesSuma: [...portadesSuma],
          explicacio
        })
      );
      portadaS = portadaNova;
    }

    if (portadaS > 0) {
      digitsSuma.push(portadaS);
      passos.push(
        instantania({
          tipus: "suma_final",
          posX: maxLen,
          portadaEntrant: portadaS,
          total: portadaS,
          xifra: portadaS,
          portadaNova: 0,
          sumaParcial: [...digitsSuma],
          portadesSuma: [...portadesSuma],
          explicacio: `Suma final (${nomPosicio(maxLen)}): baixem la portada ${portadaS}.`
        })
      );
    }

    resultatFinal = x * multiplicador;
  }

  return { x, multiplicador, resultatFinal, passos };
}

export function generarExerciciMultiplicacio(xifresMultiplicador, ultim = null) {
  const min = 10 ** (xifresMultiplicador - 1);
  const max = 10 ** xifresMultiplicador - 1;

  for (let i = 0; i < 500; i++) {
    const x = nombreAleatori(1, 999);
    let mult = 0;
    for (let k = 0; k < xifresMultiplicador; k++) {
      mult = mult * 10 + nombreAleatori(1, 9);
    }
    if (mult < min || mult > max) continue;
    if (ultim && ultim.x === x && ultim.multiplicador === mult) continue;
    if (tePortades(x, mult)) {
      return { ...construirPassosMultiplicacio(x, mult), xifresMultiplicador };
    }
  }

  const mult = xifresMultiplicador === 1 ? 6 : xifresMultiplicador === 2 ? 34 : 126;
  return { ...construirPassosMultiplicacio(248, mult), xifresMultiplicador };
}

function construirVistaOperacio(exercici, pasActual) {
  const { x, multiplicador, passos, resultatFinal } = exercici;
  const pas = pasActual > 0 ? passos[pasActual - 1] : null;
  const completat = pasActual >= passos.length;
  const strX = String(x);
  const strM = String(multiplicador);
  const nFiles = strM.length;
  const nCols = Math.max(strX.length, strM.length, String(resultatFinal).length) + 1;

  const files = [];

  // Portades
  const cPortades = {};
  if (pas) {
    if (pas.tipus === "producte_xifra" || pas.tipus === "baixa_portada") {
      pas.portadesSortida[pas.idxFila].forEach((p, cIdx) => {
        if (p > 0 && (pas.tipus === "baixa_portada" || cIdx <= pas.posX)) {
          const colDesti = cIdx + 1;
          const actiu =
            pas.tipus === "producte_xifra" &&
            ((pas.portadaEntrant > 0 && colDesti === pas.posX) || colDesti === pas.posX + 1);
          cPortades[colDesti] = { t: `+${p}`, cls: actiu ? "op-portada op-portada-activa" : "op-portada" };
        }
      });
    } else if (pas.tipus === "suma_final") {
      pas.portadesSuma.forEach((p, cIdx) => {
        if (p > 0 && cIdx <= pas.posX) {
          const colDesti = cIdx + 1;
          const actiu =
            (pas.portadaEntrant > 0 && colDesti === pas.posX) ||
            (pas.portadaNova > 0 && colDesti === pas.posX + 1);
          cPortades[colDesti] = { t: `+${p}`, cls: actiu ? "op-portada op-portada-activa" : "op-portada" };
        }
      });
    }
  }
  files.push({ cels: cPortades, classe: "op-fila-portades" });

  // Multiplicand
  const cX = {};
  xifresDretaAEsquerra(x).forEach((d, col) => {
    const actiu = pas && pas.tipus === "producte_xifra" && pas.posX === col;
    cX[col] = { t: String(d), cls: actiu ? "op-actiu-blau" : "" };
  });
  files.push({ cels: cX });

  // Multiplicador
  const cM = {};
  xifresDretaAEsquerra(multiplicador).forEach((d, col) => {
    const actiu =
      pas && (pas.tipus === "producte_xifra" || pas.tipus === "baixa_portada") && pas.idxFila === col;
    cM[col] = { t: String(d), cls: actiu ? "op-actiu-lila" : "" };
  });
  files.push({ cels: cM, signe: "×" });
  files.push({ linia: true });

  // Productes parcials
  const parcials = pas ? pas.filesParcials : Array.from({ length: nFiles }, () => []);
  for (let idxF = 0; idxF < nFiles; idxF++) {
    const cels = {};
    for (let desp = 0; desp < idxF; desp++) cels[desp] = { t: "·", cls: "op-suau" };
    parcials[idxF].forEach((d, pos) => {
      const nou =
        pas &&
        (pas.tipus === "producte_xifra" || pas.tipus === "baixa_portada") &&
        pas.idxFila === idxF &&
        pos === parcials[idxF].length - 1;
      cels[idxF + pos] = { t: String(d), cls: nou ? "op-nou" : "" };
    });
    files.push({ cels, signe: nFiles > 1 && idxF === nFiles - 1 ? "+" : "" });
  }

  if (nFiles > 1) {
    files.push({ linia: true });
    const cS = {};
    const sumaParcial = pas && pas.sumaParcial ? pas.sumaParcial : [];
    sumaParcial.forEach((d, col) => {
      const nou = pas.tipus === "suma_final" && pas.posX === col;
      cS[col] = { t: String(d), cls: nou ? "op-nou" : "op-blau" };
    });
    files.push({ cels: cS });
  }

  return { html: graellaVertical(files, nCols), completat };
}

export function muntarMultiplicacions(context, contenidor) {
  const xifres = context && context.xifres ? context.xifres : 1;
  let exercici = generarExerciciMultiplicacio(xifres);
  let pasActual = 0;

  const { btnPas, btnNou } = muntarEinesCapcalera();

  contenidor.innerHTML = `
    <section class="panell-sumes-portades" aria-label="Activitat de Multiplicacions amb Portades">
      <div id="mult-contingut-dinamic" class="sumes-contingut-dinamic"></div>
    </section>
  `;
  const zona = contenidor.querySelector("#mult-contingut-dinamic");

  const renderitzar = () => {
    const { x, multiplicador, passos, resultatFinal } = exercici;
    const { html, completat } = construirVistaOperacio(exercici, pasActual);
    const pas = pasActual > 0 ? passos[pasActual - 1] : null;

    btnPas.disabled = completat;
    btnPas.textContent = completat ? "Completat" : "Següent pas";

    let explicacio;
    if (!pas) {
      explicacio = `Col·loquem el ${x} a dalt i el ${multiplicador} a baix. Prem "Següent pas" per començar a multiplicar de dreta a esquerra i veure com es formen i se sumen les portades.`;
    } else {
      explicacio = pas.explicacio;
      if (pas.tipus === "producte_xifra") {
        explicacio += ` Operació: ${pas.dx} × ${pas.dm} = ${pas.producteBase}`;
        if (pas.portadaEntrant > 0) explicacio += ` + portada (${pas.portadaEntrant}) = ${pas.total}`;
        explicacio += ".";
      }
    }
    if (completat) {
      explicacio = `${explicacio} Exercici completat! El resultat final de ${x} × ${multiplicador} és ${resultatFinal}.`;
    }

    zona.innerHTML = `
      <div class="op-targeta">
        ${completat ? confetiHtml() : ""}
        <div class="op-targeta-capcalera">
          <span class="op-targeta-titol">Calcula: ${x} × ${multiplicador}${completat ? ` = ${resultatFinal}` : ""}</span>
          <span class="op-targeta-pas ${completat ? "es-completat" : ""}">Pas ${pasActual} de ${passos.length}</span>
        </div>
        <div class="op-targeta-cos">
          <div class="op-columna-operacio">${html}</div>
          <div class="op-columna-explicacio">
            <h3 class="op-explicacio-titol">Explicació del pas:</h3>
            <p class="op-explicacio-text ${pas ? "" : "op-suau-text"}" role="status" aria-live="polite">${escapeHtml(explicacio)}</p>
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
    exercici = generarExerciciMultiplicacio(xifres, { x: exercici.x, multiplicador: exercici.multiplicador });
    pasActual = 0;
    renderitzar();
  };

  btnPas.addEventListener("click", ferPas);
  btnNou.addEventListener("click", ferNou);
  vincularTeclat(zona, ferPas, ferNou);
  renderitzar();
}
