import { muntarSimulador, netejarEinesDibuixCapcalera } from "./simuladors.js";
import { muntarLectoescriptura, netejarEinesLectoescripturaCapcalera } from "./lectoescriptura.js";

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
      this.contenidor.innerHTML = "";
      return;
    }

    if (exercici.demoTipus === "lectoescriptura") {
      netejarEinesDibuixCapcalera();
      this.contenidor.innerHTML = `<div id="contenidor-simulador"></div>`;
      const contenidorSimulador = document.getElementById("contenidor-simulador");
      muntarLectoescriptura(context, contenidorSimulador);
      return;
    }

    netejarEinesLectoescripturaCapcalera();
    this.contenidor.innerHTML = `<div id="contenidor-simulador"></div>`;
    const contenidorSimulador = document.getElementById("contenidor-simulador");
    muntarSimulador(exercici.demoTipus, contenidorSimulador);
  }
}
