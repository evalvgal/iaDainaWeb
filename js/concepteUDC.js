/**
 * Concepte UDC (Unitats, Desenes i Centenes) — Model lògic i vista interactiva adaptats a iaDaina-web
 * a partir de concepteUDC2.py i grafics_concepteUDC2.py.
 */

export const COLOR_TEXTO_UDC = "#322850";
export const COLOR_CENTENA_UDC = "#e6aa78";
export const COLOR_DECENA_UDC = "#78aae6";
export const COLOR_UNIDAD_UDC = "#64d28c";

export class ConcepteUDCModel {
  constructor() {
    this.numeroActual = 0;
    this.centenas = 0;
    this.decenas = 0;
    this.unidades = 0;
    this.pasoExplicacion = 0; // 0: Només número, 1: C/D/U, 2: Eq. Centenes, 3: Eq. Desenes
    this.generarNuevoNumero();
  }

  generarNuevoNumero() {
    let nou = Math.floor(Math.random() * 900) + 100;
    if (nou === this.numeroActual) {
      nou = nou < 999 ? nou + 1 : 100;
    }
    this.numeroActual = nou;
    this.centenas = Math.floor(nou / 100);
    this.decenas = Math.floor((nou % 100) / 10);
    this.unidades = nou % 10;
    this.pasoExplicacion = 0;
  }

  avanzarPasoONuevoNumero() {
    if (this.pasoExplicacion < 3) {
      this.pasoExplicacion += 1;
    } else {
      this.generarNuevoNumero();
    }
  }
}

export function netejarEinesConcepteUDCCapcalera() {
  document.body.classList.remove("mode-concepte-udc");
  const contenidorCapcalera = document.getElementById("eines-concepte-udc-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");
  if (contenidorCapcalera) {
    contenidorCapcalera.innerHTML = "";
    contenidorCapcalera.classList.add("ocult");
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.remove("amb-eines-concepte-udc");
  }
}

function renderitzarBlocsCentenesHtml(quantitat) {
  let html = "";
  for (let c = 0; c < quantitat; c += 1) {
    let cubitos = "";
    for (let i = 0; i < 100; i += 1) {
      cubitos += `<span class="udc-cubito-centena"></span>`;
    }
    html += `<div class="udc-bloc-centena" title="1 centena = 100 unitats">${cubitos}</div>`;
  }
  return html;
}

function renderitzarBlocsDesenesHtml(quantitat) {
  let html = "";
  for (let d = 0; d < quantitat; d += 1) {
    let cubitos = "";
    for (let i = 0; i < 10; i += 1) {
      cubitos += `<span class="udc-cubito-desena"></span>`;
    }
    html += `<div class="udc-bloc-desena" title="1 desena = 10 unitats">${cubitos}</div>`;
  }
  return html;
}

function renderitzarBlocsUnitatsHtml(quantitat) {
  let html = "";
  for (let u = 0; u < quantitat; u += 1) {
    html += `<div class="udc-bloc-unitat" title="1 unitat"></div>`;
  }
  return html;
}

export function muntarConcepteUDC(_context, contenidor) {
  const model = new ConcepteUDCModel();

  document.body.classList.add("mode-concepte-udc");
  const contenidorEines = document.getElementById("eines-concepte-udc-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  if (contenidorEines) {
    contenidorEines.classList.remove("ocult");
    contenidorEines.innerHTML = "";
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.add("amb-eines-concepte-udc");
  }

  contenidor.innerHTML = `
    <section class="panell-concepte-udc" aria-label="Activitat de Concepte UDC (Unitats, Desenes i Centenes)">
      <div id="udc-contingut-dinamic" class="udc-contingut-dinamic"></div>
    </section>
  `;

  const zonaContingut = contenidor.querySelector("#udc-contingut-dinamic");

  const renderitzarVista = () => {
    const strCentena = model.centenas === 1 ? "centena" : "centenes";
    const strDecena = model.decenas === 1 ? "desena" : "desenes";
    const strUnidad = model.unidades === 1 ? "unitat" : "unitats";

    // Línia 1 pedagògica
    let linia1Html = `El número <strong>${model.numeroActual}</strong>`;
    if (model.pasoExplicacion >= 1) {
      linia1Html += ` té: <strong style="color: ${COLOR_CENTENA_UDC};">${model.centenas}</strong> ${strCentena}, <strong style="color: ${COLOR_DECENA_UDC};">${model.decenas}</strong> ${strDecena} i <strong style="color: ${COLOR_UNIDAD_UDC};">${model.unidades}</strong> ${strUnidad}.`;
    } else {
      linia1Html += ` té...`;
    }

    // Línia 2 pedagògica (Equivalències de les centenes)
    const linia2Html =
      model.pasoExplicacion >= 2
        ? `<p class="udc-linia-explicacio">&bull; Les <strong style="color: ${COLOR_CENTENA_UDC};">${model.centenas}</strong> ${strCentena} equivalen a: <strong style="color: ${COLOR_DECENA_UDC};">${model.centenas * 10}</strong> desenes o a <strong style="color: ${COLOR_UNIDAD_UDC};">${model.centenas * 100}</strong> unitats.</p>`
        : "";

    // Línia 3 pedagògica (Equivalències de les desenes)
    const linia3Html =
      model.pasoExplicacion >= 3
        ? `<p class="udc-linia-explicacio">&bull; Les <strong style="color: ${COLOR_DECENA_UDC};">${model.decenas}</strong> ${strDecena} equivalen a: <strong style="color: ${COLOR_UNIDAD_UDC};">${model.decenas * 10}</strong> unitats.</p>`
        : "";

    zonaContingut.innerHTML = `
      <div class="udc-vista">
        <h2 class="udc-titol">&iexcl;Mira el n&uacute;mero i compta els blocs m&agrave;gics!</h2>

        <div class="udc-graella-columnes">
          <!-- Columna Centenes -->
          <div class="udc-columna">
            <div class="udc-capcalera-xifra">
              <span class="udc-xifra-gran" style="color: ${COLOR_CENTENA_UDC};">${model.centenas}</span>
              <span class="udc-etiqueta-xifra" style="color: ${COLOR_CENTENA_UDC};">Centenes</span>
            </div>
            <article class="udc-pissarra" style="border-color: ${COLOR_CENTENA_UDC};">
              <div class="udc-titol-pissarra" style="color: ${COLOR_CENTENA_UDC};">CENTENARS (100)</div>
              <div class="udc-zona-blocs udc-zona-centenes">
                ${renderitzarBlocsCentenesHtml(model.centenas)}
              </div>
            </article>
          </div>

          <!-- Columna Desenes -->
          <div class="udc-columna">
            <div class="udc-capcalera-xifra">
              <span class="udc-xifra-gran" style="color: ${COLOR_DECENA_UDC};">${model.decenas}</span>
              <span class="udc-etiqueta-xifra" style="color: ${COLOR_DECENA_UDC};">Desenes</span>
            </div>
            <article class="udc-pissarra" style="border-color: ${COLOR_DECENA_UDC};">
              <div class="udc-titol-pissarra" style="color: ${COLOR_DECENA_UDC};">DESENES (10)</div>
              <div class="udc-zona-blocs udc-zona-desenes">
                ${renderitzarBlocsDesenesHtml(model.decenas)}
              </div>
            </article>
          </div>

          <!-- Columna Unitats -->
          <div class="udc-columna">
            <div class="udc-capcalera-xifra">
              <span class="udc-xifra-gran" style="color: ${COLOR_UNIDAD_UDC};">${model.unidades}</span>
              <span class="udc-etiqueta-xifra" style="color: ${COLOR_UNIDAD_UDC};">Unitats</span>
            </div>
            <article class="udc-pissarra" style="border-color: ${COLOR_UNIDAD_UDC};">
              <div class="udc-titol-pissarra" style="color: ${COLOR_UNIDAD_UDC};">UNITATS (1)</div>
              <div class="udc-zona-blocs udc-zona-unitats">
                ${renderitzarBlocsUnitatsHtml(model.unidades)}
              </div>
            </article>
          </div>
        </div>

        <div class="udc-caixa-explicacio">
          <p class="udc-linia-explicacio">${linia1Html}</p>
          ${linia2Html}
          ${linia3Html}
        </div>
      </div>
    `;

    if (contenidorEines) {
      const textBoto = model.pasoExplicacion < 3 ? "Seg&uuml;ent Pas" : "&iexcl;Canviar N&uacute;mero!";
      const classeBoto = model.pasoExplicacion < 3 ? "btn-udc-accio seguent" : "btn-udc-accio canviar";

      contenidorEines.innerHTML = `
        <div class="controls-udc-capcalera">
          <button type="button" id="btn-udc-accio" class="${classeBoto}">
            ${textBoto}
          </button>
        </div>
      `;

      const btnAccio = contenidorEines.querySelector("#btn-udc-accio");
      if (btnAccio) {
        btnAccio.addEventListener("click", () => {
          model.avanzarPasoONuevoNumero();
          renderitzarVista();
        });
      }
    }
  };

  const gestionarTeclat = (e) => {
    if (!document.body.contains(zonaContingut)) {
      document.removeEventListener("keydown", gestionarTeclat);
      return;
    }

    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      model.avanzarPasoONuevoNumero();
      renderitzarVista();
    }
  };

  document.addEventListener("keydown", gestionarTeclat);
  renderitzarVista();
}
