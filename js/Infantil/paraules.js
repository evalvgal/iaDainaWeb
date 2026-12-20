/**
 * «Paraules» — Activitat d'Infantil (I3-I5).
 *
 * Surt una imatge aleatòria i, a sota, tantes ratlles com lletres té la paraula. Les
 * lletres apareixen desordenades: en prémer-ne una es col·loca directament a la primera
 * ratlla lliura, i cal triar-les en l'ordre correcte perquè la paraula quedi bé.
 *
 * Eines de la capçalera, a l'esquerra de «Pantalla completa» i «Reiniciar selecció»:
 *   - Paraula nova (blau): genera una imatge nova amb la paraula que li correspon.
 *   - Comprovar paraula (verd clar): comprova si la paraula escrita és correcta.
 *
 * Interaccions addicionals: tocar una lletra ja col·locada la torna al banc (així es poden
 * corregir errors) i el teclat també serveix per posar lletres, esborrar-les (Retrocés) i
 * comprovar (Intro).
 */

import { escapeHtml, confetiHtml } from "../utilitats_activitats.js";
import { PARAULES } from "./paraules_dades.js";

const MISSATGE_INICI = "Mira la imatge i toca les lletres en ordre per escriure la paraula.";
const MISSATGE_FALTEN = "Encara falten lletres per omplir totes les ratlles.";
const MISSATGE_GAIRE = "Gairebé! Toca les lletres vermelles i torna-ho a provar.";

/** Barreja una llista (Fisher-Yates) sense modificar l'original. */
function barrejar(llista) {
  const copia = llista.slice();
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/**
 * Ordre de les lletres del banc: sempre barrejat i mai igual a la paraula correcta,
 * perquè l'exercici no quedi resolt sense fer res.
 */
function ordreLletres(lletres) {
  const correcte = lletres.join("");
  for (let intent = 0; intent < 10; intent += 1) {
    const barrejat = barrejar(lletres);
    if (barrejat.join("") !== correcte) return barrejat;
  }
  const provisional = lletres.slice();
  if (provisional.length > 1) {
    [provisional[0], provisional[1]] = [provisional[1], provisional[0]];
  }
  return provisional;
}

/**
 * Bossol de paraules: les va repartint en ordre aleatori i, quan s'acaben, les torna
 * a barrejar sense repetir immediatament l'última que ha sortit.
 */
class BossolParaules {
  constructor() {
    this.bossa = barrejar(PARAULES.map((_, index) => index));
    this.ultimIndex = null;
  }

  seguent() {
    if (!this.bossa.length) {
      this.bossa = barrejar(PARAULES.map((_, index) => index));
      if (this.bossa.length > 1 && this.bossa[0] === this.ultimIndex) {
        this.bossa.push(this.bossa.shift());
      }
    }
    const index = this.bossa.shift();
    this.ultimIndex = index;
    return index;
  }
}

function crearPartida(index) {
  const paraula = PARAULES[index];
  const lletres = Array.from(paraula.paraula);
  return {
    index,
    paraula,
    lletres,
    banc: ordreLletres(lletres).map((lletra) => ({ lletra, usada: false })),
    slots: lletres.map(() => null),
    marques: lletres.map(() => ""),
    resolt: false,
    missatge: { text: MISSATGE_INICI, tipus: "inici" }
  };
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

export function muntarParaules(_context, contenidor) {
  const contenidorEines = document.getElementById("eines-paraules-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  document.body.classList.add("mode-paraules");

  if (contenidorEines) {
    contenidorEines.classList.remove("ocult");
    contenidorEines.innerHTML = `
      <div class="grup-eines-paraules">
        <button type="button" id="btn-paraula-nova" class="btn-eina-capcalera btn-eina-blau"
          title="Genera una imatge nova amb la paraula que li correspon">Paraula nova</button>
        <button type="button" id="btn-comprovar-paraula" class="btn-eina-capcalera btn-eina-verd"
          title="Comprova si has escrit la paraula correctament">Comprovar paraula</button>
      </div>
    `;
  }
  if (accionsCapcalera) accionsCapcalera.classList.add("amb-eines-paraules");

  contenidor.innerHTML = `
    <section class="zona-paraules" aria-label="Activitat de paraules d'Infantil">
      <div class="targeta-paraules" id="targeta-paraules">
        <div class="missatge-paraula" id="paraula-missatge" aria-live="polite"></div>
        <div class="imatge-paraula" id="paraula-imatge"></div>
        <div class="ratlles-paraula" id="paraula-ratlles" role="group" aria-label="Ratlles de la paraula"></div>
        <div class="banc-lletres" id="paraula-banc" role="group" aria-label="Lletres desordenades"></div>
      </div>
    </section>
  `;

  const targeta = contenidor.querySelector("#targeta-paraules");
  const imatge = contenidor.querySelector("#paraula-imatge");
  const ratlles = contenidor.querySelector("#paraula-ratlles");
  const banc = contenidor.querySelector("#paraula-banc");
  const missatgeEl = contenidor.querySelector("#paraula-missatge");

  const arrelEines = contenidorEines || contenidor;
  const btnParaulaNova = arrelEines.querySelector("#btn-paraula-nova");
  const btnComprovar = arrelEines.querySelector("#btn-comprovar-paraula");

  const bossol = new BossolParaules();
  let partida = crearPartida(bossol.seguent());

  const pintarImatge = () => {
    imatge.innerHTML = partida.paraula.svg;
  };

  const pintarRatlles = () => {
    ratlles.innerHTML = partida.slots
      .map((slot, posicio) => {
        const marca = partida.marques[posicio];
        const classes = ["ratlla-paraula", slot ? "ocupada" : "buida", marca].filter(Boolean).join(" ");
        const descripcio = `Posició ${posicio + 1}: ${slot ? slot.lletra : "buida"}`;
        const deshabilitada = !slot || partida.resolt;
        return `<button type="button" class="${classes}" data-posicio="${posicio}" aria-label="${descripcio}"${deshabilitada ? " disabled" : ""}>${slot ? escapeHtml(slot.lletra) : ""}</button>`;
      })
      .join("");
  };

  const pintarBanc = () => {
    banc.innerHTML = partida.banc
      .map((tile, index) => {
        const deshabilitada = tile.usada || partida.resolt;
        return `<button type="button" class="lletra-banc${tile.usada ? " usada" : ""}" data-tile="${index}"${deshabilitada ? " disabled" : ""} aria-label="Lletra ${escapeHtml(tile.lletra)}">${escapeHtml(tile.lletra)}</button>`;
      })
      .join("");
  };

  const pintarMissatge = () => {
    const missatge = partida.missatge;
    const tipus = missatge && missatge.tipus ? ` tipus-${missatge.tipus}` : "";
    const text = missatge ? missatge.text : "";
    const cara = missatge && missatge.cara ? caraSvg(missatge.cara) : "";
    missatgeEl.className = `missatge-paraula${tipus}`;
    missatgeEl.innerHTML = `${cara}<span>${escapeHtml(text)}</span>`;
  };

  const pintarTot = () => {
    pintarImatge();
    pintarRatlles();
    pintarBanc();
    pintarMissatge();
  };

  /** Petita animació d'entrada de la lletra que s'acaba de posar. */
  const animarPosicio = (posicio) => {
    const boto = ratlles.querySelector(`[data-posicio="${posicio}"]`);
    if (!boto) return;
    boto.classList.add("acabada-de-posar");
    setTimeout(() => boto.classList.remove("acabada-de-posar"), 320);
  };

  const posarLletra = (indexTile) => {
    if (!partida || partida.resolt) return;
    const tile = partida.banc[indexTile];
    if (!tile || tile.usada) return;

    const posicio = partida.slots.findIndex((slot) => slot === null);
    if (posicio === -1) {
      partida.missatge = {
        text: "Ja has posat totes les lletres. Comprova la paraula!",
        tipus: "avis"
      };
      pintarMissatge();
      return;
    }

    tile.usada = true;
    partida.slots[posicio] = { tile: indexTile, lletra: tile.lletra };
    partida.marques = partida.lletres.map(() => "");
    partida.missatge = { text: MISSATGE_INICI, tipus: "inici" };
    pintarRatlles();
    pintarBanc();
    pintarMissatge();
    animarPosicio(posicio);
  };

  const treureLletra = (posicio) => {
    if (!partida || partida.resolt) return;
    const slot = partida.slots[posicio];
    if (!slot) return;

    partida.banc[slot.tile].usada = false;
    partida.slots[posicio] = null;
    partida.marques = partida.lletres.map(() => "");
    partida.missatge = { text: MISSATGE_INICI, tipus: "inici" };
    pintarRatlles();
    pintarBanc();
    pintarMissatge();
  };

  const treureUltima = () => {
    for (let posicio = partida.slots.length - 1; posicio >= 0; posicio -= 1) {
      if (partida.slots[posicio]) {
        treureLletra(posicio);
        return;
      }
    }
  };

  const comprovar = () => {
    if (!partida) return;

    if (partida.resolt) {
      partida.missatge = {
        text: `Molt bé! Has escrit ${partida.paraula.paraula}.`,
        tipus: "encert",
        cara: "encert"
      };
      pintarMissatge();
      return;
    }

    if (partida.slots.some((slot) => slot === null)) {
      partida.marques = partida.lletres.map(() => "");
      partida.missatge = { text: MISSATGE_FALTEN, tipus: "avis" };
      pintarRatlles();
      pintarMissatge();
      for (const boto of ratlles.querySelectorAll(".ratlla-paraula")) {
        boto.classList.add("avisa-buida");
      }
      setTimeout(() => {
        for (const boto of ratlles.querySelectorAll(".ratlla-paraula")) {
          boto.classList.remove("avisa-buida");
        }
      }, 900);
      return;
    }

    const marques = partida.slots.map(
      (slot, posicio) => (slot.lletra === partida.lletres[posicio] ? "encert" : "error")
    );
    partida.marques = marques;

    if (marques.every((marca) => marca === "encert")) {
      partida.resolt = true;
      partida.missatge = {
        text: `Molt bé! Has escrit ${partida.paraula.paraula}.`,
        tipus: "encert",
        cara: "encert"
      };
      if (!targeta.querySelector(".confeti-capa")) {
        targeta.insertAdjacentHTML("beforeend", confetiHtml());
      }
    } else {
      partida.missatge = { text: MISSATGE_GAIRE, tipus: "error", cara: "error" };
    }

    pintarRatlles();
    pintarBanc();
    pintarMissatge();

    if (!partida.resolt) {
      for (const boto of ratlles.querySelectorAll(".ratlla-paraula.error")) {
        boto.classList.add("tremola");
      }
      setTimeout(() => {
        for (const boto of ratlles.querySelectorAll(".ratlla-paraula")) {
          boto.classList.remove("tremola");
        }
      }, 650);
    }
  };

  const paraulaNova = () => {
    const confeti = targeta.querySelector(".confeti-capa");
    if (confeti) confeti.remove();
    partida = crearPartida(bossol.seguent());
    pintarTot();
  };

  // --- Esdeveniments ------------------------------------------------------

  banc.addEventListener("click", (esdeveniment) => {
    const boto = esdeveniment.target.closest(".lletra-banc");
    if (!boto) return;
    posarLletra(Number(boto.dataset.tile));
  });

  ratlles.addEventListener("click", (esdeveniment) => {
    const boto = esdeveniment.target.closest(".ratlla-paraula");
    if (!boto) return;
    treureLletra(Number(boto.dataset.posicio));
  });

  if (btnParaulaNova) btnParaulaNova.addEventListener("click", paraulaNova);
  if (btnComprovar) btnComprovar.addEventListener("click", comprovar);

  /**
   * Dreceres de teclat: una lletra la posa a la ratlla següent, Retrocés treu l'última
   * lletra posada i Intro comprova la paraula. La tecla + (amb Majús o del teclat
   * numèric) és una drecera del docent: genera una paraula nova, igual que el botó
   * «Paraula nova». Si el focus és en un botó propi, es deixa que el teclat l'activi
   * normalment.
   */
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

    const esBotoPropi = esdeveniment.target.closest
      ? esdeveniment.target.closest(".lletra-banc, .ratlla-paraula")
      : null;

    if (esdeveniment.key === "Enter") {
      if (esBotoPropi) return;
      esdeveniment.preventDefault();
      comprovar();
      return;
    }

    if (esdeveniment.key === "Backspace") {
      esdeveniment.preventDefault();
      treureUltima();
      return;
    }

    if (esdeveniment.key.length !== 1) return;

    // Drecera del docent: la tecla + genera una paraula nova. Funciona també amb la
    // paraula ja resolta, com el botó «Paraula nova».
    if (esdeveniment.key === "+") {
      esdeveniment.preventDefault();
      paraulaNova();
      return;
    }

    if (partida.resolt) return;

    const lletra = esdeveniment.key.toUpperCase();
    if (!/^[A-ZÀ-ÿ]$/.test(lletra)) return;

    const indexTile = partida.banc.findIndex((tile) => !tile.usada && tile.lletra === lletra);
    if (indexTile === -1) {
      const pertany = partida.banc.some((tile) => tile.lletra === lletra);
      partida.missatge = {
        text: pertany
          ? `Ja has posat la lletra ${lletra}.`
          : `La lletra ${lletra} no forma part d'aquesta paraula.`,
        tipus: "avis"
      };
      pintarMissatge();
      return;
    }

    esdeveniment.preventDefault();
    posarLletra(indexTile);
  };

  document.addEventListener("keydown", gestionarTeclat);

  pintarTot();
}
