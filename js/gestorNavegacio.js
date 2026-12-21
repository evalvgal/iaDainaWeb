import {
  CATALEG_EDUCATIU,
  OPERACIONS_DISPONIBLES,
  OPERACIONS_AMB_XIFRES,
  DENOMINADORS_DISPONIBLES,
  XIFRES_DISPONIBLES,
  LECTOESCRIPTURA_OPCIONS,
  LECTOESCRIPTURA_CAIXA,
  NOMBRES_0_A_9,
  NOMBRES_SUBACTIVITATS,
  LLETRES_A_Z_MAJUSCULES,
  LLETRES_A_Z_MINUSCULES,
  ACCENTUACIO_MODES,
  resoldreDemoTipus
} from "./catalegEducatiu.js";
import { NORMES_ACCENTUACIO } from "./Primaria/accentuacio_dades.js";

const NORMES_OPCIONS = NORMES_ACCENTUACIO.map((norma, idx) => ({
  id: String(idx),
  nom: norma.tipus
}));

const ESTAT_BUIT = Object.freeze({
  etapaId: "",
  materiaId: "",
  exerciciId: "",
  lectoTipusId: "",
  lectoCaixaId: "",
  lectoElementId: "",
  accModeId: "",
  accNormaId: "",
  operacioId: "",
  denominadorId: "",
  xifresId: "",
  opcioId: "",
  nombresSubId: ""
});

/**
 * Gestiona els desplegables en cascada de la barra superior i l'estat de la selecció.
 * No sap res de les activitats: només construeix el «context» (etapa, matèria,
 * exercici i opcions triades) i el notifica a qui l'escolta (`onCanviSeleccio`).
 */
export class GestorNavegacio {
  constructor({ onCanviSeleccio }) {
    this.onCanviSeleccio = onCanviSeleccio;

    const $ = (id) => document.getElementById(id);

    this.barraDesplegables = document.querySelector(".barra-desplegables");
    this.selectEtapa = $("select-etapa");
    this.contenidorMateria = $("contenidor-materia");
    this.selectMateria = $("select-materia");
    this.labelExercici = $("label-exercici");
    this.selectExercici = $("select-exercici");

    this.contenidorLectoTipus = $("contenidor-lecto-tipus");
    this.selectLectoTipus = $("select-lecto-tipus");
    this.contenidorLectoCaixa = $("contenidor-lecto-caixa");
    this.selectLectoCaixa = $("select-lecto-caixa");
    this.contenidorLectoElement = $("contenidor-lecto-element");
    this.labelLectoElement = $("label-lecto-element");
    this.selectLectoElement = $("select-lecto-element");

    this.contenidorAccMode = $("contenidor-accentuacio-mode");
    this.selectAccMode = $("select-accentuacio-mode");
    this.contenidorAccNorma = $("contenidor-accentuacio-norma");
    this.selectAccNorma = $("select-accentuacio-norma");

    this.contenidorOperacio = $("contenidor-operacio");
    this.selectOperacio = $("select-operacio");
    this.contenidorDenominador = $("contenidor-denominador");
    this.selectDenominador = $("select-denominador");
    this.contenidorXifres = $("contenidor-xifres");
    this.selectXifres = $("select-xifres");
    this.contenidorOpcio = $("contenidor-opcio");
    this.labelOpcio = $("label-opcio");
    this.selectOpcio = $("select-opcio");

    this.contenidorNombresSub = $("contenidor-nombres-sub");
    this.selectNombresSub = $("select-nombres-sub");

    this.estat = { ...ESTAT_BUIT };

    this.vincularEsdeveniments();
  }

  // ---------------------------------------------------------------------------
  // Esdeveniments i estat
  // ---------------------------------------------------------------------------

  vincularEsdeveniments() {
    const enllacos = [
      [this.selectEtapa, "seleccionarEtapa"],
      [this.selectMateria, "seleccionarMateria"],
      [this.selectExercici, "seleccionarExercici"],
      [this.selectLectoTipus, "seleccionarLectoTipus"],
      [this.selectLectoCaixa, "seleccionarLectoCaixa"],
      [this.selectLectoElement, "seleccionarLectoElement"],
      [this.selectAccMode, "seleccionarAccMode"],
      [this.selectAccNorma, "seleccionarAccNorma"],
      [this.selectOperacio, "seleccionarOperacio"],
      [this.selectDenominador, "seleccionarDenominador"],
      [this.selectXifres, "seleccionarXifres"],
      [this.selectOpcio, "seleccionarOpcio"],
      [this.selectNombresSub, "seleccionarNombresSub"]
    ];
    for (const [select, metode] of enllacos) {
      select.addEventListener("change", () => this[metode](select.value));
    }
  }

  /** Esborra l'estat de la selecció, conservant només els camps indicats. */
  reiniciarEstat(mantenir = {}) {
    this.estat = { ...ESTAT_BUIT, ...mantenir };
  }

  // ---------------------------------------------------------------------------
  // Helpers genèrics per mostrar/amagar un subdesplegable
  // ---------------------------------------------------------------------------

  mostrarSubdesplegable({ contenidor, select, classeBarra, llista, placeholder }) {
    contenidor.classList.remove("ocult");
    if (classeBarra) this.barraDesplegables.classList.add(classeBarra);
    this.omplirSelect(select, llista, placeholder);
    select.disabled = false;
  }

  amagarSubdesplegable({ contenidor, select, classesBarra = [], placeholder }) {
    contenidor.classList.add("ocult");
    for (const classe of classesBarra) this.barraDesplegables.classList.remove(classe);
    this.buidarSelect(select, placeholder);
    select.disabled = true;
  }

  amagarTotsElsSubdesplegables() {
    this.amagarDesplegableOpcio();
    this.amagarDesplegableXifres();
    this.amagarDesplegableLectoescriptura();
    this.amagarDesplegableAccentuacio();
    this.amagarDesplegableOperacions();
    this.amagarDesplegableDenominador();
    this.amagarDesplegableNombresSub();
  }

  // ---------------------------------------------------------------------------
  // Etapa, matèria i exercici
  // ---------------------------------------------------------------------------

  seleccionarEtapa(etapaId) {
    this.reiniciarEstat({ etapaId });
    this.selectEtapa.value = etapaId;
    this.amagarTotsElsSubdesplegables();

    if (!etapaId || !CATALEG_EDUCATIU[etapaId]) {
      this.restaurarDesplegablesInicials();
      this.notificarCanvi();
      return;
    }

    const etapa = CATALEG_EDUCATIU[etapaId];

    if (!etapa.teMateries) {
      this.contenidorMateria.classList.add("ocult");
      this.barraDesplegables.classList.add("sense-materia");
      this.labelExercici.textContent = "2. Exercici / Activitat";

      this.omplirSelect(
        this.selectExercici,
        etapa.exercicis,
        "-- Selecciona un exercici d'Infantil --"
      );
      this.selectExercici.disabled = false;
    } else {
      this.contenidorMateria.classList.remove("ocult");
      this.barraDesplegables.classList.remove("sense-materia");
      this.labelExercici.textContent = "3. Exercici / Activitat";

      this.omplirSelect(
        this.selectMateria,
        Object.values(etapa.materies),
        "-- Selecciona la matèria --"
      );
      this.selectMateria.disabled = false;

      this.buidarSelect(this.selectExercici, "-- Selecciona primer la matèria --");
      this.selectExercici.disabled = true;
    }

    this.notificarCanvi();
  }

  seleccionarMateria(materiaId) {
    this.reiniciarEstat({ etapaId: this.estat.etapaId, materiaId });
    this.selectMateria.value = materiaId;
    this.amagarTotsElsSubdesplegables();

    const etapa = CATALEG_EDUCATIU[this.estat.etapaId];
    if (!etapa || !etapa.teMateries || !materiaId || !etapa.materies[materiaId]) {
      this.buidarSelect(this.selectExercici, "-- Selecciona primer la matèria --");
      this.selectExercici.disabled = true;
      this.notificarCanvi();
      return;
    }

    this.omplirSelect(
      this.selectExercici,
      etapa.materies[materiaId].exercicis,
      "-- Selecciona l'exercici --"
    );
    this.selectExercici.disabled = false;

    this.notificarCanvi();
  }

  seleccionarExercici(exerciciId) {
    this.reiniciarEstat({
      etapaId: this.estat.etapaId,
      materiaId: this.estat.materiaId,
      exerciciId
    });
    this.selectExercici.value = exerciciId;
    this.amagarTotsElsSubdesplegables();

    const { exercici } = this.obtenirContextActual();

    if (exercici && exercici.teLectoescriptura) {
      this.mostrarDesplegableLectoTipus();
    } else if (exercici && exercici.teNombres) {
      this.mostrarDesplegableNombresSub();
    } else if (exercici && exercici.teAccentuacio) {
      this.mostrarDesplegableAccentuacio();
    } else if (exercici && exercici.teOperacions) {
      this.mostrarDesplegableOperacions();
    } else if (exercici && exercici.opcio) {
      this.mostrarDesplegableOpcio(exercici.opcio);
    }

    this.notificarCanvi();
  }

  // ---------------------------------------------------------------------------
  // Accentuació de paraules
  // ---------------------------------------------------------------------------

  seleccionarAccMode(modeId) {
    this.estat.accModeId = modeId;
    this.estat.accNormaId = "";
    this.selectAccMode.value = modeId;

    if (modeId === "normes") {
      this.mostrarSubdesplegable({
        contenidor: this.contenidorAccNorma,
        select: this.selectAccNorma,
        classeBarra: "amb-subnivells",
        llista: NORMES_OPCIONS,
        placeholder: "-- Selecciona el tipus de norma --"
      });
    } else {
      this.amagarDesplegableAccNorma();
    }

    this.notificarCanvi();
  }

  seleccionarAccNorma(normaId) {
    this.estat.accNormaId = normaId;
    this.selectAccNorma.value = normaId;
    this.notificarCanvi();
  }

  mostrarDesplegableAccentuacio() {
    this.mostrarSubdesplegable({
      contenidor: this.contenidorAccMode,
      select: this.selectAccMode,
      classeBarra: "amb-accentuacio",
      llista: ACCENTUACIO_MODES,
      placeholder: "-- Selecciona el mode --"
    });
    this.amagarDesplegableAccNorma();
  }

  amagarDesplegableAccNorma() {
    this.amagarSubdesplegable({
      contenidor: this.contenidorAccNorma,
      select: this.selectAccNorma,
      placeholder: "-- Selecciona la norma --"
    });
  }

  amagarDesplegableAccentuacio() {
    this.amagarSubdesplegable({
      contenidor: this.contenidorAccMode,
      select: this.selectAccMode,
      classesBarra: ["amb-accentuacio", "amb-subnivells"],
      placeholder: "-- Selecciona el mode --"
    });
    this.amagarDesplegableAccNorma();
  }

  // ---------------------------------------------------------------------------
  // Lectoescriptura
  // ---------------------------------------------------------------------------

  seleccionarLectoTipus(tipusId) {
    this.estat.lectoTipusId = tipusId;
    this.estat.lectoCaixaId = "";
    this.estat.lectoElementId = "";
    this.selectLectoTipus.value = tipusId;

    this.amagarDesplegableLectoCaixa();
    this.amagarDesplegableLectoElement();

    if (tipusId === "nombres") {
      this.labelLectoElement.textContent = "Nombres (0-9)";
      this.mostrarSubdesplegable({
        contenidor: this.contenidorLectoElement,
        select: this.selectLectoElement,
        classeBarra: "amb-subnivells",
        llista: NOMBRES_0_A_9,
        placeholder: "-- Selecciona un nombre (0-9) --"
      });
    } else if (tipusId === "lletres") {
      this.mostrarSubdesplegable({
        contenidor: this.contenidorLectoCaixa,
        select: this.selectLectoCaixa,
        classeBarra: "amb-subnivells",
        llista: LECTOESCRIPTURA_CAIXA,
        placeholder: "-- Majúscules o Minúscules --"
      });
    }

    this.notificarCanvi();
  }

  seleccionarLectoCaixa(caixaId) {
    this.estat.lectoCaixaId = caixaId;
    this.estat.lectoElementId = "";
    this.selectLectoCaixa.value = caixaId;

    if (!caixaId) {
      this.amagarDesplegableLectoElement();
      this.notificarCanvi();
      return;
    }

    const majuscules = caixaId === "majuscules";
    this.labelLectoElement.textContent = majuscules ? "Lletres (A-Z)" : "Lletres (a-z)";
    this.mostrarSubdesplegable({
      contenidor: this.contenidorLectoElement,
      select: this.selectLectoElement,
      classeBarra: "amb-subnivells",
      llista: majuscules ? LLETRES_A_Z_MAJUSCULES : LLETRES_A_Z_MINUSCULES,
      placeholder: majuscules ? "-- Selecciona una lletra (A-Z) --" : "-- Selecciona una lletra (a-z) --"
    });
    this.notificarCanvi();
  }

  seleccionarLectoElement(elementId) {
    this.estat.lectoElementId = elementId;
    this.selectLectoElement.value = elementId;
    this.notificarCanvi();
  }

  mostrarDesplegableLectoTipus() {
    this.mostrarSubdesplegable({
      contenidor: this.contenidorLectoTipus,
      select: this.selectLectoTipus,
      classeBarra: "amb-lectoescriptura",
      llista: LECTOESCRIPTURA_OPCIONS,
      placeholder: "-- Selecciona què vols treballar --"
    });
  }

  amagarDesplegableLectoCaixa() {
    this.amagarSubdesplegable({
      contenidor: this.contenidorLectoCaixa,
      select: this.selectLectoCaixa,
      placeholder: "-- Majúscules o Minúscules --"
    });
  }

  amagarDesplegableLectoElement() {
    this.amagarSubdesplegable({
      contenidor: this.contenidorLectoElement,
      select: this.selectLectoElement,
      placeholder: "-- Selecciona --"
    });
  }

  amagarDesplegableLectoescriptura() {
    this.amagarSubdesplegable({
      contenidor: this.contenidorLectoTipus,
      select: this.selectLectoTipus,
      classesBarra: ["amb-lectoescriptura", "amb-subnivells"],
      placeholder: "-- Selecciona què vols treballar --"
    });
    this.amagarDesplegableLectoCaixa();
    this.amagarDesplegableLectoElement();
  }

  // ---------------------------------------------------------------------------
  // Nombres d'Infantil: desplegable «3. Subactivitat»
  // ---------------------------------------------------------------------------

  seleccionarNombresSub(subId) {
    this.estat.nombresSubId = subId;
    this.selectNombresSub.value = subId;
    this.notificarCanvi();
  }

  mostrarDesplegableNombresSub() {
    this.mostrarSubdesplegable({
      contenidor: this.contenidorNombresSub,
      select: this.selectNombresSub,
      classeBarra: "amb-nombres-sub",
      llista: NOMBRES_SUBACTIVITATS,
      placeholder: "-- Selecciona la subactivitat --"
    });
  }

  amagarDesplegableNombresSub() {
    this.amagarSubdesplegable({
      contenidor: this.contenidorNombresSub,
      select: this.selectNombresSub,
      classesBarra: ["amb-nombres-sub"],
      placeholder: "-- Selecciona la subactivitat --"
    });
  }

  // ---------------------------------------------------------------------------
  // Operacions (nombres i fraccions), denominador i nombre de xifres
  // ---------------------------------------------------------------------------

  seleccionarOperacio(operacioId) {
    Object.assign(this.estat, { operacioId, denominadorId: "", xifresId: "", opcioId: "" });
    this.selectOperacio.value = operacioId;

    const { exercici, operacio } = this.obtenirContextActual();
    const idOperacio = operacio ? operacio.id : null;

    const aplicaDenominador =
      Boolean(exercici && exercici.teDenominadorEnSumaResta) &&
      (idOperacio === "sumes" || idOperacio === "restes");

    if (aplicaDenominador) {
      this.mostrarDesplegableDenominador();
    } else {
      this.amagarDesplegableDenominador();
    }

    const aplicaXifres =
      Boolean(exercici && exercici.id === "operacions-nombres") &&
      OPERACIONS_AMB_XIFRES.includes(idOperacio);

    if (aplicaXifres) {
      this.mostrarDesplegableXifres();
    } else {
      this.amagarDesplegableXifres();
    }

    this.notificarCanvi();
  }

  seleccionarDenominador(denominadorId) {
    this.estat.denominadorId = denominadorId;
    this.selectDenominador.value = denominadorId;
    this.notificarCanvi();
  }

  seleccionarXifres(xifresId) {
    this.estat.xifresId = xifresId;
    this.selectXifres.value = xifresId;
    this.notificarCanvi();
  }

  seleccionarOpcio(opcioId) {
    this.estat.opcioId = opcioId;
    this.selectOpcio.value = opcioId;
    this.notificarCanvi();
  }

  mostrarDesplegableOperacions() {
    this.mostrarSubdesplegable({
      contenidor: this.contenidorOperacio,
      select: this.selectOperacio,
      classeBarra: "amb-operacions",
      llista: OPERACIONS_DISPONIBLES,
      placeholder: "-- Selecciona l'operació --"
    });
  }

  amagarDesplegableOperacions() {
    this.amagarSubdesplegable({
      contenidor: this.contenidorOperacio,
      select: this.selectOperacio,
      classesBarra: ["amb-operacions"],
      placeholder: "-- Selecciona l'operació --"
    });
  }

  mostrarDesplegableDenominador() {
    this.mostrarSubdesplegable({
      contenidor: this.contenidorDenominador,
      select: this.selectDenominador,
      classeBarra: "amb-denominador",
      llista: DENOMINADORS_DISPONIBLES,
      placeholder: "-- Selecciona el denominador --"
    });
  }

  amagarDesplegableDenominador() {
    this.amagarSubdesplegable({
      contenidor: this.contenidorDenominador,
      select: this.selectDenominador,
      classesBarra: ["amb-denominador"],
      placeholder: "-- Selecciona el denominador --"
    });
  }

  mostrarDesplegableXifres() {
    this.mostrarSubdesplegable({
      contenidor: this.contenidorXifres,
      select: this.selectXifres,
      classeBarra: "amb-xifres",
      llista: XIFRES_DISPONIBLES,
      placeholder: "-- Selecciona el nombre de xifres --"
    });
  }

  amagarDesplegableXifres() {
    this.amagarSubdesplegable({
      contenidor: this.contenidorXifres,
      select: this.selectXifres,
      classesBarra: ["amb-xifres"],
      placeholder: "-- Selecciona el nombre de xifres --"
    });
  }

  // ---------------------------------------------------------------------------
  // Opció específica de l'exercici (Nivell / Grau / Operacions / Mètodes)
  // ---------------------------------------------------------------------------

  mostrarDesplegableOpcio(opcio) {
    this.labelOpcio.textContent = opcio.etiqueta;
    this.mostrarSubdesplegable({
      contenidor: this.contenidorOpcio,
      select: this.selectOpcio,
      classeBarra: "amb-opcio",
      llista: opcio.opcions,
      placeholder: opcio.placeholder
    });
  }

  amagarDesplegableOpcio() {
    this.amagarSubdesplegable({
      contenidor: this.contenidorOpcio,
      select: this.selectOpcio,
      classesBarra: ["amb-opcio"],
      placeholder: "-- Selecciona --"
    });
  }

  // ---------------------------------------------------------------------------
  // Reinici i utilitats de <select>
  // ---------------------------------------------------------------------------

  reiniciar() {
    this.seleccionarEtapa("");
  }

  restaurarDesplegablesInicials() {
    this.contenidorMateria.classList.remove("ocult");
    for (const classe of [
      "sense-materia",
      "amb-operacions",
      "amb-denominador",
      "amb-xifres",
      "amb-opcio",
      "amb-lectoescriptura",
      "amb-accentuacio",
      "amb-subnivells"
    ]) {
      this.barraDesplegables.classList.remove(classe);
    }
    this.labelExercici.textContent = "3. Exercici / Activitat";

    this.buidarSelect(this.selectMateria, "-- Selecciona primer l'etapa --");
    this.selectMateria.disabled = true;

    this.buidarSelect(this.selectExercici, "-- Selecciona exercici --");
    this.selectExercici.disabled = true;
  }

  omplirSelect(elementSelect, llistaOpcions, textPerDefecte) {
    elementSelect.innerHTML = "";
    const optDefault = document.createElement("option");
    optDefault.value = "";
    optDefault.textContent = textPerDefecte;
    elementSelect.appendChild(optDefault);

    for (const item of llistaOpcions) {
      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = item.nom;
      elementSelect.appendChild(opt);
    }
  }

  buidarSelect(elementSelect, textPerDefecte) {
    elementSelect.innerHTML = "";
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = textPerDefecte;
    elementSelect.appendChild(opt);
  }

  // ---------------------------------------------------------------------------
  // Context de la selecció actual
  // ---------------------------------------------------------------------------

  obtenirContextActual() {
    const {
      etapaId, materiaId, exerciciId,
      lectoTipusId, lectoCaixaId, lectoElementId,
      accModeId, accNormaId,
      operacioId, denominadorId, xifresId, opcioId,
      nombresSubId
    } = this.estat;

    const etapa = etapaId ? CATALEG_EDUCATIU[etapaId] : null;
    const materia = etapa && etapa.teMateries && materiaId ? etapa.materies[materiaId] : null;

    let exercici = null;
    if (etapa && exerciciId) {
      const fontExercicis = etapa.teMateries ? (materia ? materia.exercicis : []) : etapa.exercicis;
      exercici = fontExercicis.find((ex) => ex.id === exerciciId) || null;
    }

    const lectoTipus =
      exercici && exercici.teLectoescriptura && lectoTipusId
        ? LECTOESCRIPTURA_OPCIONS.find((t) => t.id === lectoTipusId) || null
        : null;

    const lectoCaixa =
      lectoTipus && lectoTipus.id === "lletres" && lectoCaixaId
        ? LECTOESCRIPTURA_CAIXA.find((c) => c.id === lectoCaixaId) || null
        : null;

    let fontElements = [];
    if (lectoTipus && lectoTipus.id === "nombres") {
      fontElements = NOMBRES_0_A_9;
    } else if (lectoTipus && lectoTipus.id === "lletres" && lectoCaixa) {
      fontElements = lectoCaixa.id === "majuscules" ? LLETRES_A_Z_MAJUSCULES : LLETRES_A_Z_MINUSCULES;
    }

    const lectoElement =
      lectoElementId && fontElements.length
        ? fontElements.find((el) => el.id === lectoElementId) || null
        : null;

    const accMode =
      exercici && exercici.teAccentuacio && accModeId
        ? ACCENTUACIO_MODES.find((m) => m.id === accModeId) || null
        : null;

    const accNorma =
      accMode && accMode.id === "normes" && accNormaId !== ""
        ? NORMES_OPCIONS.find((n) => n.id === accNormaId) || null
        : null;

    const operacio =
      exercici && exercici.teOperacions && operacioId
        ? OPERACIONS_DISPONIBLES.find((op) => op.id === operacioId) || null
        : null;

    const xifres =
      exercici &&
      exercici.id === "operacions-nombres" &&
      operacio &&
      OPERACIONS_AMB_XIFRES.includes(operacio.id) &&
      xifresId
        ? Number(xifresId)
        : null;

    const aplicaDenominador =
      Boolean(exercici && exercici.teDenominadorEnSumaResta) &&
      Boolean(operacio && (operacio.id === "sumes" || operacio.id === "restes"));

    const denominador =
      aplicaDenominador && denominadorId
        ? DENOMINADORS_DISPONIBLES.find((den) => den.id === denominadorId) || null
        : null;

    const opcio =
      exercici && exercici.opcio && opcioId
        ? exercici.opcio.opcions.find((o) => o.id === opcioId) || null
        : null;

    const nombresSub =
      exercici && exercici.teNombres && nombresSubId
        ? NOMBRES_SUBACTIVITATS.find((s) => s.id === nombresSubId) || null
        : null;

    // El catàleg decideix quina activitat toca segons el que s'ha triat.
    exercici = resoldreDemoTipus(exercici, { operacio, xifresId, denominador, opcio, nombresSub });

    return {
      etapa,
      materia,
      exercici,
      lectoTipus,
      lectoCaixa,
      lectoElement,
      accMode,
      accNorma,
      operacio,
      denominador,
      xifres,
      opcio,
      nombresSub
    };
  }

  notificarCanvi() {
    if (typeof this.onCanviSeleccio === "function") {
      this.onCanviSeleccio(this.obtenirContextActual());
    }
  }
}
