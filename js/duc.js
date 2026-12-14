/**
 * La Regla Pnemotècnica del DUC — Model lògic i vista interactiva adaptats a iaDaina-web
 * a partir de DUC.py i grafics_DUC.py.
 */

export const COLOR_TEXTO_CSS = "#322850";
export const COLOR_CENTENA_CSS = "#e6aa78";
export const COLOR_DECENA_CSS = "#78aae6";
export const COLOR_UNIDAD_CSS = "#64d28c";

export function obtenirPartsTextCat(n) {
  const num = Number(n);
  const unidadesDict = {
    1: "un",
    2: "dos",
    3: "tres",
    4: "quatre",
    5: "cinc",
    6: "sis",
    7: "set",
    8: "vuit",
    9: "nou"
  };
  const decenasDict = {
    1: "deu",
    2: "vint",
    3: "trenta",
    4: "quaranta",
    5: "cinquanta",
    6: "seixanta",
    7: "setanta",
    8: "vuitanta",
    9: "noranta"
  };
  const especialesDiez = {
    11: "onze",
    12: "dotze",
    13: "tretze",
    14: "quatorze",
    15: "quinze",
    16: "setze",
    17: "disset",
    18: "divuit",
    19: "dinou"
  };

  const c = Math.floor(num / 100);
  const d = Math.floor((num % 100) / 10);
  const u = num % 10;
  const resto = num % 100;

  const parts = [];

  if (c > 0) {
    if (c === 1) {
      parts.push({ text: "cent", color: COLOR_CENTENA_CSS });
    } else {
      parts.push({ text: `${unidadesDict[c]}-cents`, color: COLOR_CENTENA_CSS });
    }
  }

  if (resto === 0) {
    return parts;
  }

  if (c > 0) {
    parts.push({ text: " ", color: COLOR_TEXTO_CSS });
  }

  if (Object.prototype.hasOwnProperty.call(especialesDiez, resto)) {
    parts.push({ text: especialesDiez[resto], color: COLOR_DECENA_CSS });
  } else {
    if (d > 0) {
      parts.push({ text: decenasDict[d], color: COLOR_DECENA_CSS });
      if (u > 0) {
        if (d === 2) {
          parts.push({ text: "-i-", color: COLOR_TEXTO_CSS });
          parts.push({ text: unidadesDict[u], color: COLOR_UNIDAD_CSS });
        } else {
          parts.push({ text: "-", color: COLOR_TEXTO_CSS });
          parts.push({ text: unidadesDict[u], color: COLOR_UNIDAD_CSS });
        }
      }
    } else if (u > 0) {
      parts.push({ text: unidadesDict[u], color: COLOR_UNIDAD_CSS });
    }
  }

  return parts;
}

export class DUCModel {
  constructor() {
    this.numeroActual = 0;
    this.centenas = 0;
    this.decenas = 0;
    this.unidades = 0;
    this.partsText = [];
    this.estadoJuego = 0;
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
    this.partsText = obtenirPartsTextCat(nou);
    this.estadoJuego = 0;
  }

  avanzarEstado() {
    if (this.estadoJuego === 0) {
      this.estadoJuego = 1;
    } else if (this.estadoJuego === 1) {
      this.estadoJuego = 2;
    }
  }
}

export function netejarEinesDUCCapcalera() {
  document.body.classList.remove("mode-duc");
  const contenidorCapcalera = document.getElementById("eines-duc-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");
  if (contenidorCapcalera) {
    contenidorCapcalera.innerHTML = "";
    contenidorCapcalera.classList.add("ocult");
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.remove("amb-eines-duc");
  }
}

function renderitzarPartsTextHtml(parts) {
  return parts
    .map((p) => {
      if (p.text === " ") {
        return `<span class="duc-espai-text"> </span>`;
      }
      return `<span class="duc-segment-text" style="color: ${p.color};">${p.text}</span>`;
    })
    .join("");
}

export function muntarDUC(_context, contenidor) {
  const model = new DUCModel();

  document.body.classList.add("mode-duc");
  const contenidorEines = document.getElementById("eines-duc-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  if (contenidorEines) {
    contenidorEines.classList.remove("ocult");
    contenidorEines.innerHTML = "";
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.add("amb-eines-duc");
  }

  contenidor.innerHTML = `
    <section class="panell-duc" aria-label="Activitat de la Regla del DUC">
      <div id="duc-contingut-dinamic" class="duc-contingut-dinamic"></div>
    </section>
  `;

  const zonaContingut = contenidor.querySelector("#duc-contingut-dinamic");

  const estructures = [
    { lletra: "D", nomCol: "DESENES", color: COLOR_DECENA_CSS, classe: "duc-col-d", multiplicador: 10, clau: "decenas" },
    { lletra: "U", nomCol: "UNITATS", color: COLOR_UNIDAD_CSS, classe: "duc-col-u", multiplicador: 1, clau: "unidades" },
    { lletra: "C", nomCol: "CENTENES", color: COLOR_CENTENA_CSS, classe: "duc-col-c", multiplicador: 100, clau: "centenas" }
  ];

  const renderitzarVista = () => {
    const revelatDUC = model.estadoJuego >= 1;
    const revelatText = model.estadoJuego >= 2;

    const textDescomposicioHtml = revelatText
      ? `&laquo; ${renderitzarPartsTextHtml(model.partsText)} &raquo;`
      : `&laquo; ???-???-??? &raquo;`;

    const columnesHtml = estructures
      .map((col) => {
        const xifra = model[col.clau];
        const valorUnitats = xifra * col.multiplicador;
        return `
          <div class="duc-columna ${col.classe}">
            <div class="duc-lletra-mnemo" style="color: ${col.color};">${col.lletra}</div>
            <article class="duc-subpissarra" style="border-color: ${col.color};">
              <div class="duc-nom-columna" style="color: ${col.color};">${col.nomCol}</div>
              <div class="duc-xifra-gran ${revelatDUC ? "revelat" : "incognita"}" style="${revelatDUC ? `color: ${col.color};` : ""}">
                ${revelatDUC ? xifra : "?"}
              </div>
              <div class="duc-equivalencia ${revelatDUC ? "revelat" : "incognita"}">
                ${revelatDUC ? `Valor: ${valorUnitats} unitats` : "Valor: ?? unitats"}
              </div>
            </article>
          </div>
        `;
      })
      .join("");

    zonaContingut.innerHTML = `
      <div class="duc-vista">
        <div class="duc-capcalera-interna">
          <h2 class="duc-titol">Aprenem l'estructura dels nombres amb el DUC!</h2>
          <div class="duc-numero-objectiu">${model.numeroActual}</div>
          <div class="duc-descomposicio-lletres ${revelatText ? "revelat" : "incognita"}">
            ${textDescomposicioHtml}
          </div>
        </div>

        <div class="duc-graella-columnes">
          ${columnesHtml}
        </div>
      </div>
    `;

    if (contenidorEines) {
      let textBotoVer = "Veure el DUC";
      let classeBotoVer = "btn-duc-ver pas-0";
      let desactivatVer = false;

      if (model.estadoJuego === 1) {
        textBotoVer = "Veure com s'escriu";
        classeBotoVer = "btn-duc-ver pas-1";
      } else if (model.estadoJuego >= 2) {
        textBotoVer = "Tot descobert!";
        classeBotoVer = "btn-duc-ver completat";
        desactivatVer = true;
      }

      contenidorEines.innerHTML = `
        <div class="controls-duc-capcalera">
          <button type="button" id="btn-duc-canviar" class="btn-duc-canviar">&iexcl;Canviar N&uacute;mero!</button>
          <button type="button" id="btn-duc-ver" class="${classeBotoVer}" ${desactivatVer ? "disabled" : ""}>
            ${textBotoVer}
          </button>
        </div>
      `;

      const btnCanviar = contenidorEines.querySelector("#btn-duc-canviar");
      const btnVer = contenidorEines.querySelector("#btn-duc-ver");

      if (btnCanviar) {
        btnCanviar.addEventListener("click", () => {
          model.generarNuevoNumero();
          renderitzarVista();
        });
      }

      if (btnVer) {
        btnVer.addEventListener("click", () => {
          if (model.estadoJuego < 2) {
            model.avanzarEstado();
            renderitzarVista();
          }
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
      if (model.estadoJuego < 2) {
        model.avanzarEstado();
        renderitzarVista();
      }
    } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "n") {
      e.preventDefault();
      model.generarNuevoNumero();
      renderitzarVista();
    }
  };

  document.addEventListener("keydown", gestionarTeclat);
  renderitzarVista();
}
