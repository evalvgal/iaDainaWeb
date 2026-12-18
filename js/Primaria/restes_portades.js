/**
 * Resta amb Portades (Mètode de Compensació) — Model lògic, animació i vista interactiva
 * adaptats a iaDaina-web a partir de resta_portades.py, grafics_restes.py i versio_resta.py.
 */

export const Phase = Object.freeze({
  STEP_UNITS: "STEP_UNITS",
  PRE_BORROW_U: "PRE_BORROW_U",
  ANIM_BORROW_U: "ANIM_BORROW_U",
  ADD_CARRY_T: "ADD_CARRY_T",
  STEP_TENS: "STEP_TENS",
  PRE_BORROW_T: "PRE_BORROW_T",
  ANIM_BORROW_T: "ANIM_BORROW_T",
  ADD_CARRY_H: "ADD_CARRY_H",
  STEP_HUNDS: "STEP_HUNDS",
  DONE: "DONE"
});

export class RestaModel {
  constructor() {
    this.newProblem();
  }

  newProblem() {
    let a = 100;
    let b = 10;
    while (true) {
      a = Math.floor(Math.random() * (999 - 100 + 1)) + 100;
      b = Math.floor(Math.random() * ((a - 1) - 10 + 1)) + 10;
      const au = a % 10;
      const bu = b % 10;
      const ad = Math.floor(a / 10) % 10;
      const bd = Math.floor(b / 10) % 10;
      if (au < bu || ad < bd) {
        break;
      }
    }

    this.numA = a;
    this.numB = b;
    this.numResult = a - b;

    this.digitsA = [Math.floor(a / 100), Math.floor(a / 10) % 10, a % 10];
    this.digitsB = [Math.floor(b / 100), Math.floor(b / 10) % 10, b % 10];

    this.phase = Phase.STEP_UNITS;
    this.borrowUActive = false;
    this.borrowDActive = false;

    this.carryUResolved = false;
    this.carryDResolved = false;

    this.topUShown = false;
    this.topDShown = false;

    this.resultUShown = false;
    this.resultDShown = false;
    this.resultHShown = false;

    this.message = "Comencem restant les UNITATS!";
    this.isCompleted = false;
    this.isFinished = false;
    this.needAnimU = false;
    this.needAnimT = false;
  }

  advanceStep() {
    this.needAnimU = false;
    this.needAnimT = false;

    switch (this.phase) {
      case Phase.STEP_UNITS:
        if (this.digitsA[2] < this.digitsB[2]) {
          this.phase = Phase.PRE_BORROW_U;
          this.topUShown = true;
          const valTop = this.digitsA[2] + 10;
          this.message = `Com que ${this.digitsA[2]} és menor que ${this.digitsB[2]}, hi posem un 1 a sobre per convertir-lo en ${valTop}.`;
        } else {
          this.resultUShown = true;
          this.phase = Phase.STEP_TENS;
          const res = this.digitsA[2] - this.digitsB[2];
          this.message = `${this.digitsA[2]} − ${this.digitsB[2]} = ${res}. Passem a les DECENES!`;
        }
        break;

      case Phase.PRE_BORROW_U:
        this.resultUShown = true;
        this.phase = Phase.ANIM_BORROW_U;
        {
          const valTop = this.digitsA[2] + 10;
          const res = valTop - this.digitsB[2];
          this.message = `De ${this.digitsB[2]} a ${valTop} hi van ${res}! I enviem 1 de portada a sota.`;
          this.needAnimU = true;
        }
        break;

      case Phase.ANIM_BORROW_U:
        break;

      case Phase.ADD_CARRY_T:
        this.carryUResolved = true;
        this.topUShown = false;
        this.phase = Phase.STEP_TENS;
        {
          const valBActual = this.digitsB[1] + 1;
          this.message = `Fantàstic! El número inferior es converteix en un ${valBActual}. Anem a mirar les decenes.`;
        }
        break;

      case Phase.STEP_TENS: {
        const valBottom = this.digitsB[1] + (this.borrowUActive ? 1 : 0);
        if (this.digitsA[1] < valBottom) {
          this.phase = Phase.PRE_BORROW_T;
          this.topDShown = true;
          const valTop = this.digitsA[1] + 10;
          this.message = `Com que ${this.digitsA[1]} és menor que ${valBottom}, hi posem un 1 a sobre per convertir-lo en ${valTop}.`;
        } else {
          this.resultDShown = true;
          this.phase = Phase.STEP_HUNDS;
          const res = this.digitsA[1] - valBottom;
          this.message = `${this.digitsA[1]} − ${valBottom} = ${res}. Ara a les CENTENES!`;
        }
        break;
      }

      case Phase.PRE_BORROW_T:
        this.resultDShown = true;
        this.phase = Phase.ANIM_BORROW_T;
        {
          const valBottom = this.digitsB[1] + (this.borrowUActive ? 1 : 0);
          const valTop = this.digitsA[1] + 10;
          const res = valTop - valBottom;
          this.message = `De ${valBottom} a ${valTop} hi van ${res}! Enviem 1 de portada a sota al següent.`;
          this.needAnimT = true;
        }
        break;

      case Phase.ANIM_BORROW_T:
        break;

      case Phase.ADD_CARRY_H:
        this.carryDResolved = true;
        this.topDShown = false;
        this.phase = Phase.STEP_HUNDS;
        {
          const valBActual = this.digitsB[0] + 1;
          this.message = `Això és! El número inferior es converteix en un ${valBActual}. Anem pel darrer pas.`;
        }
        break;

      case Phase.STEP_HUNDS:
        this.resultHShown = true;
        this.phase = Phase.DONE;
        this.message = `Perfecte! Operació acabada. El resultat és ${this.numResult}.`;
        this.isCompleted = true;
        this.isFinished = true;
        break;

      case Phase.DONE:
        break;

      default:
        break;
    }
  }

  onBorrowUFinished() {
    this.borrowUActive = true;
    this.phase = Phase.ADD_CARRY_T;
    this.message = `Portada rebuda! Abans de restar, sumem a sota: ${this.digitsB[1]} + 1. Fes clic per veure el canvi.`;
  }

  onBorrowTFinished() {
    this.borrowDActive = true;
    this.phase = Phase.ADD_CARRY_H;
    this.message = `Portada rebuda! Sumem a les centenes inferiors: ${this.digitsB[0]} + 1. Fes clic per actualitzar.`;
  }
}

export function netejarEinesRestesPortadesCapcalera() {
  document.body.classList.remove("mode-restes-portades");
  const contenidorCapcalera = document.getElementById("eines-restes-portades-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");
  if (contenidorCapcalera) {
    contenidorCapcalera.innerHTML = "";
    contenidorCapcalera.classList.add("ocult");
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.remove("amb-eines-sumes-portades");
    accionsCapcalera.classList.remove("amb-eines-restes-portades");
  }
}

function obtenirColumnaActiva(phase) {
  switch (phase) {
    case Phase.STEP_UNITS:
    case Phase.PRE_BORROW_U:
    case Phase.ANIM_BORROW_U:
      return 2;
    case Phase.ADD_CARRY_T:
    case Phase.STEP_TENS:
    case Phase.PRE_BORROW_T:
    case Phase.ANIM_BORROW_T:
      return 1;
    case Phase.ADD_CARRY_H:
    case Phase.STEP_HUNDS:
      return 0;
    default:
      return null;
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function muntarRestesPortades(_context, contenidor) {
  const model = new RestaModel();
  let animacioActiva = false;
  let animRafId = null;

  document.body.classList.add("mode-restes-portades");
  const contenidorEines = document.getElementById("eines-restes-portades-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  if (contenidorEines) {
    contenidorEines.classList.remove("ocult");
    contenidorEines.innerHTML = `
      <div class="controls-sumes-capcalera">
        <button type="button" id="btn-restes-pas" class="btn-sumes-capcalera btn-sumes-blau">Següent pas</button>
        <button type="button" id="btn-restes-nou" class="btn-sumes-capcalera btn-sumes-verd">Nou problema</button>
      </div>
    `;
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.add("amb-eines-sumes-portades");
    accionsCapcalera.classList.add("amb-eines-restes-portades");
  }

  contenidor.innerHTML = `
    <section class="panell-sumes-portades" aria-label="Activitat de Resta amb Portades">
      <div id="restes-contingut-dinamic" class="sumes-contingut-dinamic"></div>
    </section>
  `;

  const zonaContingut = contenidor.querySelector("#restes-contingut-dinamic");
  const btnPas = contenidorEines ? contenidorEines.querySelector("#btn-restes-pas") : null;
  const btnNou = contenidorEines ? contenidorEines.querySelector("#btn-restes-nou") : null;

  const actualitzarBotonsCapcalera = () => {
    if (!btnPas) return;
    const desactivat = animacioActiva || model.isFinished;
    btnPas.disabled = desactivat;
    btnPas.textContent = model.isFinished ? "Completat" : "Següent pas";
  };

  const llancarAnimacioPortada = ({ srcSelector, dstSelector, onComplete }) => {
    const escena = zonaContingut.querySelector(".sumes-escena");
    const srcEl = zonaContingut.querySelector(srcSelector);
    const dstEl = zonaContingut.querySelector(dstSelector);

    if (!escena || !srcEl || !dstEl) {
      onComplete();
      return;
    }

    animacioActiva = true;
    actualitzarBotonsCapcalera();

    const escenaRect = escena.getBoundingClientRect();
    const srcRect = srcEl.getBoundingClientRect();
    const dstRect = dstEl.getBoundingClientRect();

    const startX = srcRect.left - escenaRect.left + srcRect.width * 0.5;
    const startY = srcRect.top - escenaRect.top + srcRect.height * 0.5;
    const endX = dstRect.left - escenaRect.left + dstRect.width * 0.5;
    const endY = dstRect.top - escenaRect.top + dstRect.height * 0.5;

    const particula = document.createElement("div");
    particula.className = "sumes-particula-portada restes-particula-lila";
    particula.textContent = "+1";
    escena.appendChild(particula);

    const duradaMs = 820;
    const inici = performance.now();

    const pasAnimacio = (ara) => {
      if (!document.body.contains(escena)) {
        animacioActiva = false;
        return;
      }

      const progress = Math.min(1, (ara - inici) / duradaMs);
      const t = 1 - Math.pow(1 - progress, 3);
      const cx = startX + (endX - startX) * t;
      const cy = startY + (endY - startY) * t + 50 * Math.sin(Math.PI * t);
      const scale = 0.6 + 0.4 * t;
      const alpha = Math.min(1, progress * 4);

      particula.style.left = `${cx}px`;
      particula.style.top = `${cy}px`;
      particula.style.opacity = String(alpha);
      particula.style.transform = `translate(-50%, -50%) scale(${scale})`;

      if (progress < 1) {
        animRafId = requestAnimationFrame(pasAnimacio);
      } else {
        particula.remove();
        animacioActiva = false;
        animRafId = null;
        onComplete();
      }
    };

    animRafId = requestAnimationFrame(pasAnimacio);
  };

  const renderitzarVista = () => {
    actualitzarBotonsCapcalera();

    const colActiva = obtenirColumnaActiva(model.phase);

    const resU =
      (model.digitsA[2] + (model.digitsA[2] < model.digitsB[2] ? 10 : 0)) - model.digitsB[2];
    const carriedU = model.borrowUActive ? 1 : 0;
    const valBD = model.digitsB[1] + carriedU;
    const valAD = model.digitsA[1] + (model.digitsA[1] < valBD ? 10 : 0);
    const resD = valAD - valBD;
    const carriedD = model.borrowDActive ? 1 : 0;
    const valBH = model.digitsB[0] + carriedD;
    const resH = model.digitsA[0] - valBH;

    const resultatsHtml = [
      model.resultHShown ? `<span class="sumes-digit-res es-definitiu">${resH}</span>` : "&nbsp;",
      model.resultDShown ? `<span class="sumes-digit-res es-definitiu">${resD}</span>` : "&nbsp;",
      model.resultUShown ? `<span class="sumes-digit-res es-definitiu">${resU}</span>` : "&nbsp;"
    ];

    const columnesConfig = [
      { idx: 0, lletra: "C", nom: "Centenes", classe: "col-centenes" },
      { idx: 1, lletra: "D", nom: "Desenes", classe: "col-desenes" },
      { idx: 2, lletra: "U", nom: "Unitats", classe: "col-unitats" }
    ];

    const columnesHtml = columnesConfig
      .map((col) => {
        const esActiva = colActiva === col.idx;
        const showPlus10 =
          (col.idx === 2 && model.topUShown) || (col.idx === 1 && model.topDShown);

        const digitSuperiorHtml = `
          <span id="${col.idx === 2 ? "restes-src-u" : col.idx === 1 ? "restes-src-d" : "restes-src-c"}" class="restes-digit-superior-wrap">
            ${showPlus10 ? `<span class="restes-un-superior">1</span>` : ""}
            <span>${model.digitsA[col.idx]}</span>
          </span>
        `;

        let subtrahendValor = model.digitsB[col.idx];
        let subtrahendCompensat = false;
        if (col.idx === 1 && model.borrowUActive && model.carryUResolved) {
          subtrahendValor = model.digitsB[1] + 1;
          subtrahendCompensat = true;
        } else if (col.idx === 0 && model.borrowDActive && model.carryDResolved) {
          subtrahendValor = model.digitsB[0] + 1;
          subtrahendCompensat = true;
        }

        const badgePortada =
          col.idx === 1 && model.borrowUActive && !model.carryUResolved
            ? `<span id="restes-dst-d" class="restes-portada-badge">+1</span>`
            : col.idx === 0 && model.borrowDActive && !model.carryDResolved
              ? `<span id="restes-dst-c" class="restes-portada-badge">+1</span>`
              : `<span id="${col.idx === 1 ? "restes-dst-d" : col.idx === 0 ? "restes-dst-c" : ""}" class="restes-portada-placeholder" aria-hidden="true"></span>`;

        return `
          <div class="sumes-col-bloc">
            <div class="sumes-columna ${col.classe} ${esActiva ? "es-activa" : ""}">
              <div class="sumes-col-nom">${col.nom}</div>
              <div class="sumes-col-lletra">${col.lletra}</div>
              <div class="sumes-fila-digit">${digitSuperiorHtml}</div>
              <div class="sumes-fila-signe">−</div>
              <div class="sumes-fila-digit restes-fila-subtrahend">
                ${badgePortada}
                <span class="${subtrahendCompensat ? "restes-digit-compensat" : ""}">${subtrahendValor}</span>
              </div>
              <div class="sumes-linia-suma" aria-hidden="true"></div>
              <div class="sumes-fila-resultat">${resultatsHtml[col.idx]}</div>
            </div>
          </div>
        `;
      })
      .join("");

    const confetiHtml = model.isFinished
      ? `<div class="sumes-confeti-capa" aria-hidden="true">${Array.from({ length: 28 })
          .map((_, idx) => {
            const left = (idx * 37) % 100;
            const delay = ((idx * 0.13) % 1.4).toFixed(2);
            const tipus = idx % 4;
            return `<span class="sumes-confeti-peca c-${tipus}" style="left:${left}%;animation-delay:${delay}s;"></span>`;
          })
          .join("")}</div>`
      : "";

    zonaContingut.innerHTML = `
      <div class="sumes-escena">
        ${confetiHtml}
        <div class="sumes-capcalera-interna">
          <h2 class="sumes-titol">Resta amb Portades</h2>
          <div class="sumes-enunciat">${model.numA} &nbsp;−&nbsp; ${model.numB} &nbsp;=&nbsp; ${
            model.isFinished ? model.numResult : "?"
          }</div>
        </div>

        <div class="sumes-graella-columnes">
          ${columnesHtml}
        </div>

        <div class="sumes-missatge-caixa ${model.isFinished ? "es-completat" : ""}" role="status" aria-live="polite">
          ${escapeHtml(model.message)}
        </div>
      </div>
    `;
  };

  const ferPasSeguent = () => {
    if (animacioActiva || model.isFinished) return;
    model.advanceStep();
    renderitzarVista();

    if (model.needAnimU) {
      llancarAnimacioPortada({
        srcSelector: "#restes-src-u",
        dstSelector: "#restes-dst-d",
        onComplete: () => {
          model.onBorrowUFinished();
          renderitzarVista();
        }
      });
    } else if (model.needAnimT) {
      llancarAnimacioPortada({
        srcSelector: "#restes-src-d",
        dstSelector: "#restes-dst-c",
        onComplete: () => {
          model.onBorrowTFinished();
          renderitzarVista();
        }
      });
    }
  };

  const ferNouProblema = () => {
    if (animRafId) {
      cancelAnimationFrame(animRafId);
      animRafId = null;
    }
    animacioActiva = false;
    model.newProblem();
    renderitzarVista();
  };

  if (btnPas) {
    btnPas.addEventListener("click", ferPasSeguent);
  }
  if (btnNou) {
    btnNou.addEventListener("click", ferNouProblema);
  }

  const gestionarTeclat = (e) => {
    if (!document.body.contains(zonaContingut)) {
      document.removeEventListener("keydown", gestionarTeclat);
      return;
    }

    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      ferPasSeguent();
    } else if (e.key === "n" || e.key === "N") {
      e.preventDefault();
      ferNouProblema();
    }
  };

  document.addEventListener("keydown", gestionarTeclat);
  renderitzarVista();
}