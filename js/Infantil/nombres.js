/**
 * «Nombres» — Activitat de Matemàtiques d'Infantil (I3-I5) amb tres subactivitats:
 *
 *   1. Sil·labes: surt una imatge aleatòria amb la frase «Quantes sil·labes té?»,
 *      a sota un guió on queda el nombre resposta i, a sota del guió, 3 nombres
 *      entre els quals triar (funcionament semblant al de «Paraules»).
 *
 *   2. Anterior i Posterior: surt un nombre aleatori (dins de 2-8 perquè sempre
 *      tinguin anterior i posterior dins de l'1-9). A l'esquerra, un bloc de 9 cubs
 *      que l'infant ha de tocar tants cops com el nombre (es pinten de blau); a la
 *      dreta, una recta amb el nombre al mig i dues fletxes (anterior i posterior)
 *      on s'han d'arrossegar (o tocar) les targetes de nombres barrejades.
 *
 *   3. Descomposició: surt un nombre aleatori de l'1 al 9 amb la frase «Descomposa
 *      el nombre». De manera molt visual, dos plats on l'infant toca per posar-hi
 *      punts: plat + plat = nombre (p. ex. 3 = 2+1 o bé 3+0).
 *
 * Eines de la capçalera: «Nou exercici» (blau) i «Comprovar» (verd). Dreceres de
 * teclat: la tecla + genera un nou exercici i Intro comprova. En encertar surten
 * confeti i una cara feliç amb «Molt bé, ho has resolt molt bé»; en equivocar-se,
 * una cara trista amb «Tranquil, t'has equivocat, però torna-ho a intentar».
 */

import { escapeHtml, confetiHtml } from "../utilitats_activitats.js";
import { PARAULES } from "./paraules_dades.js";
import { IMATGES_SILLABES } from "./nombres_dades.js";

const MISENCRET = "Molt bé, ho has resolt molt bé";
const MISERROR = "Tranquil, t'has equivocat, però torna-ho a intentar";

/** Barreja una llista (Fisher-Yates) sense modificar l'original. */
function barrejar(llista) {
  const copia = llista.slice();
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/** Bossol genèric d'índexs: reparteix en ordre aleatori sense repetir l'últim. */
class Bossol {
  constructor(mida) {
    this.mida = mida;
    this.bossa = barrejar(Array.from({ length: mida }, (_, i) => i));
    this.ultimIndex = null;
  }

  seguent() {
    if (!this.bossa.length) {
      this.bossa = barrejar(Array.from({ length: this.mida }, (_, i) => i));
      if (this.bossa.length > 1 && this.bossa[0] === this.ultimIndex) {
        this.bossa.push(this.bossa.shift());
      }
    }
    const index = this.bossa.shift();
    this.ultimIndex = index;
    return index;
  }
}

/** Cara somrient (encert) o trista (error) que acompanya el missatge. */
function caraSvg(tipus) {
  if (tipus === "encert") {
    return `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="18" fill="#ffd54f" stroke="#e0a800" stroke-width="2.5"/>
      <circle cx="14" cy="16" r="2.4" fill="#3a3a3a"/>
      <circle cx="26" cy="16" r="2.4" fill="#3a3a3a"/>
      <path d="M12 23 q8 9 16 0" fill="none" stroke="#3a3a3a" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="9" cy="23" r="3" fill="#ffb84d" opacity="0.6"/>
      <circle cx="31" cy="23" r="3" fill="#ffb84d" opacity="0.6"/>
    </svg>`;
  }
  if (tipus === "error") {
    return `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="18" fill="#ffd54f" stroke="#e0a800" stroke-width="2.5"/>
      <circle cx="14" cy="16" r="2.4" fill="#3a3a3a"/>
      <circle cx="26" cy="16" r="2.4" fill="#3a3a3a"/>
      <path d="M12 27 q8 -7 16 0" fill="none" stroke="#3a3a3a" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M11 13 l6 -2" stroke="#3a3a3a" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M29 13 l-6 -2" stroke="#3a3a3a" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M14 20.5 q1.5 3 0 5 q-1.5 -2 0 -5 Z" fill="#7ec8f7" stroke="#4aa3e0" stroke-width="0.8"/>
    </svg>`;
  }
  return "";
}

/** Prepara la capçalera amb els botons «Nou exercici» (blau) i «Comprovar» (verd). */
function configurarEinesCapcalera() {
  const contenidorEines = document.getElementById("eines-nombres-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  document.body.classList.add("mode-nombres");

  if (contenidorEines) {
    contenidorEines.classList.remove("ocult");
    contenidorEines.innerHTML = `
      <div class="grup-eines-nombres">
        <button type="button" id="btn-nombres-nou" class="btn-eina-capcalera btn-eina-blau"
          title="Genera un nou exercici (tecla +)">Nou exercici</button>
        <button type="button" id="btn-nombres-comprovar" class="btn-eina-capcalera btn-eina-verd"
          title="Comprova si l'exercici està ben resolt (Intro)">Comprovar</button>
      </div>
    `;
  }
  if (accionsCapcalera) accionsCapcalera.classList.add("amb-eines-nombres");

  return contenidorEines || null;
}

/**
 * Dreceres de teclat comunes: Intro comprova i la tecla + genera un nou exercici.
 * Funcionen sempre, encara que el focus hagi quedat en un botó d'una opcio (després
 * de tocar una targeta o un cub): com que es fa `preventDefault()` a Intro, el
 * navegador no activa a més el botó enfocat, i la tecla + mai activa res per si sola.
 * `extres` permet dreceres pròpies de cada subactivitat (p. ex. els nombres al
 * teclat a «Sil·labes»).
 */
function afegirDreceresTeclat(contenidor, ferNou, ferComprovar, extres) {
  const gestionarTeclat = (esdeveniment) => {
    if (!document.body.contains(contenidor)) {
      document.removeEventListener("keydown", gestionarTeclat);
      return;
    }

    const tag = esdeveniment.target && esdeveniment.target.tagName
      ? esdeveniment.target.tagName.toLowerCase()
      : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (esdeveniment.ctrlKey || esdeveniment.metaKey || esdeveniment.altKey) return;

    if (esdeveniment.key === "+") {
      esdeveniment.preventDefault();
      ferNou();
      return;
    }

    if (esdeveniment.key === "Enter") {
      esdeveniment.preventDefault();
      ferComprovar();
      return;
    }

    if (typeof extres === "function") extres(esdeveniment);
  };

  document.addEventListener("keydown", gestionarTeclat);
}

function vincularBotonsCapcalera(contenidorEines, ferNou, ferComprovar) {
  const arrel = contenidorEines || document;
  const btnNou = arrel.querySelector("#btn-nombres-nou");
  const btnComprovar = arrel.querySelector("#btn-nombres-comprovar");
  if (btnNou) btnNou.addEventListener("click", ferNou);
  if (btnComprovar) btnComprovar.addEventListener("click", ferComprovar);
}

/** Missatge d'estat amb cara (encert/error) o sense (inici/avís). */
function pintarMissatgeComu(element, missatge) {
  const tipus = missatge && missatge.tipus ? ` tipus-${missatge.tipus}` : "";
  const text = missatge ? missatge.text : "";
  const cara = missatge && missatge.cara ? caraSvg(missatge.cara) : "";
  element.className = `missatge-nombres${tipus}`;
  element.innerHTML = `${cara}<span>${escapeHtml(text)}</span>`;
}

function treureConfeti(targeta) {
  const confeti = targeta.querySelector(".confeti-capa");
  if (confeti) confeti.remove();
}

function encertar(targeta, missatgeEl, partida) {
  partida.resolt = true;
  partida.missatge = { text: MISENCRET, tipus: "encert", cara: "encert" };
  if (!targeta.querySelector(".confeti-capa")) {
    targeta.insertAdjacentHTML("beforeend", confetiHtml());
  }
  pintarMissatgeComu(missatgeEl, partida.missatge);
}

function erratar(missatgeEl, partida) {
  partida.missatge = { text: MISERROR, tipus: "error", cara: "error" };
  pintarMissatgeComu(missatgeEl, partida.missatge);
}

function avisar(missatgeEl, partida, text) {
  partida.missatge = { text, tipus: "avis" };
  pintarMissatgeComu(missatgeEl, partida.missatge);
}

// ---------------------------------------------------------------------------
// Subactivitat «Sil·labes»
// ---------------------------------------------------------------------------

const MISSATGE_INICI_SILLABES = "Mira la imatge, compta les síl·labes i toca el nombre.";

/** El nombre correcte més dos de diferent, dins de l'1-5, tot barrejat. */
function crearOpcionsSilLabes(correcte) {
  const candidats = [1, 2, 3, 4, 5].filter((n) => n !== correcte);
  const distractors = barrejar(candidats).slice(0, 2);
  return barrejar([correcte, ...distractors]);
}

function crearPartidaSillabes(bossol) {
  const dada = IMATGES_SILLABES[bossol.seguent()];
  const paraula = PARAULES.find((p) => p.id === dada.id);
  return {
    paraula,
    sil_labes: dada.sil_labes,
    opcions: crearOpcionsSilLabes(dada.sil_labes),
    resposta: null,
    resolt: false,
    missatge: { text: MISSATGE_INICI_SILLABES, tipus: "inici" }
  };
}

function muntarSillabes(contenidor, contenidorEines) {
  const targeta = document.createElement("div");
  targeta.className = "targeta-nombres targeta-sillabes";
  targeta.id = "targeta-nombres";
  targeta.innerHTML = `
    <div class="missatge-nombres" id="nombres-missatge" aria-live="polite"></div>
    <h2 class="titol-subactivitat">Quantes sil·labes té?</h2>
    <div class="imatge-nombres" id="sillabes-imatge"></div>
    <div class="zona-resposta-sillabes">
      <button type="button" class="guio-sillabes" id="sillabes-guio"
        aria-label="Guió de la resposta: toca'l per esborrar el nombre" title="Resposta"></button>
    </div>
    <div class="opcions-nombres" id="sillabes-opcions" role="group" aria-label="Nombres per triar"></div>
  `;
  contenidor.innerHTML = "";
  contenidor.appendChild(targeta);

  const missatgeEl = targeta.querySelector("#nombres-missatge");
  const imatge = targeta.querySelector("#sillabes-imatge");
  const guio = targeta.querySelector("#sillabes-guio");
  const opcionsEl = targeta.querySelector("#sillabes-opcions");

  const bossol = new Bossol(IMATGES_SILLABES.length);
  let partida = crearPartidaSillabes(bossol);

  const pintarImatge = () => {
    imatge.innerHTML = partida.paraula.svg;
  };

  const pintarGuio = () => {
    guio.className = `guio-sillabes${partida.resposta !== null ? " omplert" : ""}${partida.resolt ? " resolt" : ""}`;
    guio.textContent = partida.resposta !== null ? String(partida.resposta) : "";
  };

  const pintarOpcions = () => {
    opcionsEl.innerHTML = partida.opcions
      .map((valor) => {
        const deshabilitat = partida.resolt;
        return `<button type="button" class="nombre-opcio${partida.resposta === valor ? " triat" : ""}" data-valor="${valor}" aria-label="Nombre ${valor}"${deshabilitat ? " disabled" : ""}>${valor}</button>`;
      })
      .join("");
  };

  const pintarTot = () => {
    pintarImatge();
    pintarGuio();
    pintarOpcions();
    pintarMissatgeComu(missatgeEl, partida.missatge);
  };

  const triarNombre = (valor) => {
    if (!partida || partida.resolt) return;
    if (!partida.opcions.includes(valor)) return;
    partida.resposta = valor;
    partida.missatge = { text: MISSATGE_INICI_SILLABES, tipus: "inici" };
    pintarGuio();
    pintarOpcions();
    pintarMissatgeComu(missatgeEl, partida.missatge);
  };

  const esborrarResposta = () => {
    if (!partida || partida.resolt) return;
    partida.resposta = null;
    partida.missatge = { text: MISSATGE_INICI_SILLABES, tipus: "inici" };
    pintarGuio();
    pintarOpcions();
    pintarMissatgeComu(missatgeEl, partida.missatge);
  };

  const comprovar = () => {
    if (!partida) return;

    if (partida.resolt) {
      pintarMissatgeComu(missatgeEl, { text: MISENCRET, tipus: "encert", cara: "encert" });
      return;
    }

    if (partida.resposta === null) {
      avisar(missatgeEl, partida, "Toca un nombre per posar-lo al guió.");
      guio.classList.add("avisa");
      setTimeout(() => guio.classList.remove("avisa"), 900);
      return;
    }

    if (partida.resposta === partida.sil_labes) {
      encertar(targeta, missatgeEl, partida);
      pintarGuio();
      pintarOpcions();
    } else {
      erratar(missatgeEl, partida);
      guio.classList.add("tremola");
      setTimeout(() => guio.classList.remove("tremola"), 650);
    }
  };

  const nouExercici = () => {
    treureConfeti(targeta);
    partida = crearPartidaSillabes(bossol);
    pintarTot();
  };

  opcionsEl.addEventListener("click", (esdeveniment) => {
    const boto = esdeveniment.target.closest(".nombre-opcio");
    if (boto) triarNombre(Number(boto.dataset.valor));
  });

  guio.addEventListener("click", esborrarResposta);

  vincularBotonsCapcalera(contenidorEines, nouExercici, comprovar);
  afegirDreceresTeclat(contenidor, nouExercici, comprovar, (esdeveniment) => {
    // Al teclat, els nombres de l'1 al 9 trien directament la resposta.
    if (/^[1-9]$/.test(esdeveniment.key)) {
      esdeveniment.preventDefault();
      triarNombre(Number(esdeveniment.key));
    }
  });

  pintarTot();
}

// ---------------------------------------------------------------------------
// Subactivitat «Anterior i Posterior»
// ---------------------------------------------------------------------------

const MISSATGE_INICI_AP =
  "Toca tants cubs com el nombre i posa a la recta el nombre anterior i el posterior.";

function crearTargetesAP(n) {
  const correctes = [n - 1, n + 1];
  const pool = Array.from({ length: 9 }, (_, i) => i + 1).filter(
    (v) => v !== n && v !== n - 1 && v !== n + 1
  );
  const distractors = barrejar(pool).slice(0, 2);
  const valors = barrejar([...correctes, ...distractors]);
  return valors.map((valor, index) => ({ id: index, valor, usada: false }));
}

function crearPartidaAP() {
  const n = Math.floor(Math.random() * 7) + 2; // 2..8: sempre dins de l'1-9
  return {
    n,
    cubs: Array.from({ length: 9 }, () => false),
    caselles: { anterior: null, posterior: null },
    targetes: crearTargetesAP(n),
    seleccionada: null,
    resolt: false,
    missatge: { text: MISSATGE_INICI_AP, tipus: "inici" }
  };
}

function fletxaSvg(costat) {
  const cami = costat === "anterior"
    ? `<path d="M38 11 H10" /><path d="M17 4 L9 11 L17 18" />`
    : `<path d="M6 11 H34" /><path d="M27 4 L35 11 L27 18" />`;
  return `<svg class="fletxa-casella" viewBox="0 0 44 22" aria-hidden="true" focusable="false">
    <g fill="none" stroke="#7f5fd0" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${cami}</g>
  </svg>`;
}

function muntarAnteriorPosterior(contenidor, contenidorEines) {
  contenidor.innerHTML = `
    <section class="zona-nombres" aria-label="Subactivitat Anterior i Posterior d'Infantil">
      <div class="targeta-nombres targeta-ap" id="targeta-nombres">
        <div class="missatge-nombres" id="nombres-missatge" aria-live="polite"></div>
        <div class="columnes-ap">
          <div class="columna-ap columna-cubs">
            <div class="nombre-gran" id="ap-nombre" aria-live="polite"></div>
            <div class="graella-cubs" id="ap-cubs" role="group" aria-label="Cubs per pintar"></div>
            <div class="comptador-cubs" id="ap-comptador"></div>
          </div>
          <div class="columna-ap columna-recta">
            <div class="recta-ap">
              <div class="recta-marques" id="ap-recta">
                <div class="grup-casella">
                  ${fletxaSvg("anterior")}
                  <button type="button" class="casella-recta" data-costat="anterior"
                    aria-label="Casella del nombre anterior"></button>
                </div>
                <div class="grup-casella grup-centre">
                  <span class="fletxa-fantasma" aria-hidden="true"></span>
                  <div class="nombre-recta" id="ap-nombre-recta"></div>
                </div>
                <div class="grup-casella">
                  ${fletxaSvg("posterior")}
                  <button type="button" class="casella-recta" data-costat="posterior"
                    aria-label="Casella del nombre posterior"></button>
                </div>
              </div>
            </div>
            <div class="banc-targetes" id="ap-banc" role="group" aria-label="Targetes de nombres barrejades"></div>
          </div>
        </div>
      </div>
    </section>
  `;

  const targeta = contenidor.querySelector("#targeta-nombres");
  const missatgeEl = contenidor.querySelector("#nombres-missatge");
  const nombreGran = contenidor.querySelector("#ap-nombre");
  const graellaCubs = contenidor.querySelector("#ap-cubs");
  const comptadorCubs = contenidor.querySelector("#ap-comptador");
  const nombreRecta = contenidor.querySelector("#ap-nombre-recta");
  const recta = contenidor.querySelector("#ap-recta");
  const banc = contenidor.querySelector("#ap-banc");

  let partida = crearPartidaAP();

  const cubsPintats = () => partida.cubs.filter(Boolean).length;

  const pintarNombre = () => {
    nombreGran.textContent = String(partida.n);
    nombreRecta.textContent = String(partida.n);
  };

  const pintarCubs = () => {
    graellaCubs.innerHTML = partida.cubs
      .map((pintat, index) => {
        const deshabilitat = partida.resolt;
        return `<button type="button" class="cub${pintat ? " pintat" : ""}" data-cub="${index}" aria-label="Cub ${index + 1}${pintat ? " pintat" : ""}"${deshabilitat ? " disabled" : ""}></button>`;
      })
      .join("");
    comptadorCubs.textContent = `${cubsPintats()} de ${partida.n} cubs`;
    comptadorCubs.className = `comptador-cubs${cubsPintats() === partida.n ? " complet" : ""}`;
  };

  const pintarRecta = () => {
    for (const costat of ["anterior", "posterior"]) {
      const casella = recta.querySelector(`[data-costat="${costat}"]`);
      const valor = partida.caselles[costat];
      casella.className = `casella-recta${valor !== null ? " omplerta" : ""}`;
      casella.textContent = valor !== null ? String(valor) : "";
    }
  };

  const pintarBanc = () => {
    banc.innerHTML = partida.targetes
      .filter((t) => !t.usada)
      .map((t) => `<button type="button" class="targeta-nombre${partida.seleccionada === t.id ? " seleccionada" : ""}" draggable="true" data-targeta="${t.id}" aria-label="Targeta del nombre ${t.valor}">${t.valor}</button>`)
      .join("");
  };

  const pintarTot = () => {
    pintarNombre();
    pintarCubs();
    pintarRecta();
    pintarBanc();
    pintarMissatgeComu(missatgeEl, partida.missatge);
  };

  const alternarCub = (index) => {
    if (!partida || partida.resolt) return;
    partida.cubs[index] = !partida.cubs[index];
    partida.missatge = { text: MISSATGE_INICI_AP, tipus: "inici" };
    pintarCubs();
    pintarMissatgeComu(missatgeEl, partida.missatge);
  };

  const colocarTargeta = (costat, idTargeta) => {
    if (!partida || partida.resolt) return;
    const targetaTriada = partida.targetes.find((t) => t.id === idTargeta);
    if (!targetaTriada || targetaTriada.usada) return;

    // Si la casella ja tenia targeta, es torna al banc.
    const valorAntic = partida.caselles[costat];
    if (valorAntic !== null) {
      const vella = partida.targetes.find((t) => t.valor === valorAntic && t.usada);
      if (vella) vella.usada = false;
    }

    targetaTriada.usada = true;
    partida.caselles[costat] = targetaTriada.valor;
    partida.seleccionada = null;
    partida.missatge = { text: MISSATGE_INICI_AP, tipus: "inici" };
    pintarRecta();
    pintarBanc();
    pintarMissatgeComu(missatgeEl, partida.missatge);
  };

  const treureTargeta = (costat) => {
    if (!partida || partida.resolt) return;
    const valor = partida.caselles[costat];
    if (valor === null) return;
    const t = partida.targetes.find((card) => card.valor === valor && card.usada);
    if (t) t.usada = false;
    partida.caselles[costat] = null;
    partida.missatge = { text: MISSATGE_INICI_AP, tipus: "inici" };
    pintarRecta();
    pintarBanc();
    pintarMissatgeComu(missatgeEl, partida.missatge);
  };

  const comprovar = () => {
    if (!partida) return;

    if (partida.resolt) {
      pintarMissatgeComu(missatgeEl, { text: MISENCRET, tipus: "encert", cara: "encert" });
      return;
    }

    if (partida.caselles.anterior === null || partida.caselles.posterior === null) {
      avisar(missatgeEl, partida, "Falta posar un nombre a la recta: arrossega o toca les targetes.");
      recta.classList.add("avisa");
      setTimeout(() => recta.classList.remove("avisa"), 900);
      return;
    }

    const cubesCorrectes = cubsPintats() === partida.n;
    const rectaCorrecta =
      partida.caselles.anterior === partida.n - 1 &&
      partida.caselles.posterior === partida.n + 1;

    if (cubesCorrectes && rectaCorrecta) {
      encertar(targeta, missatgeEl, partida);
      pintarCubs();
      pintarRecta();
      pintarBanc();
    } else {
      erratar(missatgeEl, partida);
      if (!rectaCorrecta) {
        recta.classList.add("tremola");
        setTimeout(() => recta.classList.remove("tremola"), 650);
      }
      if (!cubesCorrectes) {
        graellaCubs.classList.add("tremola");
        setTimeout(() => graellaCubs.classList.remove("tremola"), 650);
      }
    }
  };

  const nouExercici = () => {
    treureConfeti(targeta);
    partida = crearPartidaAP();
    pintarTot();
  };

  // --- Interaccions ------------------------------------------------------

  graellaCubs.addEventListener("click", (esdeveniment) => {
    const cub = esdeveniment.target.closest(".cub");
    if (cub) alternarCub(Number(cub.dataset.cub));
  });

  banc.addEventListener("click", (esdeveniment) => {
    const boto = esdeveniment.target.closest(".targeta-nombre");
    if (!boto) return;
    const id = Number(boto.dataset.targeta);
    // Tocar una targeta la selecciona (i la deselecciona si ja ho estava).
    partida.seleccionada = partida.seleccionada === id ? null : id;
    pintarBanc();
  });

  recta.addEventListener("click", (esdeveniment) => {
    const casella = esdeveniment.target.closest(".casella-recta");
    if (!casella) return;
    const costat = casella.dataset.costat;
    if (partida.caselles[costat] !== null) {
      treureTargeta(costat);
      return;
    }
    if (partida.seleccionada !== null) {
      colocarTargeta(costat, partida.seleccionada);
      return;
    }
    avisar(missatgeEl, partida, "Primer toca una targeta de nombre de sota.");
  });

  // Arrossegar i deixar anar (ratolí / pissarra), a més de tocar.
  banc.addEventListener("dragstart", (esdeveniment) => {
    const boto = esdeveniment.target.closest(".targeta-nombre");
    if (!boto) return;
    esdeveniment.dataTransfer.setData("text/plain", boto.dataset.targeta);
    esdeveniment.dataTransfer.effectAllowed = "move";
    boto.classList.add("arrossegant");
  });

  banc.addEventListener("dragend", (esdeveniment) => {
    const boto = esdeveniment.target.closest(".targeta-nombre");
    if (boto) boto.classList.remove("arrossegant");
  });

  recta.addEventListener("dragover", (esdeveniment) => {
    const casella = esdeveniment.target.closest(".casella-recta");
    if (!casella) return;
    esdeveniment.preventDefault();
    esdeveniment.dataTransfer.dropEffect = "move";
    casella.classList.add("sobre");
  });

  recta.addEventListener("dragleave", (esdeveniment) => {
    const casella = esdeveniment.target.closest(".casella-recta");
    if (casella) casella.classList.remove("sobre");
  });

  recta.addEventListener("drop", (esdeveniment) => {
    const casella = esdeveniment.target.closest(".casella-recta");
    if (!casella) return;
    esdeveniment.preventDefault();
    casella.classList.remove("sobre");
    const id = Number(esdeveniment.dataTransfer.getData("text/plain"));
    if (!Number.isNaN(id)) colocarTargeta(casella.dataset.costat, id);
  });

  vincularBotonsCapcalera(contenidorEines, nouExercici, comprovar);
  afegirDreceresTeclat(contenidor, nouExercici, comprovar);

  pintarTot();
}

// ---------------------------------------------------------------------------
// Subactivitat «Descomposició»
// ---------------------------------------------------------------------------

const MISSATGE_INICI_DESC =
  "Toca una placa per posar-hi punts: els punts de les dues plaques han de sumar el nombre.";

const MAX_PUNTS_PLACA = 9;

function crearPartidaDescomposicio() {
  const n = Math.floor(Math.random() * 9) + 1; // 1..9
  return {
    n,
    plats: { a: 0, b: 0 },
    resolt: false,
    missatge: { text: MISSATGE_INICI_DESC, tipus: "inici" }
  };
}

function muntarDescomposicio(contenidor, contenidorEines) {
  contenidor.innerHTML = `
    <section class="zona-nombres" aria-label="Subactivitat Descomposició d'Infantil">
      <div class="targeta-nombres targeta-desc" id="targeta-nombres">
        <div class="missatge-nombres" id="nombres-missatge" aria-live="polite"></div>
        <h2 class="titol-subactivitat">Descomposa el nombre</h2>
        <div class="equacio-desc">
          <div class="amb-placa">
            <button type="button" class="plat-desc plat-a" data-plat="a"
              aria-label="Placa 1: toca per afegir-hi un punt, toca un punt per treure'l">
              <span class="cercles-plat" data-cercles="a"></span>
            </button>
            <div class="comptador-plat" data-comptador="a">0</div>
          </div>
          <span class="operador-desc" aria-hidden="true">+</span>
          <div class="amb-placa">
            <button type="button" class="plat-desc plat-b" data-plat="b"
              aria-label="Placa 2: toca per afegir-hi un punt, toca un punt per treure'l">
              <span class="cercles-plat" data-cercles="b"></span>
            </button>
            <div class="comptador-plat" data-comptador="b">0</div>
          </div>
          <span class="operador-desc" aria-hidden="true">=</span>
          <div class="nombre-desc" id="desc-nombre" aria-live="polite"></div>
        </div>
      </div>
    </section>
  `;

  const targeta = contenidor.querySelector("#targeta-nombres");
  const missatgeEl = contenidor.querySelector("#nombres-missatge");
  const nombreDesc = contenidor.querySelector("#desc-nombre");

  let partida = crearPartidaDescomposicio();

  const pintarPlaca = (plat) => {
    const quant = partida.plats[plat];
    const cerclesEl = targeta.querySelector(`[data-cercles="${plat}"]`);
    let html = "";
    for (let i = 0; i < quant; i += 1) {
      html += `<span class="cercle-desc cercle-${plat}" data-punt="${i}" role="button" tabindex="-1" aria-label="Treure aquest punt"></span>`;
    }
    if (quant === 0) {
      html += `<span class="plat-buit" aria-hidden="true"></span>`;
    }
    cerclesEl.innerHTML = html;

    const comptador = targeta.querySelector(`[data-comptador="${plat}"]`);
    comptador.textContent = String(quant);
    comptador.className = `comptador-plat${quant > partida.n ? " sobra" : ""}`;
  };

  const pintarTot = () => {
    nombreDesc.textContent = String(partida.n);
    pintarPlaca("a");
    pintarPlaca("b");
    pintarMissatgeComu(missatgeEl, partida.missatge);
  };

  const afegirPunt = (plat) => {
    if (!partida || partida.resolt) return;
    if (partida.plats[plat] >= MAX_PUNTS_PLACA) return;
    partida.plats[plat] += 1;
    partida.missatge = { text: MISSATGE_INICI_DESC, tipus: "inici" };
    pintarPlaca(plat);
    pintarMissatgeComu(missatgeEl, partida.missatge);
  };

  const treurePunt = (plat, index) => {
    if (!partida || partida.resolt) return;
    if (partida.plats[plat] === 0) return;
    // Els punts són indistinguibles entre ells: en treure un, se n'elimina l'últim.
    partida.plats[plat] -= 1;
    partida.missatge = { text: MISSATGE_INICI_DESC, tipus: "inici" };
    pintarPlaca(plat);
    pintarMissatgeComu(missatgeEl, partida.missatge);
  };

  const comprovar = () => {
    if (!partida) return;

    if (partida.resolt) {
      pintarMissatgeComu(missatgeEl, { text: MISENCRET, tipus: "encert", cara: "encert" });
      return;
    }

    const total = partida.plats.a + partida.plats.b;

    if (total === 0) {
      avisar(missatgeEl, partida, "Toca les plaques per posar-hi punts.");
      targeta.querySelector(".equacio-desc").classList.add("avisa");
      setTimeout(() => targeta.querySelector(".equacio-desc").classList.remove("avisa"), 900);
      return;
    }

    if (total === partida.n) {
      encertar(targeta, missatgeEl, partida);
      pintarPlaca("a");
      pintarPlaca("b");
    } else {
      erratar(missatgeEl, partida);
      const equacio = targeta.querySelector(".equacio-desc");
      equacio.classList.add("tremola");
      setTimeout(() => equacio.classList.remove("tremola"), 650);
    }
  };

  const nouExercici = () => {
    treureConfeti(targeta);
    partida = crearPartidaDescomposicio();
    pintarTot();
  };

  targeta.addEventListener("click", (esdeveniment) => {
    const punt = esdeveniment.target.closest(".cercle-desc");
    if (punt) {
      const plat = punt.classList.contains("cercle-a") ? "a" : "b";
      treurePunt(plat, Number(punt.dataset.punt));
      return;
    }
    const plat = esdeveniment.target.closest(".plat-desc");
    if (plat) afegirPunt(plat.dataset.plat);
  });

  vincularBotonsCapcalera(contenidorEines, nouExercici, comprovar);
  afegirDreceresTeclat(contenidor, nouExercici, comprovar);

  pintarTot();
}

// ---------------------------------------------------------------------------
// Punt d'entrada: tria la subactivitat segons el demoTipus resolt pel catàleg
// ---------------------------------------------------------------------------

export function muntarNombres(context, contenidor) {
  const tipus = context && context.exercici ? context.exercici.demoTipus : "";
  const contenidorEines = configurarEinesCapcalera();

  if (tipus === "nombres-sillabes") {
    muntarSillabes(contenidor, contenidorEines);
  } else if (tipus === "nombres-anterior-posterior") {
    muntarAnteriorPosterior(contenidor, contenidorEines);
  } else if (tipus === "nombres-descomposicio") {
    muntarDescomposicio(contenidor, contenidorEines);
  }
}
