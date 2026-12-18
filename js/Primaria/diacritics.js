/**
 * Accents Diacrítics en Català — Model lògic i vista interactiva adaptats a iaDaina-web
 * a partir de diacritics.py, diccionari_diacritics.py i grafics_diacritics.py.
 */

export const PARELLS_DIACRITICS = [
  {
    id: "be",
    amb_accent: { paraula: "bé", categoria: "Adverbi / Nom", def: "Bondat o riquesa", exemples: ["Està bé.", "El bé comú."] },
    sense_accent: { paraula: "be", categoria: "Nom", def: "Animal (xai) o la lletra b", exemples: ["El be pastura al camp."] }
  },
  {
    id: "deu",
    amb_accent: { paraula: "déu", categoria: "Nom", def: "Divinitat", exemples: ["És un cregut, es creu déu."] },
    sense_accent: { paraula: "deu", categoria: "Nom / Verb", def: "Número 10, verb deure o font", exemples: ["Té deu anys.", "Em deu deu euros."] }
  },
  {
    id: "es",
    amb_accent: { paraula: "és", categoria: "Verb", def: "Verb ser (3a persona singular)", exemples: ["Ella és molt alta."] },
    sense_accent: { paraula: "es", categoria: "Pronom", def: "Pronom feble / reflexiu", exemples: ["Es pentina al matí."] }
  },
  {
    id: "ma",
    amb_accent: { paraula: "mà", categoria: "Nom", def: "Part del cos", exemples: ["Caminen de la mà."] },
    sense_accent: { paraula: "ma", categoria: "Possessiu", def: "Possessiu (la meva)", exemples: ["Ma mare ve a buscar-me."] }
  },
  {
    id: "mes",
    amb_accent: { paraula: "més", categoria: "Adverbi", def: "Adverbi de quantitat", exemples: ["Vull més aigua, si us plau."] },
    sense_accent: { paraula: "mes", categoria: "Nom / Conjunció", def: "Mes de l'any o conjunció (però)", exemples: ["El mes de maig farà calor.", "Vindria, mes no puc."] }
  },
  {
    id: "mon",
    amb_accent: { paraula: "món", categoria: "Nom", def: "Planeta Terra, univers", exemples: ["Viatjarà per tot el món."] },
    sense_accent: { paraula: "mon", categoria: "Possessiu", def: "Possessiu (el meu)", exemples: ["Mon pare treballa molt."] }
  },
  {
    id: "pel",
    amb_accent: { paraula: "pèl", categoria: "Nom", def: "Filament de la pell", exemples: ["Té un pèl al braç."] },
    sense_accent: { paraula: "pel", categoria: "Contracció", def: "Contracció de per + el", exemples: ["Passeja pel parc municipal."] }
  },
  {
    id: "que",
    amb_accent: { paraula: "què", categoria: "Pronom", def: "Pronom interrogatiu / relatiu tònic", exemples: ["Què dius?", "De què parles ara?"] },
    sense_accent: { paraula: "que", categoria: "Conjunció", def: "Conjunció o pronom àton", exemples: ["Sé que vindràs demà."] }
  },
  {
    id: "se",
    amb_accent: { paraula: "sé", categoria: "Verb", def: "Verb saber (1a persona singular)", exemples: ["No ho sé pas."] },
    sense_accent: { paraula: "se", categoria: "Pronom", def: "Pronom feble / reflexiu", exemples: ["Se n'ha anat d'hora."] }
  },
  {
    id: "si",
    amb_accent: { paraula: "sí", categoria: "Adverbi", def: "Adverbi d'afirmació", exemples: ["Sí, vull anar-hi!"] },
    sense_accent: { paraula: "si", categoria: "Conjunció / Nom", def: "Condicional o nota musical", exemples: ["Si pots, vine.", "Toca la nota si."] }
  },
  {
    id: "sol",
    amb_accent: { paraula: "sòl", categoria: "Nom", def: "Superfície del terreny / terra", exemples: ["Sòl calcari i humit."] },
    sense_accent: { paraula: "sol", categoria: "Nom / Adjectiu", def: "Astre sol, sense companyia o nota", exemples: ["Fa un bon sol.", "Camina sol pel carrer."] }
  },
  {
    id: "son",
    amb_accent: { paraula: "són", categoria: "Verb", def: "Verb ser (3a persona plural)", exemples: ["Són molts amics."] },
    sense_accent: { paraula: "son", categoria: "Nom / Possessiu", def: "Ganes de dormir o possessiu (el seu)", exemples: ["Tinc molta son.", "En Jan i son germà."] }
  },
  {
    id: "te",
    amb_accent: { paraula: "té", categoria: "Verb", def: "Verb tenir (3a persona singular)", exemples: ["Té un cotxe nou."] },
    sense_accent: { paraula: "te", categoria: "Nom / Pronom", def: "Infusió, pronom feble o lletra t", exemples: ["Prendre un te calent."] }
  },
  {
    id: "us",
    amb_accent: { paraula: "ús", categoria: "Nom", def: "Acció d'usar, utilitat", exemples: ["Producte d'ús exclusiu."] },
    sense_accent: { paraula: "us", categoria: "Pronom", def: "Pronom feble (vosaltres)", exemples: ["Us demano silenci."] }
  },
  {
    id: "vos",
    amb_accent: { paraula: "vós", categoria: "Pronom", def: "Pronom personal fort (tractament)", exemples: ["Vós ho sabeu millor."] },
    sense_accent: { paraula: "vos", categoria: "Pronom", def: "Pronom feble (dialectal / antic)", exemples: ["Vos dic la veritat."] }
  }
];

export class DiacriticsModel {
  constructor() {
    this.paginaActual = 0;
    this.totalPagines = PARELLS_DIACRITICS.length;
  }

  get parellActual() {
    return PARELLS_DIACRITICS[this.paginaActual];
  }

  seguentPagina() {
    this.paginaActual = (this.paginaActual + 1) % this.totalPagines;
  }

  anteriorPagina() {
    this.paginaActual = (this.paginaActual - 1 + this.totalPagines) % this.totalPagines;
  }

  anarAPagina(idx) {
    if (typeof idx === "number" && idx >= 0 && idx < this.totalPagines) {
      this.paginaActual = idx;
    }
  }
}

function netejarParaula(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-zàèéíòóúïüç']/gi, "");
}

function renderitzarExempleRessaltat(prefix, frase, paraulaObjectiu, classeColor) {
  const targetClean = netejarParaula(paraulaObjectiu);
  const paraules = String(frase || "").split(" ");

  const fraseHtml = paraules
    .map((w) => {
      const cleanW = netejarParaula(w);
      const parts = cleanW.split("'");
      const esCoincidencia = cleanW === targetClean || parts.includes(targetClean);
      if (esCoincidencia) {
        return `<span class="paraula-diacritic-clau ${classeColor}">${w}</span>`;
      }
      return `<span class="paraula-diacritic-normal">${w}</span>`;
    })
    .join(" ");

  return `
    <p class="linia-exemple-diacritic">
      <span class="prefix-exemple-diacritic">${prefix}</span>${fraseHtml}
    </p>
  `;
}

function renderitzarTargetaDiacritic(dades, tipus) {
  const esAmbAccent = tipus === "amb";
  const classeTargeta = esAmbAccent ? "targeta-diacritic-amb" : "targeta-diacritic-sense";
  const classeBadge = esAmbAccent ? "badge-diacritic-amb" : "badge-diacritic-sense";
  const classeParaula = esAmbAccent ? "paraula-diacritic-amb" : "paraula-diacritic-sense";
  const classeClau = esAmbAccent ? "clau-diacritic-amb" : "clau-diacritic-sense";
  const textBadge = esAmbAccent ? "AMB ACCENT DIACRÍTIC" : "SENSE ACCENT";

  const exemples = Array.isArray(dades.exemples) ? dades.exemples : [];
  let exemplesHtml = "";
  if (exemples.length === 1) {
    exemplesHtml = renderitzarExempleRessaltat("Exemple: ", exemples[0], dades.paraula, classeClau);
  } else if (exemples.length >= 2) {
    exemplesHtml =
      renderitzarExempleRessaltat("Exemple 1: ", exemples[0], dades.paraula, classeClau) +
      renderitzarExempleRessaltat("Exemple 2: ", exemples[1], dades.paraula, classeClau);
  }

  return `
    <article class="targeta-diacritic ${classeTargeta}">
      <div class="capcalera-targeta-diacritic">
        <span class="badge-diacritic ${classeBadge}">${textBadge}</span>
        <span class="categoria-diacritic">(${dades.categoria})</span>
      </div>
      <div class="paraula-diacritic ${classeParaula}">${dades.paraula}</div>
      <p class="definicio-diacritic">
        <span class="etiqueta-significat-diacritic">Significat:</span> ${dades.def}
      </p>
      <div class="exemples-diacritic">
        ${exemplesHtml}
      </div>
    </article>
  `;
}

export function netejarEinesDiacriticsCapcalera() {
  document.body.classList.remove("mode-diacritics");
  const contenidorCapcalera = document.getElementById("eines-diacritics-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");
  if (contenidorCapcalera) {
    contenidorCapcalera.innerHTML = "";
    contenidorCapcalera.classList.add("ocult");
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.remove("amb-eines-diacritics");
  }
}

export function muntarDiacritics(_context, contenidor) {
  const model = new DiacriticsModel();

  document.body.classList.add("mode-diacritics");
  const contenidorEines = document.getElementById("eines-diacritics-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  if (contenidorEines) {
    contenidorEines.classList.remove("ocult");
    contenidorEines.innerHTML = "";
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.add("amb-eines-diacritics");
  }

  contenidor.innerHTML = `
    <section class="panell-diacritics" aria-label="Activitat d'accents diacrítics en català">
      <div id="diacritics-contingut-dinamic" class="diacritics-contingut-dinamic"></div>
    </section>
  `;

  const zonaContingut = contenidor.querySelector("#diacritics-contingut-dinamic");

  const renderitzarVista = () => {
    const parell = model.parellActual;

    zonaContingut.innerHTML = `
      <div class="graella-parell-diacritics">
        ${renderitzarTargetaDiacritic(parell.amb_accent, "amb")}
        ${renderitzarTargetaDiacritic(parell.sense_accent, "sense")}
      </div>
    `;

    if (contenidorEines) {
      const botonsHtml = Array.from({ length: model.totalPagines }, (_, idx) => {
        const esActiu = idx === model.paginaActual;
        return `
          <button
            type="button"
            class="btn-diacritic-num${esActiu ? " actiu" : ""}"
            data-pagina="${idx}"
            aria-label="Parell ${idx + 1}"
            aria-current="${esActiu ? "page" : "false"}"
          >${idx + 1}</button>
        `;
      }).join("");

      contenidorEines.innerHTML = `
        <div class="controls-diacritics-capcalera">
          <button type="button" id="btn-diacritic-ant" class="btn-diacritic-nav">&lt; Anterior</button>
          <div class="llista-nums-diacritic" role="navigation" aria-label="Selector de parells de diacrítics">
            ${botonsHtml}
          </div>
          <button type="button" id="btn-diacritic-seg" class="btn-diacritic-nav">Següent &gt;</button>
          <span class="indicador-pagina-diacritic">Pàgina ${model.paginaActual + 1} de ${model.totalPagines}</span>
        </div>
      `;

      const btnAnt = contenidorEines.querySelector("#btn-diacritic-ant");
      const btnSeg = contenidorEines.querySelector("#btn-diacritic-seg");
      if (btnAnt) {
        btnAnt.addEventListener("click", () => {
          model.anteriorPagina();
          renderitzarVista();
        });
      }
      if (btnSeg) {
        btnSeg.addEventListener("click", () => {
          model.seguentPagina();
          renderitzarVista();
        });
      }

      contenidorEines.querySelectorAll(".btn-diacritic-num").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.pagina);
          model.anarAPagina(idx);
          renderitzarVista();
        });
      });
    }
  };

  const gestionarTeclat = (e) => {
    if (!document.body.contains(zonaContingut)) {
      document.removeEventListener("keydown", gestionarTeclat);
      return;
    }
    if (e.key === "ArrowLeft") {
      model.anteriorPagina();
      renderitzarVista();
    } else if (e.key === "ArrowRight") {
      model.seguentPagina();
      renderitzarVista();
    }
  };
  document.addEventListener("keydown", gestionarTeclat);

  renderitzarVista();
}
