/**
 * Diftongs i Hiats en Català — Model lògic i vista interactiva adaptats a iaDaina-web
 * a partir de diccionaridiftongshiat.py, diftongshiat.py i grafics_diftongshiat.py.
 */

export const DADES_TEORIA = {
  diftongs: {
    decreixents: {
      titol: "Diftongs Decreixents",
      definicio:
        "Un diftong decreixent es forma quan s'unta una vocal oberta (a, e, o) i una vocal tancada (i, u) en la mateixa síl·laba, sent la primera la vocal forta.",
      classificacio:
        "En català tenim els següents diftongs decreixents: -ai, -ei, -ii, -oi, -ui, -au, -eu, -iu, -ou.",
      exemples: [
        { paraula: "aina", silabes: "ai - na" },
        { paraula: "peu", silabes: "peu" }
      ]
    },
    creixents: {
      titol: "Diftongs Creixents",
      definicio:
        "Un diftong creixent es forma amb una vocal tancada (i, u) davant d'una vocal oberta (a, e, o), pronunciades en la mateixa síl·laba (sovint amb i/u inicials o després de consonants gu/qu).",
      classificacio:
        "Exemples de combinacions: gua, güe, güi, guo, qua, qüé, qüí, quo, ia, ie, io, ua, ue, uo.",
      exemples: [
        { paraula: "aigua", silabes: "ai - gua" },
        { paraula: "quota", silabes: "quo - ta" }
      ]
    }
  },
  hiats: {
    titol: "Els Hiats",
    definicio:
      "Un hiat es produeix quan dues vocals seguides es pronuncien en síl·labes diferents (no formen diftong). Això passa amb dues vocals obertes o quan una vocal tancada porta accent de tresi (ï, ü).",
    exemples: [
      { paraula: "país", silabes: "pa - ís" },
      { paraula: "teatre", silabes: "te - a - tre" },
      { paraula: "Cairo", silabes: "Cai - ro (Excepció/Hiat segons accentuació)" },
      { paraula: "faen", silabes: "fa - en" },
      { paraula: "biologia", silabes: "bi - o - lo - gi - a" },
      { paraula: "dia", silabes: "di - a" },
      { paraula: "rio", silabes: "ri - o" },
      { paraula: "suar", silabes: "su - ar" },
      { paraula: "nucli", silabes: "nu - cli" },
      { paraula: "veure", silabes: "veu - re" }
    ]
  }
};

export const BANC_EXERCICIS = [
  { paraula: "taula", tipus: "decreixent", silabesCorrectes: "tau - la" },
  { paraula: "veure", tipus: "decreixent", silabesCorrectes: "veu - re" },
  { paraula: "aigua", tipus: "creixent", silabesCorrectes: "ai - gua" },
  { paraula: "quota", tipus: "creixent", silabesCorrectes: "quo - ta" },
  { paraula: "país", tipus: "hiat", silabesCorrectes: "pa - ís" },
  { paraula: "teatre", tipus: "hiat", silabesCorrectes: "te - a - tre" },
  { paraula: "diari", tipus: "creixent", silabesCorrectes: "dia - ri" },
  { paraula: "rei", tipus: "decreixent", silabesCorrectes: "rei" },
  { paraula: "oasi", tipus: "hiat", silabesCorrectes: "o - a - si" },
  { paraula: "nou", tipus: "decreixent", silabesCorrectes: "nou" }
];

const NOMS_COMPLETS = {
  creixent: "Diftong Creixent",
  decreixent: "Diftong Decreixent",
  hiat: "Hiat"
};

export class DiftongsHiatModel {
  constructor() {
    this.pantalla = "MENU_PRINCIPAL";
    this.indexExercici = 0;
    this.exerciciActual = null;
    this.respostaTipusSeleccionada = null;
    this.textSilabesUsuari = "";
    this.feedback = null;
    this.carregarNouExercici(true);
  }

  carregarNouExercici(aleatori = true) {
    if (aleatori) {
      let nouIdx = Math.floor(Math.random() * BANC_EXERCICIS.length);
      if (BANC_EXERCICIS.length > 1 && nouIdx === this.indexExercici) {
        nouIdx = (nouIdx + 1) % BANC_EXERCICIS.length;
      }
      this.indexExercici = nouIdx;
    } else {
      this.indexExercici = (this.indexExercici + 1) % BANC_EXERCICIS.length;
    }

    this.exerciciActual = BANC_EXERCICIS[this.indexExercici];
    this.respostaTipusSeleccionada = null;
    this.textSilabesUsuari = "";
    this.feedback = null;
  }

  anarAMenu() {
    this.pantalla = "MENU_PRINCIPAL";
  }

  obrirDiftongs() {
    this.pantalla = "PANTALLA_DIFTONGS";
  }

  obrirHiats() {
    this.pantalla = "PANTALLA_HIATS";
  }

  obrirExercici() {
    this.pantalla = "PANTALLA_EXERCICI";
    this.carregarNouExercici(true);
  }

  seleccionarTipus(tipus) {
    if (this.feedback !== null) return;
    this.respostaTipusSeleccionada = tipus;
  }

  afegirCaracter(char) {
    if (this.feedback !== null) return;
    if (typeof char === "string" && char.length === 1) {
      this.textSilabesUsuari += char;
    }
  }

  esborrarUltimCaracter() {
    if (this.feedback !== null) return;
    this.textSilabesUsuari = this.textSilabesUsuari.slice(0, -1);
  }

  netejarSilabes() {
    if (this.feedback !== null) return;
    this.textSilabesUsuari = "";
  }

  validarExercici() {
    const tipusCorrecte = this.exerciciActual.tipus;
    const silabesCorrectesOrig = this.exerciciActual.silabesCorrectes;

    const fenomenOk = this.respostaTipusSeleccionada === tipusCorrecte;
    const msgFenomen = fenomenOk
      ? `Correcte! És un ${NOMS_COMPLETS[tipusCorrecte]}.`
      : `Incorrecte. La resposta correcta és: ${NOMS_COMPLETS[tipusCorrecte]}.`;

    const silUsuariNorm = this.textSilabesUsuari.replace(/\s+/g, "").toLowerCase();
    const silCorrectaNorm = silabesCorrectesOrig.replace(/\s+/g, "").toLowerCase();

    const silabesOk = silUsuariNorm === silCorrectaNorm;
    const msgSilabes = silabesOk
      ? `Correcte! Separació: ${silabesCorrectesOrig}`
      : `Incorrecte. Separació correcta: ${silabesCorrectesOrig}`;

    this.feedback = {
      fenomenOk,
      msgFenomen,
      silabesOk,
      msgSilabes
    };
  }
}

export function netejarEinesDiftongsCapcalera() {
  document.body.classList.remove("mode-diftongs-hiats");
  const contenidorCapcalera = document.getElementById("eines-diftongs-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");
  if (contenidorCapcalera) {
    contenidorCapcalera.innerHTML = "";
    contenidorCapcalera.classList.add("ocult");
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.remove("amb-eines-diftongs");
  }
}

function renderitzarMenuPrincipal(model) {
  return `
    <div class="dh-vista dh-menu">
      <h2 class="dh-titol-pantalla">Reforç Lingüístic: Diftongs i Hiats</h2>
      <div class="dh-menu-botons">
        <button type="button" class="dh-btn-menu dh-btn-blau" data-accio="menu-diftongs">
          1. Diftongs (Creixents i Decreixents)
        </button>
        <button type="button" class="dh-btn-menu dh-btn-taronja" data-accio="menu-hiats">
          2. Els Hiats i Exemples
        </button>
        <button type="button" class="dh-btn-menu dh-btn-verd" data-accio="menu-exercicis">
          3. Zona d'Exercicis Pràctics
        </button>
      </div>
    </div>
  `;
}

function renderitzarPantallaDiftongs(dades) {
  const { decreixents, creixents } = dades;

  const renderBlocsExemples = (llista) =>
    llista
      .map(
        (ex) => `
          <div class="dh-exemple-item">
            <span class="dh-bullet">•</span>
            <span class="dh-exemple-paraula">${ex.paraula}</span>
            <span class="dh-fletxa">➔</span>
            <span class="dh-exemple-silabes">${ex.silabes}</span>
          </div>
        `
      )
      .join("");

  return `
    <div class="dh-vista dh-teoria-diftongs">
      <h2 class="dh-titol-pantalla">Teoria: Els Diftongs</h2>
      <div class="dh-graella-diftongs">
        <article class="dh-subcaixa dh-subcaixa-decreixent">
          <h3 class="dh-subtitol-caixa">${decreixents.titol}</h3>
          <p class="dh-text-definicio">${decreixents.definicio}</p>
          <p class="dh-text-classificacio">${decreixents.classificacio}</p>
          <div class="dh-bloc-exemples">
            <div class="dh-titol-exemples dh-text-taronja">Exemples de separació:</div>
            <div class="dh-llista-exemples">
              ${renderBlocsExemples(decreixents.exemples)}
            </div>
          </div>
        </article>

        <article class="dh-subcaixa dh-subcaixa-creixent">
          <h3 class="dh-subtitol-caixa">${creixents.titol}</h3>
          <p class="dh-text-definicio">${creixents.definicio}</p>
          <p class="dh-text-classificacio">${creixents.classificacio}</p>
          <div class="dh-bloc-exemples">
            <div class="dh-titol-exemples dh-text-taronja">Exemples de separació:</div>
            <div class="dh-llista-exemples">
              ${renderBlocsExemples(creixents.exemples)}
            </div>
          </div>
        </article>
      </div>
    </div>
  `;
}

function renderitzarPantallaHiats(dades) {
  const itemsHtml = dades.exemples
    .map(
      (ex, idx) => `
        <div class="dh-hiat-item">
          <span class="dh-hiat-num">${idx + 1}.</span>
          <span class="dh-hiat-paraula">${ex.paraula}</span>
          <span class="dh-fletxa">➔</span>
          <span class="dh-hiat-silabes">${ex.silabes}</span>
        </div>
      `
    )
    .join("");

  return `
    <div class="dh-vista dh-teoria-hiats">
      <h2 class="dh-titol-pantalla">Teoria i Exemples: Els Hiats</h2>
      <div class="dh-subcaixa dh-subcaixa-hiats">
        <h3 class="dh-subtitol-caixa dh-text-taronja">${dades.titol}</h3>
        <p class="dh-text-definicio">${dades.definicio}</p>
        <div class="dh-titol-exemples dh-text-blau">
          10 Exemples de paraules amb hiat i la seva separació sil·làbica:
        </div>
        <div class="dh-graella-hiats">
          ${itemsHtml}
        </div>
      </div>
    </div>
  `;
}

function renderitzarPantallaExercici(model) {
  const {
    exerciciActual,
    respostaTipusSeleccionada,
    textSilabesUsuari,
    feedback
  } = model;

  const nomsFenomen = {
    creixent: "DIFTONG CREIXENT",
    decreixent: "DIFTONG DECREIXENT",
    hiat: "HIAT"
  };

  const textFenomen = respostaTipusSeleccionada
    ? nomsFenomen[respostaTipusSeleccionada]
    : "Prem un botó de dalt...";

  const classeFenomen = respostaTipusSeleccionada
    ? "dh-valor-resposta actiu"
    : "dh-valor-resposta placeholder";

  const textSil = textSilabesUsuari || "Escriu aquí (ex: quo-ta)...";
  const classeSil = textSilabesUsuari
    ? "dh-input-silabes actiu"
    : "dh-input-silabes placeholder";

  const estaBloquejat = feedback !== null;
  const textBotoValidar = estaBloquejat ? "Següent Paraula" : "Comprovar Resposta";
  const classeBotoValidar = estaBloquejat ? "dh-btn-validar seguent" : "dh-btn-validar comprovar";

  let feedbackHtml = "";
  if (feedback) {
    const cls1 = feedback.fenomenOk ? "dh-fb-ok" : "dh-fb-error";
    const cls2 = feedback.silabesOk ? "dh-fb-ok" : "dh-fb-error";
    feedbackHtml = `
      <div class="dh-fila-feedback">
        <p class="dh-text-feedback ${cls1}">${feedback.msgFenomen}</p>
        <p class="dh-text-feedback ${cls2}">${feedback.msgSilabes}</p>
      </div>
    `;
  }

  return `
    <div class="dh-vista dh-exercici">
      <h2 class="dh-titol-pantalla">Pràctica: Identifica i Separa</h2>
      <div class="dh-subcaixa dh-subcaixa-exercici">
        <p class="dh-instruccio-exercici">
          1. Selecciona el fenomen i 2. Separa la paraula per síl·labes:
        </p>

        <div class="dh-paraula-objectiu">${exerciciActual.paraula.toUpperCase()}</div>

        <div class="dh-botons-fenomen">
          <button
            type="button"
            class="dh-btn-fenomen dh-btn-lila${respostaTipusSeleccionada === "creixent" ? " seleccionat" : ""}"
            data-tipus="creixent"
            ${estaBloquejat ? "disabled" : ""}
          >
            Diftong Creixent
          </button>
          <button
            type="button"
            class="dh-btn-fenomen dh-btn-taronja${respostaTipusSeleccionada === "decreixent" ? " seleccionat" : ""}"
            data-tipus="decreixent"
            ${estaBloquejat ? "disabled" : ""}
          >
            Diftong Decreixent
          </button>
          <button
            type="button"
            class="dh-btn-fenomen dh-btn-verd${respostaTipusSeleccionada === "hiat" ? " seleccionat" : ""}"
            data-tipus="hiat"
            ${estaBloquejat ? "disabled" : ""}
          >
            Hiat
          </button>
        </div>

        <div class="dh-doble-requadre">
          <div class="dh-columna-resposta">
            <span class="dh-etiqueta-resposta">Fenomen seleccionat:</span>
            <div class="dh-caixa-resposta ${estaBloquejat ? "bloquejat" : ""}">${textFenomen}</div>
          </div>

          <div class="dh-columna-resposta">
            <div class="dh-capcalera-input-silabes">
              <span class="dh-etiqueta-resposta">Separació sil·làbica (amb guions):</span>
              ${
                !estaBloquejat && textSilabesUsuari
                  ? `<button type="button" class="dh-btn-esborrar-sil" data-accio="netejar-silabes">Esborrar</button>`
                  : ""
              }
            </div>
            <div
              class="dh-caixa-resposta dh-caixa-input ${estaBloquejat ? "bloquejat" : "editable"}"
              tabindex="0"
              role="textbox"
              aria-label="Separació sil·làbica"
            >
              <span class="${classeSil}">${textSil}</span>
            </div>
          </div>
        </div>

        ${feedbackHtml}

        <div class="dh-accio-validar">
          <button type="button" class="${classeBotoValidar}" data-accio="validar-exercici">
            ${textBotoValidar}
          </button>
        </div>
      </div>
    </div>
  `;
}

export function muntarDiftongsHiat(_context, contenidor) {
  const model = new DiftongsHiatModel();

  document.body.classList.add("mode-diftongs-hiats");
  const contenidorEines = document.getElementById("eines-diftongs-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  if (contenidorEines) {
    contenidorEines.classList.remove("ocult");
    contenidorEines.innerHTML = "";
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.add("amb-eines-diftongs");
  }

  contenidor.innerHTML = `
    <section class="panell-diftongs-hiats" aria-label="Activitat de diftongs i hiats en català">
      <div id="dh-contingut-dinamic" class="dh-contingut-dinamic"></div>
    </section>
  `;

  const zonaContingut = contenidor.querySelector("#dh-contingut-dinamic");

  const actualitzarCapcalera = () => {
    if (!contenidorEines) return;

    if (model.pantalla === "MENU_PRINCIPAL") {
      contenidorEines.innerHTML = `
        <div class="controls-dh-capcalera">
          <span class="indicador-dh-capcalera">Menú principal · Diftongs i Hiats</span>
        </div>
      `;
    } else if (model.pantalla === "PANTALLA_DIFTONGS") {
      contenidorEines.innerHTML = `
        <div class="controls-dh-capcalera">
          <button type="button" class="btn-dh-capcalera btn-dh-menu" data-accio="anar-menu">&larr; Menú</button>
          <button type="button" class="btn-dh-capcalera btn-dh-nav" data-accio="menu-hiats">2. Els Hiats &rarr;</button>
          <button type="button" class="btn-dh-capcalera btn-dh-nav" data-accio="menu-exercicis">3. Exercicis</button>
        </div>
      `;
    } else if (model.pantalla === "PANTALLA_HIATS") {
      contenidorEines.innerHTML = `
        <div class="controls-dh-capcalera">
          <button type="button" class="btn-dh-capcalera btn-dh-menu" data-accio="anar-menu">&larr; Menú</button>
          <button type="button" class="btn-dh-capcalera btn-dh-nav" data-accio="menu-diftongs">1. Els Diftongs</button>
          <button type="button" class="btn-dh-capcalera btn-dh-nav" data-accio="menu-exercicis">3. Exercicis &rarr;</button>
        </div>
      `;
    } else if (model.pantalla === "PANTALLA_EXERCICI") {
      contenidorEines.innerHTML = `
        <div class="controls-dh-capcalera">
          <button type="button" class="btn-dh-capcalera btn-dh-menu" data-accio="anar-menu">&larr; Menú</button>
          <span class="indicador-dh-capcalera">Exercici ${model.indexExercici + 1} de ${BANC_EXERCICIS.length}</span>
        </div>
      `;
    }

    contenidorEines.querySelectorAll("[data-accio]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const accio = btn.dataset.accio;
        if (accio === "anar-menu") {
          model.anarAMenu();
        } else if (accio === "menu-diftongs") {
          model.obrirDiftongs();
        } else if (accio === "menu-hiats") {
          model.obrirHiats();
        } else if (accio === "menu-exercicis") {
          model.obrirExercici();
        }
        renderitzarVista();
      });
    });
  };

  const renderitzarVista = () => {
    actualitzarCapcalera();

    if (model.pantalla === "MENU_PRINCIPAL") {
      zonaContingut.innerHTML = renderitzarMenuPrincipal(model);
    } else if (model.pantalla === "PANTALLA_DIFTONGS") {
      zonaContingut.innerHTML = renderitzarPantallaDiftongs(DADES_TEORIA.diftongs);
    } else if (model.pantalla === "PANTALLA_HIATS") {
      zonaContingut.innerHTML = renderitzarPantallaHiats(DADES_TEORIA.hiats);
    } else if (model.pantalla === "PANTALLA_EXERCICI") {
      zonaContingut.innerHTML = renderitzarPantallaExercici(model);
    }

    zonaContingut.querySelectorAll("[data-accio]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const accio = btn.dataset.accio;
        if (accio === "menu-diftongs") {
          model.obrirDiftongs();
        } else if (accio === "menu-hiats") {
          model.obrirHiats();
        } else if (accio === "menu-exercicis") {
          model.obrirExercici();
        } else if (accio === "netejar-silabes") {
          model.netejarSilabes();
        } else if (accio === "validar-exercici") {
          if (model.feedback !== null) {
            model.carregarNouExercici(true);
          } else {
            model.validarExercici();
          }
        }
        renderitzarVista();
      });
    });

    zonaContingut.querySelectorAll(".dh-btn-fenomen[data-tipus]").forEach((btn) => {
      btn.addEventListener("click", () => {
        model.seleccionarTipus(btn.dataset.tipus);
        renderitzarVista();
      });
    });
  };

  const gestionarTeclat = (e) => {
    if (!document.body.contains(zonaContingut)) {
      document.removeEventListener("keydown", gestionarTeclat);
      return;
    }

    if (model.pantalla !== "PANTALLA_EXERCICI") return;

    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    if (e.key === "Enter") {
      e.preventDefault();
      if (model.feedback !== null) {
        model.carregarNouExercici(true);
      } else {
        model.validarExercici();
      }
      renderitzarVista();
      return;
    }

    if (model.feedback !== null) return;

    if (e.key === "Backspace") {
      e.preventDefault();
      model.esborrarUltimCaracter();
      renderitzarVista();
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      model.afegirCaracter(e.key);
      renderitzarVista();
    }
  };

  document.addEventListener("keydown", gestionarTeclat);
  renderitzarVista();
}
