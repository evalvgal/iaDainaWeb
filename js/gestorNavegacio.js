import {
  CATALEG_EDUCATIU,
  OPERACIONS_DISPONIBLES,
  DENOMINADORS_DISPONIBLES,
  XIFRES_DISPONIBLES,
  LECTOESCRIPTURA_OPCIONS,
  LECTOESCRIPTURA_CAIXA,
  NOMBRES_0_A_9,
  LLETRES_A_Z_MAJUSCULES,
  LLETRES_A_Z_MINUSCULES,
  ACCENTUACIO_MODES
} from "./catalegEducatiu.js";
import { NORMES_ACCENTUACIO } from "./accentuacio.js";

const OPERACIONS_AMB_XIFRES = ["multiplicacions", "divisions"];

const NORMES_OPCIONS = NORMES_ACCENTUACIO.map((norma, idx) => ({
  id: String(idx),
  nom: norma.tipus
}));

export class GestorNavegacio {
  constructor({ onCanviSeleccio }) {
    this.onCanviSeleccio = onCanviSeleccio;

    this.barraDesplegables = document.querySelector(".barra-desplegables");
    this.selectEtapa = document.getElementById("select-etapa");
    this.contenidorMateria = document.getElementById("contenidor-materia");
    this.selectMateria = document.getElementById("select-materia");
    this.labelExercici = document.getElementById("label-exercici");
    this.selectExercici = document.getElementById("select-exercici");

    this.contenidorLectoTipus = document.getElementById("contenidor-lecto-tipus");
    this.selectLectoTipus = document.getElementById("select-lecto-tipus");
    this.contenidorLectoCaixa = document.getElementById("contenidor-lecto-caixa");
    this.selectLectoCaixa = document.getElementById("select-lecto-caixa");
    this.contenidorLectoElement = document.getElementById("contenidor-lecto-element");
    this.labelLectoElement = document.getElementById("label-lecto-element");
    this.selectLectoElement = document.getElementById("select-lecto-element");

    this.contenidorAccMode = document.getElementById("contenidor-accentuacio-mode");
    this.selectAccMode = document.getElementById("select-accentuacio-mode");
    this.contenidorAccNorma = document.getElementById("contenidor-accentuacio-norma");
    this.selectAccNorma = document.getElementById("select-accentuacio-norma");

    this.contenidorOperacio = document.getElementById("contenidor-operacio");
    this.selectOperacio = document.getElementById("select-operacio");
    this.contenidorDenominador = document.getElementById("contenidor-denominador");
    this.selectDenominador = document.getElementById("select-denominador");
    this.contenidorXifres = document.getElementById("contenidor-xifres");
    this.selectXifres = document.getElementById("select-xifres");
    this.contenidorOpcio = document.getElementById("contenidor-opcio");
    this.labelOpcio = document.getElementById("label-opcio");
    this.selectOpcio = document.getElementById("select-opcio");

    this.estat = {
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
      opcioId: ""
    };

    this.vincularEsdeveniments();
  }

  vincularEsdeveniments() {
    this.selectEtapa.addEventListener("change", () => {
      this.seleccionarEtapa(this.selectEtapa.value);
    });

    this.selectMateria.addEventListener("change", () => {
      this.seleccionarMateria(this.selectMateria.value);
    });

    this.selectExercici.addEventListener("change", () => {
      this.seleccionarExercici(this.selectExercici.value);
    });

    this.selectLectoTipus.addEventListener("change", () => {
      this.seleccionarLectoTipus(this.selectLectoTipus.value);
    });

    this.selectLectoCaixa.addEventListener("change", () => {
      this.seleccionarLectoCaixa(this.selectLectoCaixa.value);
    });

    this.selectLectoElement.addEventListener("change", () => {
      this.seleccionarLectoElement(this.selectLectoElement.value);
    });

    this.selectAccMode.addEventListener("change", () => {
      this.seleccionarAccMode(this.selectAccMode.value);
    });

    this.selectAccNorma.addEventListener("change", () => {
      this.seleccionarAccNorma(this.selectAccNorma.value);
    });

    this.selectOperacio.addEventListener("change", () => {
      this.seleccionarOperacio(this.selectOperacio.value);
    });

    this.selectDenominador.addEventListener("change", () => {
      this.seleccionarDenominador(this.selectDenominador.value);
    });

    this.selectXifres.addEventListener("change", () => {
      this.seleccionarXifres(this.selectXifres.value);
    });

    this.selectOpcio.addEventListener("change", () => {
      this.seleccionarOpcio(this.selectOpcio.value);
    });
  }

  amagarTotsElsSubdesplegables() {
    this.amagarDesplegableOpcio();
    this.amagarDesplegableXifres();
    this.amagarDesplegableLectoescriptura();
    this.amagarDesplegableAccentuacio();
    this.amagarDesplegableOperacions();
    this.amagarDesplegableDenominador();
  }

  seleccionarEtapa(etapaId) {
    this.estat = {
      etapaId,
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
      opcioId: ""
    };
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

      const llistaMateries = Object.values(etapa.materies);
      this.omplirSelect(
        this.selectMateria,
        llistaMateries,
        "-- Selecciona la matèria --"
      );
      this.selectMateria.disabled = false;

      this.buidarSelect(this.selectExercici, "-- Selecciona primer la matèria --");
      this.selectExercici.disabled = true;
    }

    this.notificarCanvi();
  }

  seleccionarMateria(materiaId) {
    this.estat.materiaId = materiaId;
    this.estat.exerciciId = "";
    this.estat.lectoTipusId = "";
    this.estat.lectoCaixaId = "";
    this.estat.lectoElementId = "";
    this.estat.accModeId = "";
    this.estat.accNormaId = "";
    this.estat.operacioId = "";
    this.estat.denominadorId = "";
    this.estat.xifresId = "";
    this.estat.opcioId = "";
    this.selectMateria.value = materiaId;
    this.amagarTotsElsSubdesplegables();

    const etapa = CATALEG_EDUCATIU[this.estat.etapaId];
    if (!etapa || !etapa.teMateries || !materiaId || !etapa.materies[materiaId]) {
      this.buidarSelect(this.selectExercici, "-- Selecciona primer la matèria --");
      this.selectExercici.disabled = true;
      this.notificarCanvi();
      return;
    }

    const exercicis = etapa.materies[materiaId].exercicis;
    this.omplirSelect(
      this.selectExercici,
      exercicis,
      "-- Selecciona l'exercici --"
    );
    this.selectExercici.disabled = false;

    this.notificarCanvi();
  }

  seleccionarExercici(exerciciId) {
    this.estat.exerciciId = exerciciId;
    this.estat.lectoTipusId = "";
    this.estat.lectoCaixaId = "";
    this.estat.lectoElementId = "";
    this.estat.accModeId = "";
    this.estat.accNormaId = "";
    this.estat.operacioId = "";
    this.estat.denominadorId = "";
    this.estat.xifresId = "";
    this.estat.opcioId = "";
    this.selectExercici.value = exerciciId;
    this.amagarTotsElsSubdesplegables();

    const { exercici } = this.obtenirContextActual();

    if (exercici && exercici.teLectoescriptura) {
      this.mostrarDesplegableLectoTipus();
    } else if (exercici && exercici.teAccentuacio) {
      this.mostrarDesplegableAccentuacio();
    } else if (exercici && exercici.teOperacions) {
      this.mostrarDesplegableOperacions();
    } else if (exercici && exercici.opcio) {
      this.mostrarDesplegableOpcio(exercici.opcio);
    }

    this.notificarCanvi();
  }

  seleccionarAccMode(modeId) {
    this.estat.accModeId = modeId;
    this.estat.accNormaId = "";
    this.selectAccMode.value = modeId;

    if (modeId === "normes") {
      this.omplirSelect(
        this.selectAccNorma,
        NORMES_OPCIONS,
        "-- Selecciona el tipus de norma --"
      );
      this.selectAccNorma.disabled = false;
      this.contenidorAccNorma.classList.remove("ocult");
      this.barraDesplegables.classList.add("amb-subnivells");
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
    this.contenidorAccMode.classList.remove("ocult");
    this.barraDesplegables.classList.add("amb-accentuacio");
    this.omplirSelect(
      this.selectAccMode,
      ACCENTUACIO_MODES,
      "-- Selecciona el mode --"
    );
    this.selectAccMode.disabled = false;
    this.amagarDesplegableAccNorma();
  }

  amagarDesplegableAccNorma() {
    this.contenidorAccNorma.classList.add("ocult");
    this.buidarSelect(this.selectAccNorma, "-- Selecciona la norma --");
    this.selectAccNorma.disabled = true;
  }

  amagarDesplegableAccentuacio() {
    this.contenidorAccMode.classList.add("ocult");
    this.barraDesplegables.classList.remove("amb-accentuacio");
    this.barraDesplegables.classList.remove("amb-subnivells");
    this.buidarSelect(this.selectAccMode, "-- Selecciona el mode --");
    this.selectAccMode.disabled = true;
    this.amagarDesplegableAccNorma();
  }

  seleccionarLectoTipus(tipusId) {
    this.estat.lectoTipusId = tipusId;
    this.estat.lectoCaixaId = "";
    this.estat.lectoElementId = "";
    this.selectLectoTipus.value = tipusId;

    this.amagarDesplegableLectoCaixa();
    this.amagarDesplegableLectoElement();

    if (tipusId === "nombres") {
      this.labelLectoElement.textContent = "Nombres (0-9)";
      this.omplirSelect(
        this.selectLectoElement,
        NOMBRES_0_A_9,
        "-- Selecciona un nombre (0-9) --"
      );
      this.selectLectoElement.disabled = false;
      this.contenidorLectoElement.classList.remove("ocult");
      this.barraDesplegables.classList.add("amb-subnivells");
    } else if (tipusId === "lletres") {
      this.omplirSelect(
        this.selectLectoCaixa,
        LECTOESCRIPTURA_CAIXA,
        "-- Majúscules o Minúscules --"
      );
      this.selectLectoCaixa.disabled = false;
      this.contenidorLectoCaixa.classList.remove("ocult");
      this.barraDesplegables.classList.add("amb-subnivells");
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

    if (caixaId === "majuscules") {
      this.labelLectoElement.textContent = "Lletres (A-Z)";
      this.omplirSelect(
        this.selectLectoElement,
        LLETRES_A_Z_MAJUSCULES,
        "-- Selecciona una lletra (A-Z) --"
      );
    } else if (caixaId === "minuscules") {
      this.labelLectoElement.textContent = "Lletres (a-z)";
      this.omplirSelect(
        this.selectLectoElement,
        LLETRES_A_Z_MINUSCULES,
        "-- Selecciona una lletra (a-z) --"
      );
    }

    this.selectLectoElement.disabled = false;
    this.contenidorLectoElement.classList.remove("ocult");
    this.barraDesplegables.classList.add("amb-subnivells");
    this.notificarCanvi();
  }

  seleccionarLectoElement(elementId) {
    this.estat.lectoElementId = elementId;
    this.selectLectoElement.value = elementId;
    this.notificarCanvi();
  }

  seleccionarOperacio(operacioId) {
    this.estat.operacioId = operacioId;
    this.estat.denominadorId = "";
    this.estat.xifresId = "";
    this.estat.opcioId = "";
    this.selectOperacio.value = operacioId;

    const { exercici, operacio } = this.obtenirContextActual();
    const aplicaDenominador =
      Boolean(exercici && exercici.teDenominadorEnSumaResta) &&
      Boolean(operacio && (operacio.id === "sumes" || operacio.id === "restes"));

    if (aplicaDenominador) {
      this.mostrarDesplegableDenominador();
    } else {
      this.amagarDesplegableDenominador();
    }

    const aplicaXifres =
      Boolean(exercici && exercici.id === "operacions-nombres") &&
      Boolean(operacio && OPERACIONS_AMB_XIFRES.includes(operacio.id));

    if (aplicaXifres) {
      this.mostrarDesplegableXifres();
    } else {
      this.amagarDesplegableXifres();
    }

    this.notificarCanvi();
  }

  seleccionarOpcio(opcioId) {
    this.estat.opcioId = opcioId;
    this.selectOpcio.value = opcioId;
    this.notificarCanvi();
  }

  mostrarDesplegableOpcio(opcio) {
    this.contenidorOpcio.classList.remove("ocult");
    this.barraDesplegables.classList.add("amb-opcio");
    this.labelOpcio.textContent = opcio.etiqueta;
    this.omplirSelect(this.selectOpcio, opcio.opcions, opcio.placeholder);
    this.selectOpcio.disabled = false;
  }

  amagarDesplegableOpcio() {
    this.contenidorOpcio.classList.add("ocult");
    this.barraDesplegables.classList.remove("amb-opcio");
    this.buidarSelect(this.selectOpcio, "-- Selecciona --");
    this.selectOpcio.disabled = true;
  }

  seleccionarXifres(xifresId) {
    this.estat.xifresId = xifresId;
    this.selectXifres.value = xifresId;
    this.notificarCanvi();
  }

  mostrarDesplegableXifres() {
    this.contenidorXifres.classList.remove("ocult");
    this.barraDesplegables.classList.add("amb-xifres");
    this.omplirSelect(
      this.selectXifres,
      XIFRES_DISPONIBLES,
      "-- Selecciona el nombre de xifres --"
    );
    this.selectXifres.disabled = false;
  }

  amagarDesplegableXifres() {
    this.contenidorXifres.classList.add("ocult");
    this.barraDesplegables.classList.remove("amb-xifres");
    this.barraDesplegables.classList.remove("amb-opcio");
    this.buidarSelect(this.selectXifres, "-- Selecciona el nombre de xifres --");
    this.selectXifres.disabled = true;
  }

  seleccionarDenominador(denominadorId) {
    this.estat.denominadorId = denominadorId;
    this.selectDenominador.value = denominadorId;
    this.notificarCanvi();
  }

  mostrarDesplegableLectoTipus() {
    this.contenidorLectoTipus.classList.remove("ocult");
    this.barraDesplegables.classList.add("amb-lectoescriptura");
    this.omplirSelect(
      this.selectLectoTipus,
      LECTOESCRIPTURA_OPCIONS,
      "-- Selecciona què vols treballar --"
    );
    this.selectLectoTipus.disabled = false;
  }

  amagarDesplegableLectoCaixa() {
    this.contenidorLectoCaixa.classList.add("ocult");
    this.buidarSelect(this.selectLectoCaixa, "-- Majúscules o Minúscules --");
    this.selectLectoCaixa.disabled = true;
  }

  amagarDesplegableLectoElement() {
    this.contenidorLectoElement.classList.add("ocult");
    this.buidarSelect(this.selectLectoElement, "-- Selecciona --");
    this.selectLectoElement.disabled = true;
  }

  amagarDesplegableLectoescriptura() {
    this.contenidorLectoTipus.classList.add("ocult");
    this.barraDesplegables.classList.remove("amb-lectoescriptura");
    this.barraDesplegables.classList.remove("amb-subnivells");
    this.buidarSelect(this.selectLectoTipus, "-- Selecciona què vols treballar --");
    this.selectLectoTipus.disabled = true;
    this.amagarDesplegableLectoCaixa();
    this.amagarDesplegableLectoElement();
  }

  mostrarDesplegableOperacions() {
    this.contenidorOperacio.classList.remove("ocult");
    this.barraDesplegables.classList.add("amb-operacions");
    this.omplirSelect(
      this.selectOperacio,
      OPERACIONS_DISPONIBLES,
      "-- Selecciona l'operació --"
    );
    this.selectOperacio.disabled = false;
  }

  amagarDesplegableOperacions() {
    this.contenidorOperacio.classList.add("ocult");
    this.barraDesplegables.classList.remove("amb-operacions");
    this.buidarSelect(this.selectOperacio, "-- Selecciona l'operació --");
    this.selectOperacio.disabled = true;
  }

  mostrarDesplegableDenominador() {
    this.contenidorDenominador.classList.remove("ocult");
    this.barraDesplegables.classList.add("amb-denominador");
    this.omplirSelect(
      this.selectDenominador,
      DENOMINADORS_DISPONIBLES,
      "-- Selecciona el denominador --"
    );
    this.selectDenominador.disabled = false;
  }

  amagarDesplegableDenominador() {
    this.contenidorDenominador.classList.add("ocult");
    this.barraDesplegables.classList.remove("amb-denominador");
    this.buidarSelect(this.selectDenominador, "-- Selecciona el denominador --");
    this.selectDenominador.disabled = true;
  }

  reiniciar() {
    this.seleccionarEtapa("");
  }

  restaurarDesplegablesInicials() {
    this.contenidorMateria.classList.remove("ocult");
    this.barraDesplegables.classList.remove("sense-materia");
    this.barraDesplegables.classList.remove("amb-operacions");
    this.barraDesplegables.classList.remove("amb-denominador");
    this.barraDesplegables.classList.remove("amb-xifres");
    this.barraDesplegables.classList.remove("amb-opcio");
    this.barraDesplegables.classList.remove("amb-lectoescriptura");
    this.barraDesplegables.classList.remove("amb-accentuacio");
    this.barraDesplegables.classList.remove("amb-subnivells");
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
    elementSelect.innerHTML = `<option value="">${textPerDefecte}</option>`;
  }

  obtenirContextActual() {
    const {
      etapaId,
      materiaId,
      exerciciId,
      lectoTipusId,
      lectoCaixaId,
      lectoElementId,
      accModeId,
      accNormaId,
      operacioId,
      denominadorId,
      xifresId,
      opcioId
    } = this.estat;

    let opcio = null;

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
      fontElements =
        lectoCaixa.id === "majuscules" ? LLETRES_A_Z_MAJUSCULES : LLETRES_A_Z_MINUSCULES;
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

    if (exercici && exercici.id === "operacions-nombres") {
      const demoPerOperacio = {
        sumes: "sumes-portades",
        restes: "restes-portades",
        multiplicacions: xifresId ? "multiplicacions-portades" : null,
        divisions: xifresId ? "divisions-pas-a-pas" : null
      };
      exercici = {
        ...exercici,
        demoTipus: operacio ? (demoPerOperacio[operacio.id] || null) : null
      };
    }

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

    if (exercici && exercici.opcio) {
      const opcioTriada = opcioId
        ? exercici.opcio.opcions.find((o) => o.id === opcioId) || null
        : null;
      exercici = { ...exercici, demoTipus: opcioTriada ? exercici.demoBase : null };
      opcio = opcioTriada;
    }

    if (exercici && exercici.id === "operacions-fraccions") {
      const demoFraccions = {
        sumes: denominador ? "fraccions-suma" : null,
        restes: denominador ? "fraccions-resta" : null,
        multiplicacions: "fraccions-multiplicacio",
        divisions: "fraccions-divisio"
      };
      exercici = {
        ...exercici,
        demoTipus: operacio ? (demoFraccions[operacio.id] || null) : null
      };
    }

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
      opcio
    };
  }

  notificarCanvi() {
    const context = this.obtenirContextActual();
    if (typeof this.onCanviSeleccio === "function") {
      this.onCanviSeleccio(context);
    }
  }
}
