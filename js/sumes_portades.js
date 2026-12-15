/**
 * Suma amb Portades — Model lògic, animació de portades i vista interactiva adaptats a iaDaina-web
 * a partir de sumes_portades.py, grafics_sumes.py i versio_sumes.py.
 */

export const Phase = Object.freeze({
  INPUT: "INPUT",
  STEP_UNITS: "STEP_UNITS",       // sumant unitats, esperant veure la suma total a sota
  SHOW_TOTAL_U: "SHOW_TOTAL_U",   // mostra el nombre de dues xifres a sota (ex: 12)
  ANIM_CARRY_U: "ANIM_CARRY_U",   // animant la portada de U a D
  STEP_TENS: "STEP_TENS",         // sumant desenes, esperant veure la suma total a sota
  SHOW_TOTAL_D: "SHOW_TOTAL_D",   // mostra el nombre de dues xifres a sota a les desenes
  ANIM_CARRY_T: "ANIM_CARRY_T",   // animant la portada de D a C
  STEP_HUNDS: "STEP_HUNDS",       // sumant centenes
  DONE: "DONE"                    // resultat final
});

export class SumaModel {
  constructor() {
    this.newProblem();
  }

  newProblem() {
    let a = 0;
    let b = 0;
    while (true) {
      a = Math.floor(Math.random() * (499 - 10 + 1)) + 10;
      b = Math.floor(Math.random() * (499 - 10 + 1)) + 10;
      const au = a % 10;
      const bu = b % 10;
      const ad = Math.floor(a / 10) % 10;
      const bd = Math.floor(b / 10) % 10;
      if (au + bu >= 10 || ad + bd >= 10) {
        break;
      }
    }

    this.numA = a;
    this.numB = b;
    this.numResult = a + b;

    this.aH = Math.floor(a / 100);
    this.aD = Math.floor(a / 10) % 10;
    this.aU = a % 10;
    this.bH = Math.floor(b / 100);
    this.bD = Math.floor(b / 10) % 10;
    this.bU = b % 10;

    this.sumU = this.aU + this.bU;
    this.carryU = Math.floor(this.sumU / 10);
    this.digitU = this.sumU % 10;

    this.sumD = this.aD + this.bD + this.carryU;
    this.carryD = Math.floor(this.sumD / 10);
    this.digitD = this.sumD % 10;

    this.sumH = this.aH + this.bH + this.carryD;
    this.digitH = this.sumH % 10;
    this.extraH = Math.floor(this.sumH / 10);

    this.phase = Phase.STEP_UNITS;
    this.carryUShown = false;
    this.carryDShown = false;
    this.resultUShown = false;
    this.resultDShown = false;
    this.resultHShown = false;

    this.message = "¡Comencem sumant les UNITATS!";
    this.isFinished = false;
    this.needAnimU = false;
    this.needAnimT = false;
  }

  advanceStep() {
    this.needAnimU = false;
    this.needAnimT = false;

    switch (this.phase) {
      case Phase.STEP_UNITS:
        this.resultUShown = true;
        if (this.carryU > 0) {
          this.phase = Phase.SHOW_TOTAL_U;
          this.message = `${this.aU} + ${this.bU} = ${this.sumU}. És més gran que 9! Escrivim el ${this.sumU} sencer a sota de moment.`;
        } else {
          this.phase = Phase.STEP_TENS;
          this.message = `${this.aU} + ${this.bU} = ${this.digitU}  |  Ara sumem les DESENES.`;
        }
        break;

      case Phase.SHOW_TOTAL_U:
        this.phase = Phase.ANIM_CARRY_U;
        this.message = "¡L'1 es cansa d'estar a sota i viatja volant cap a les Desenes!";
        this.needAnimU = true;
        break;

      case Phase.ANIM_CARRY_U:
        break;

      case Phase.STEP_TENS: {
        this.resultDShown = true;
        const extra = this.carryU ? ` + ${this.carryU} (de portada)` : "";
        if (this.carryD > 0) {
          this.phase = Phase.SHOW_TOTAL_D;
          this.message = `${this.aD} + ${this.bD}${extra} = ${this.sumD}. ¡Hi posem el ${this.sumD} provisionalment!`;
        } else {
          this.phase = Phase.STEP_HUNDS;
          this.message = `${this.aD} + ${this.bD}${extra} = ${this.digitD}  |  ¡Ara les CENTENES!`;
        }
        break;
      }

      case Phase.SHOW_TOTAL_D:
        this.phase = Phase.ANIM_CARRY_T;
        this.message = "¡L'1 vola cap a la columna de les Centenes!";
        this.needAnimT = true;
        break;

      case Phase.ANIM_CARRY_T:
        break;

      case Phase.STEP_HUNDS:
        this.resultHShown = true;
        this.phase = Phase.DONE;
        this.message = `¡Resultat final: ${this.numA} + ${this.numB} = ${this.numResult}!`;
        this.isFinished = true;
        break;

      case Phase.DONE:
        break;

      default:
        break;
    }
  }

  onCarryUFinished() {
    this.carryUShown = true;
    this.phase = Phase.STEP_TENS;
    this.message = "La portada 1 ja és a la seva casella. ¡Sumem les DESENES!";
  }

  onCarryTFinished() {
    this.carryDShown = true;
    this.phase = Phase.STEP_HUNDS;
    this.message = "La portada 1 ja és a la seva casella. ¡Sumem les CENTENES!";
  }
}

export function netejarEinesSumesPortadesCapcalera() {
  document.body.classList.remove("mode-sumes-portades");
  const contenidorCapcalera = document.getElementById("eines-sumes-portades-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");
  if (contenidorCapcalera) {
    contenidorCapcalera.innerHTML = "";
    contenidorCapcalera.classList.add("ocult");
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.remove("amb-eines-sumes-portades");
  }
}

function obtenirColumnaActiva(phase) {
  switch (phase) {
    case Phase.STEP_UNITS:
    case Phase.SHOW_TOTAL_U:
    case Phase.ANIM_CARRY_U:
      return 2; // Unitats
    case Phase.STEP_TENS:
    case Phase.SHOW_TOTAL_D:
    case Phase.ANIM_CARRY_T:
      return 1; // Desenes
    case Phase.STEP_HUNDS:
      return 0; // Centenes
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

export function muntarSumesPortades(_context, contenidor) {
  const model = new SumaModel();
  let animacioActiva = false;
  let animRafId = null;

  document.body.classList.add("mode-sumes-portades");
  const contenidorEines = document.getElementById("eines-sumes-portades-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  if (contenidorEines) {
    contenidorEines.classList.remove("ocult");
    contenidorEines.innerHTML = `
      <div class="controls-sumes-capcalera">
        <button type="button" id="btn-sumes-pas" class="btn-sumes-capcalera btn-sumes-blau">Pas seg&uuml;ent</button>
        <button type="button" id="btn-sumes-nou" class="btn-sumes-capcalera btn-sumes-verd">Nou problema</button>
      </div>
    `;
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.add("amb-eines-sumes-portades");
  }

  contenidor.innerHTML = `
    <section class="panell-sumes-portades" aria-label="Activitat de Suma amb Portades">
      <div id="sumes-contingut-dinamic" class="sumes-contingut-dinamic"></div>
    </section>
  `;

  const zonaContingut = contenidor.querySelector("#sumes-contingut-dinamic");
  const btnPas = contenidorEines ? contenidorEines.querySelector("#btn-sumes-pas") : null;
  const btnNou = contenidorEines ? contenidorEines.querySelector("#btn-sumes-nou") : null;

  const actualitzarBotonsCapcalera = () => {
    if (!btnPas) return;
    const desactivat = animacioActiva || model.isFinished;
    btnPas.disabled = desactivat;
    btnPas.textContent = model.isFinished ? "Completat" : "Pas següent";
  };

  const llançarAnimacioPortada = ({ srcSelector, dstSelector, digit, onComplete }) => {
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

    const startX = srcRect.left - escenaRect.left + srcRect.width * 0.35;
    const startY = srcRect.top - escenaRect.top + srcRect.height * 0.5;
    const endX = dstRect.left - escenaRect.left + dstRect.width * 0.5;
    const endY = dstRect.top - escenaRect.top + dstRect.height * 0.5;

    const particula = document.createElement("div");
    particula.className = "sumes-particula-portada";
    particula.textContent = String(digit);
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
      const cy = startY + (endY - startY) * t - 95 * Math.sin(Math.PI * t);
      const scale = 0.8 + 0.2 * t;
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

    // Portades: columna 0 (Centenes) rep carryD; columna 1 (Desenes) rep carryU
    const portadaCActiva = model.carryDShown && model.carryD > 0;
    const portadaDActiva = model.carryUShown && model.carryU > 0;

    // Xifres dels sumands (igual que _draw_numbers_in_columns)
    const dA = [
      model.aH > 0 ? String(model.aH) : "",
      String(model.aD),
      String(model.aU)
    ];
    const dB = [
      model.bH > 0 ? String(model.bH) : "",
      String(model.bD),
      String(model.bU)
    ];

    // Resultats sota la ratlla (igual que _draw_results)
    let resUHtml = "";
    if (model.resultUShown) {
      if (model.phase === Phase.SHOW_TOTAL_U || model.phase === Phase.ANIM_CARRY_U) {
        resUHtml = `<span id="sumes-res-u" class="sumes-digit-res es-provisional">${model.sumU}</span>`;
      } else {
        resUHtml = `<span id="sumes-res-u" class="sumes-digit-res es-definitiu">${model.digitU}</span>`;
      }
    }

    let resDHtml = "";
    if (model.resultDShown) {
      if (model.phase === Phase.SHOW_TOTAL_D || model.phase === Phase.ANIM_CARRY_T) {
        resDHtml = `<span id="sumes-res-d" class="sumes-digit-res es-provisional">${model.sumD}</span>`;
      } else {
        resDHtml = `<span id="sumes-res-d" class="sumes-digit-res es-definitiu">${model.digitD}</span>`;
      }
    }

    let resHHtml = "";
    if (model.resultHShown) {
      const digitStr = (model.extraH ? String(model.extraH) : "") + String(model.digitH);
      resHHtml = `<span id="sumes-res-c" class="sumes-digit-res es-definitiu">${digitStr}</span>`;
    }

    const resultatsPerCol = [resHHtml, resDHtml, resUHtml];

    const columnesConfig = [
      { idx: 0, lletra: "C", nom: "Centenes", classe: "col-centenes" },
      { idx: 1, lletra: "D", nom: "Desenes", classe: "col-desenes" },
      { idx: 2, lletra: "U", nom: "Unitats", classe: "col-unitats" }
    ];

    const columnesHtml = columnesConfig
      .map((col) => {
        const esActiva = colActiva === col.idx;
        let portadaCapHtml = `<div class="sumes-portada-slot buit" aria-hidden="true"></div>`;

        if (col.idx === 0) {
          portadaCapHtml = `
            <div class="sumes-portada-slot">
              <span class="sumes-portada-etiqueta">portada</span>
              <div id="sumes-portada-c" class="sumes-portada-cercle ${portadaCActiva ? "activa" : ""}">
                ${portadaCActiva ? model.carryD : "?"}
              </div>
            </div>
          `;
        } else if (col.idx === 1) {
          portadaCapHtml = `
            <div class="sumes-portada-slot">
              <span class="sumes-portada-etiqueta">portada</span>
              <div id="sumes-portada-d" class="sumes-portada-cercle ${portadaDActiva ? "activa" : ""}">
                ${portadaDActiva ? model.carryU : "?"}
              </div>
            </div>
          `;
        }

        return `
          <div class="sumes-col-bloc">
            ${portadaCapHtml}
            <div class="sumes-columna ${col.classe} ${esActiva ? "es-activa" : ""}">
              <div class="sumes-col-nom">${col.nom}</div>
              <div class="sumes-col-lletra">${col.lletra}</div>
              <div class="sumes-fila-digit">${dA[col.idx] || "&nbsp;"}</div>
              <div class="sumes-fila-signe">+</div>
              <div class="sumes-fila-digit">${dB[col.idx] || "&nbsp;"}</div>
              <div class="sumes-linia-suma" aria-hidden="true"></div>
              <div class="sumes-fila-resultat">${resultatsPerCol[col.idx] || "&nbsp;"}</div>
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
          <h2 class="sumes-titol">Suma amb Portades</h2>
          <div class="sumes-enunciat">${model.numA} &nbsp;+&nbsp; ${model.numB} &nbsp;=&nbsp; ${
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
      llançarAnimacioPortada({
        srcSelector: "#sumes-res-u",
        dstSelector: "#sumes-portada-d",
        digit: model.carryU,
        onComplete: () => {
          model.onCarryUFinished();
          renderitzarVista();
        }
      });
    } else if (model.needAnimT) {
      llançarAnimacioPortada({
        srcSelector: "#sumes-res-d",
        dstSelector: "#sumes-portada-c",
        digit: model.carryD,
        onComplete: () => {
          model.onCarryTFinished();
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
