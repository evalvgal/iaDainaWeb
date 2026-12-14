import { muntarSimulador, netejarEinesDibuixCapcalera } from "./simuladors.js";
import { muntarLectoescriptura, netejarEinesLectoescripturaCapcalera } from "./lectoescriptura.js";
import { muntarAccentuacio, netejarEinesAccentuacioCapcalera } from "./accentuacio.js";
import { muntarDiacritics, netejarEinesDiacriticsCapcalera } from "./diacritics.js";
import { muntarDiftongsHiat, netejarEinesDiftongsCapcalera } from "./diftongs_hiats.js";
import { muntarDUC, netejarEinesDUCCapcalera } from "./duc.js";

export class RenderitzadorVistes {
  constructor(contenidorPrincipal, { onAccedirEtapa }) {
    this.contenidor = contenidorPrincipal;
    this.onAccedirEtapa = onAccedirEtapa;
  }

  renderitzar(context) {
    const { exercici } = context || {};

    if (!exercici || !exercici.demoTipus) {
      netejarEinesDibuixCapcalera();
      netejarEinesLectoescripturaCapcalera();
      netejarEinesAccentuacioCapcalera();
      netejarEinesDiacriticsCapcalera();
      netejarEinesDiftongsCapcalera();
      netejarEinesDUCCapcalera();
      this.contenidor.innerHTML = "";
      return;
    }

    if (exercici.demoTipus === "lectoescriptura") {
      netejarEinesDibuixCapcalera();
      netejarEinesAccentuacioCapcalera();
      netejarEinesDiacriticsCapcalera();
      netejarEinesDiftongsCapcalera();
      netejarEinesDUCCapcalera();
      this.contenidor.innerHTML = `<div id="contenidor-simulador"></div>`;
      const contenidorSimulador = document.getElementById("contenidor-simulador");
      muntarLectoescriptura(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "accentuacio") {
      netejarEinesDibuixCapcalera();
      netejarEinesLectoescripturaCapcalera();
      netejarEinesDiacriticsCapcalera();
      netejarEinesDiftongsCapcalera();
      netejarEinesDUCCapcalera();
      this.contenidor.innerHTML = `<div id="contenidor-simulador"></div>`;
      const contenidorSimulador = document.getElementById("contenidor-simulador");
      muntarAccentuacio(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "diacritics") {
      netejarEinesDibuixCapcalera();
      netejarEinesLectoescripturaCapcalera();
      netejarEinesAccentuacioCapcalera();
      netejarEinesDiftongsCapcalera();
      netejarEinesDUCCapcalera();
      this.contenidor.innerHTML = `<div id="contenidor-simulador"></div>`;
      const contenidorSimulador = document.getElementById("contenidor-simulador");
      muntarDiacritics(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "diftongs-hiats") {
      netejarEinesDibuixCapcalera();
      netejarEinesLectoescripturaCapcalera();
      netejarEinesAccentuacioCapcalera();
      netejarEinesDiacriticsCapcalera();
      netejarEinesDUCCapcalera();
      this.contenidor.innerHTML = `<div id="contenidor-simulador"></div>`;
      const contenidorSimulador = document.getElementById("contenidor-simulador");
      muntarDiftongsHiat(context, contenidorSimulador);
      return;
    }

    if (exercici.demoTipus === "regla-duc") {
      netejarEinesDibuixCapcalera();
      netejarEinesLectoescripturaCapcalera();
      netejarEinesAccentuacioCapcalera();
      netejarEinesDiacriticsCapcalera();
      netejarEinesDiftongsCapcalera();
      this.contenidor.innerHTML = `<div id="contenidor-simulador"></div>`;
      const contenidorSimulador = document.getElementById("contenidor-simulador");
      muntarDUC(context, contenidorSimulador);
      return;
    }

    netejarEinesLectoescripturaCapcalera();
    netejarEinesAccentuacioCapcalera();
    netejarEinesDiacriticsCapcalera();
    netejarEinesDiftongsCapcalera();
    netejarEinesDUCCapcalera();
    this.contenidor.innerHTML = `<div id="contenidor-simulador"></div>`;
    const contenidorSimulador = document.getElementById("contenidor-simulador");
    muntarSimulador(exercici.demoTipus, contenidorSimulador);
  }
}
