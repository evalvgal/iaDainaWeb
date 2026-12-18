import {
  muntarSimulador, netejarEinesDibuixCapcalera,
  muntarLectoescriptura, netejarEinesLectoescripturaCapcalera,
  muntarAccentuacio, netejarEinesAccentuacioCapcalera,
  muntarDiacritics, netejarEinesDiacriticsCapcalera,
  muntarDiftongsHiat, netejarEinesDiftongsCapcalera,
  muntarDUC, netejarEinesDUCCapcalera,
  muntarConcepteUDC, netejarEinesConcepteUDCCapcalera,
  muntarFactorsPrimers, netejarEinesFactorsPrimersCapcalera,
  muntarMcmMcd, netejarEinesMcmMcdCapcalera,
  muntarSumesPortades, netejarEinesSumesPortadesCapcalera,
  muntarRestesPortades, netejarEinesRestesPortadesCapcalera,
  muntarMultiplicacions, netejarEinesMultiplicacionsCapcalera,
  muntarDivisions,
  muntarFraccions,
  muntarAnalisiSintactica,
  muntarEquacions,
  muntarPolinomis,
  muntarSistemes,
  muntarDerivades,
  muntarIntegrals
} from "./activitats.js";

export class RenderitzadorVistes {
  constructor(contenidorPrincipal, { onAccedirEtapa }) {
    this.contenidor = contenidorPrincipal;
    this.onAccedirEtapa = onAccedirEtapa;
  }

  netejarTotesLesEinesCapcalera() {
    netejarEinesDibuixCapcalera();
    netejarEinesLectoescripturaCapcalera();
    netejarEinesAccentuacioCapcalera();
    netejarEinesDiacriticsCapcalera();
    netejarEinesDiftongsCapcalera();
    netejarEinesDUCCapcalera();
    netejarEinesConcepteUDCCapcalera();
    netejarEinesFactorsPrimersCapcalera();
    netejarEinesMcmMcdCapcalera();
    netejarEinesSumesPortadesCapcalera();
    netejarEinesRestesPortadesCapcalera();
    netejarEinesMultiplicacionsCapcalera();
  }

  renderitzar(context) {
    const { exercici } = context || {};

    this.netejarTotesLesEinesCapcalera();

    if (!exercici || !exercici.demoTipus) {
      this.contenidor.innerHTML = "";
      return;
    }

    this.contenidor.innerHTML = `<div id="contenidor-simulador"></div>`;
    const contenidorSimulador = document.getElementById("contenidor-simulador");

    if (exercici.demoTipus === "lectoescriptura") {
      muntarLectoescriptura(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "accentuacio") {
      muntarAccentuacio(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "diacritics") {
      muntarDiacritics(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "diftongs-hiats") {
      muntarDiftongsHiat(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "regla-duc") {
      muntarDUC(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "concepte-udc") {
      muntarConcepteUDC(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "factors-primers") {
      muntarFactorsPrimers(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "mcm-mcd") {
      muntarMcmMcd(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "sumes-portades") {
      muntarSumesPortades(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "restes-portades") {
      muntarRestesPortades(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "multiplicacions-portades") {
      muntarMultiplicacions(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "divisions-pas-a-pas") {
      muntarDivisions(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus.startsWith("fraccions-")) {
      muntarFraccions(context, contenidorSimulador);
      return;
    }

    const muntadorsEso = {
      "eso-analisi-sintactica": muntarAnalisiSintactica,
      "eso-equacions": muntarEquacions,
      "eso-polinomis": muntarPolinomis,
      "eso-sistemes": muntarSistemes,
      "batx-derivades": muntarDerivades,
      "batx-integrals": muntarIntegrals
    };
    if (muntadorsEso[exercici.demoTipus]) {
      muntadorsEso[exercici.demoTipus](context, contenidorSimulador);
      return;
    }

    muntarSimulador(exercici.demoTipus, contenidorSimulador);
  }
}
