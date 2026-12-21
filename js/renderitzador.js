import {
  muntarSimulador,
  muntarLectoescriptura,
  muntarParaules,
  muntarNombres,
  muntarAccentuacio,
  muntarDiacritics,
  muntarDiftongsHiat,
  muntarDUC,
  muntarConcepteUDC,
  muntarFactorsPrimers,
  muntarMcmMcd,
  muntarSumesPortades,
  muntarRestesPortades,
  muntarMultiplicacions,
  muntarDivisions,
  muntarFraccions,
  muntarAnalisiSintactica,
  muntarEquacions,
  muntarPolinomis,
  muntarSistemes,
  muntarDerivades,
  muntarIntegrals
} from "./activitats.js";
import { netejarEinesCapcalera } from "./utilitats_activitats.js";

/**
 * Registre d'activitats: `demoTipus` (definit al catàleg) → funció de muntatge.
 * Per afegir una activitat nova: importar-la a `activitats.js` i afegir-la aquí.
 * Cada funció rep `(context, contenidor)`.
 */
const MUNTADORS = {
  // Infantil
  "dibuix": (_context, contenidor) => muntarSimulador("dibuix", contenidor),
  "lectoescriptura": muntarLectoescriptura,
  "paraules": muntarParaules,
  "nombres-sillabes": muntarNombres,
  "nombres-anterior-posterior": muntarNombres,
  "nombres-descomposicio": muntarNombres,

  // Primària · Llengua
  "accentuacio": muntarAccentuacio,
  "diacritics": muntarDiacritics,
  "diftongs-hiats": muntarDiftongsHiat,
  "regla-duc": muntarDUC,

  // Primària · Matemàtiques
  "concepte-udc": muntarConcepteUDC,
  "factors-primers": muntarFactorsPrimers,
  "mcm-mcd": muntarMcmMcd,
  "sumes-portades": muntarSumesPortades,
  "restes-portades": muntarRestesPortades,
  "multiplicacions-portades": muntarMultiplicacions,
  "divisions-pas-a-pas": muntarDivisions,
  "fraccions-suma": muntarFraccions,
  "fraccions-resta": muntarFraccions,
  "fraccions-multiplicacio": muntarFraccions,
  "fraccions-divisio": muntarFraccions,

  // ESO
  "eso-analisi-sintactica": muntarAnalisiSintactica,
  "eso-equacions": muntarEquacions,
  "eso-polinomis": muntarPolinomis,
  "eso-sistemes": muntarSistemes,

  // Batxillerat
  "batx-derivades": muntarDerivades,
  "batx-integrals": muntarIntegrals
};

export class RenderitzadorVistes {
  constructor(contenidorPrincipal, { onAccedirEtapa } = {}) {
    this.contenidor = contenidorPrincipal;
    this.onAccedirEtapa = onAccedirEtapa;
  }

  renderitzar(context) {
    const { exercici } = context || {};

    netejarEinesCapcalera();

    if (!exercici || !exercici.demoTipus) {
      this.contenidor.innerHTML = "";
      return;
    }

    this.contenidor.innerHTML = `<div id="contenidor-simulador"></div>`;
    const contenidorSimulador = document.getElementById("contenidor-simulador");

    const muntar = MUNTADORS[exercici.demoTipus];
    if (muntar) {
      muntar(context, contenidorSimulador);
      return;
    }

    // Tipus desconegut: es deixa que el simulador d'Infantil el netegi.
    muntarSimulador(exercici.demoTipus, contenidorSimulador);
  }
}
