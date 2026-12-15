import { muntarSimulador, netejarEinesDibuixCapcalera } from "./simuladors.js";
import { muntarLectoescriptura, netejarEinesLectoescripturaCapcalera } from "./lectoescriptura.js";
import { muntarAccentuacio, netejarEinesAccentuacioCapcalera } from "./accentuacio.js";
import { muntarDiacritics, netejarEinesDiacriticsCapcalera } from "./diacritics.js";
import { muntarDiftongsHiat, netejarEinesDiftongsCapcalera } from "./diftongs_hiats.js";
import { muntarDUC, netejarEinesDUCCapcalera } from "./duc.js";
import { muntarConcepteUDC, netejarEinesConcepteUDCCapcalera } from "./concepteUDC.js";
import { muntarFactorsPrimers, netejarEinesFactorsPrimersCapcalera } from "./factors_primers.js";
import { muntarMcmMcd, netejarEinesMcmMcdCapcalera } from "./mcm_mcd.js";
import { muntarSumesPortades, netejarEinesSumesPortadesCapcalera } from "./sumes_portades.js";
import { muntarRestesPortades, netejarEinesRestesPortadesCapcalera } from "./restes_portades.js";
import { muntarMultiplicacions, netejarEinesMultiplicacionsCapcalera } from "./multiplicacions.js";
import { muntarDivisions } from "./divisions.js";
import { muntarFraccions } from "./fraccions.js";
import { muntarAnalisiSintactica } from "./eso_analisi_sintactica.js";
import { muntarEquacions } from "./eso_equacions.js";
import { muntarPolinomis } from "./eso_polinomis.js";
import { muntarSistemes } from "./eso_sistemes.js";
import { muntarDerivades } from "./batx_derivades.js";
import { muntarIntegrals } from "./batx_integrals.js";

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
