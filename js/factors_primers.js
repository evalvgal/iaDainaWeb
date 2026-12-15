/**
 * Descomposició en Factors Primers — Model lògic i vista interactiva adaptats a iaDaina-web
 * a partir de diccionariDescomposicio.py, grafics_descomposicio.py i descomposicio.py.
 */

export const NOMBRES_EXERCICIS = [
  24, 36, 40, 45, 48, 50, 54, 60, 63, 70,
  72, 75, 80, 84, 90, 96, 98, 100, 105, 108,
  112, 120, 126, 132, 140, 144, 150, 160, 168, 180,
  196, 200, 210, 225, 240, 250, 270, 300, 315, 360
];

export function obtenirPrimersFins(limit = 1000) {
  if (limit < 2) return [];
  const esPrimer = new Array(limit + 1).fill(true);
  esPrimer[0] = false;
  esPrimer[1] = false;

  for (let p = 2; p * p <= limit; p += 1) {
    if (esPrimer[p]) {
      for (let multiple = p * p; multiple <= limit; multiple += p) {
        esPrimer[multiple] = false;
      }
    }
  }

  const primers = [];
  for (let num = 2; num <= limit; num += 1) {
    if (esPrimer[num]) primers.push(num);
  }
  return primers;
}

export const PRIMERS_1_1000 = obtenirPrimersFins(1000);

export function calcularPassosDescomposicio(nombre) {
  const passos = [];
  let actual = Number(nombre);
  let divisor = 2;

  while (actual > 1) {
    while (actual % divisor === 0) {
      const nou = Math.floor(actual / divisor);
      passos.push({
        dividend: actual,
        divisor,
        quocient: nou
      });
      actual = nou;
    }
    divisor += 1;
    if (divisor * divisor > actual && actual > 1) {
      passos.push({
        dividend: actual,
        divisor: actual,
        quocient: 1
      });
      actual = 1;
    }
  }

  return passos;
}

export function obtenirTermesPotencies(passos) {
  if (!passos || !passos.length) return [];

  const exponents = {};
  const ordreFactors = [];

  for (const pas of passos) {
    const factor = pas.divisor;
    if (!(factor in exponents)) {
      exponents[factor] = 0;
      ordreFactors.push(factor);
    }
    exponents[factor] += 1;
  }

  return ordreFactors.map((f) => ({
    base: String(f),
    exponent: exponents[f] > 1 ? String(exponents[f]) : null
  }));
}

export const TEORIA_PAGINA_1 = {
  titol: "Nombres primers",
  definicio:
    "Un nombre primer és un nombre natural més gran que 1 que només té dos divisors " +
    "positius diferents: ell mateix i el nombre 1. Si té més divisors, s'anomena nombre compost. " +
    "El nombre 1 no es considera ni primer ni compost.",
  subtitolLlista: "Nombres primers del 1 al 1000:",
  primers: PRIMERS_1_1000
};

const EXEMPLE_TEORIA_NUMERO = 360;
const _PASSOS_EXEMPLE = calcularPassosDescomposicio(EXEMPLE_TEORIA_NUMERO);

export const TEORIA_PAGINA_2 = {
  titol: "Descomposició factorial",
  definicio:
    "Descompondre un nombre en factors primers (o descomposició factorial) consisteix a " +
    "expressar-lo com un producte de nombres primers. Per fer-ho, escrivim el nombre a " +
    "l'esquerra d'una ratlla vertical i anem dividint successivament per nombres primers " +
    "(2, 3, 5, 7, 11...) fins arribar a 1 a la columna esquerra.",
  exempleNumero: EXEMPLE_TEORIA_NUMERO,
  exemplePassos: _PASSOS_EXEMPLE,
  exempleProducte: _PASSOS_EXEMPLE.map((p) => String(p.divisor)).join(" · "),
  exempleTermes: obtenirTermesPotencies(_PASSOS_EXEMPLE)
};

export function generarExerciciAleatori(ultimNombre = null) {
  const opcions = NOMBRES_EXERCICIS.filter((n) => n !== ultimNombre);
  const llista = opcions.length ? opcions : NOMBRES_EXERCICIS;
  const nombre = llista[Math.floor(Math.random() * llista.length)];
  const passos = calcularPassosDescomposicio(nombre);

  return {
    nombre,
    passos,
    producte: passos.map((p) => String(p.divisor)).join(" · "),
    termesPotencies: obtenirTermesPotencies(passos)
  };
}

export class FactorsPrimersModel {
  constructor() {
    this.estat = "MENU"; // MENU, TEORIA_1, TEORIA_2, EXERCICIS
    this.exerciciActual = generarExerciciAleatori();
    this.passosMostrats = 0;
  }

  canviarEstat(nouEstat) {
    this.estat = nouEstat;
    if (nouEstat === "EXERCICIS") {
      this.nouExercici();
    }
  }

  nouExercici() {
    const ultim = this.exerciciActual ? this.exerciciActual.nombre : null;
    this.exerciciActual = generarExerciciAleatori(ultim);
    this.passosMostrats = 0;
  }

  avancarPas() {
    if (!this.exerciciActual) return;
    const total = this.exerciciActual.passos.length;
    if (this.passosMostrats < total) {
      this.passosMostrats += 1;
    }
  }
}

export function netejarEinesFactorsPrimersCapcalera() {
  document.body.classList.remove("mode-factors-primers");
  const contenidorCapcalera = document.getElementById("eines-factors-primers-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");
  if (contenidorCapcalera) {
    contenidorCapcalera.innerHTML = "";
    contenidorCapcalera.classList.add("ocult");
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.remove("amb-eines-factors-primers");
  }
}

function renderitzarPotenciesHtml(termes, prefix = "") {
  const parts = (termes || [])
    .map(
      (t) =>
        `<span class="fp-potencia-base">${t.base}${
          t.exponent ? `<sup class="fp-potencia-exp">${t.exponent}</sup>` : ""
        }</span>`
    )
    .join(`<span class="fp-potencia-sep"> · </span>`);

  return `<span class="fp-expressio-potencies">${prefix}${parts}</span>`;
}

function renderitzarTaulaDescomposicioHtml(numero, passosVisibles, pasActiuIndex = null) {
  const valorsEsquerra = [numero, ...passosVisibles.map((p) => p.quocient)];
  const filesHtml = valorsEsquerra
    .map((val, filaIdx) => {
      const esPasFila = filaIdx < passosVisibles.length;
      const pasInfo = esPasFila ? passosVisibles[filaIdx] : null;
      const esFilaActiva = pasActiuIndex !== null && filaIdx === pasActiuIndex;
      const esQuocientActiu = pasActiuIndex !== null && filaIdx === pasActiuIndex + 1;

      const classeFila = esFilaActiva ? " fp-fila-activa" : "";
      const classeEsq = esQuocientActiu ? " fp-quocient-actiu" : "";
      const classeDiv = esFilaActiva ? " fp-factor-actiu" : "";

      const textDreta = pasInfo ? String(pasInfo.divisor) : "";

      return `
        <div class="fp-fila-taula${classeFila}">
          <div class="fp-col-esq${classeEsq}">${val}</div>
          <div class="fp-col-dreta${classeDiv}">${textDreta}</div>
        </div>
      `;
    })
    .join("");

  return `
    <div class="fp-taula-descomposicio" role="table" aria-label="Taula de descomposició factorial">
      ${filesHtml}
    </div>
  `;
}

export function muntarFactorsPrimers(_context, contenidor) {
  const model = new FactorsPrimersModel();

  document.body.classList.add("mode-factors-primers");
  const contenidorEines = document.getElementById("eines-factors-primers-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  if (contenidorEines) {
    contenidorEines.classList.remove("ocult");
    contenidorEines.innerHTML = "";
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.add("amb-eines-factors-primers");
  }

  contenidor.innerHTML = `
    <section class="panell-factors-primers" aria-label="Activitat de Descomposició en Factors Primers">
      <div id="fp-contingut-dinamic" class="fp-contingut-dinamic"></div>
    </section>
  `;

  const zonaContingut = contenidor.querySelector("#fp-contingut-dinamic");

  const renderitzarEinesCapcalera = () => {
    if (!contenidorEines) return;

    if (model.estat === "MENU") {
      contenidorEines.innerHTML = "";
      return;
    }

    if (model.estat === "TEORIA_1") {
      contenidorEines.innerHTML = `
        <div class="controls-fp-capcalera">
          <button type="button" id="btn-fp-menu" class="btn-fp-capcalera btn-fp-menu">&larr; Men&uacute; principal</button>
          <button type="button" id="btn-fp-pag2" class="btn-fp-capcalera btn-fp-taronja">P&agrave;gina 2: Exemple &rarr;</button>
        </div>
      `;
      contenidorEines.querySelector("#btn-fp-menu")?.addEventListener("click", () => {
        model.canviarEstat("MENU");
        renderitzarVista();
      });
      contenidorEines.querySelector("#btn-fp-pag2")?.addEventListener("click", () => {
        model.canviarEstat("TEORIA_2");
        renderitzarVista();
      });
      return;
    }

    if (model.estat === "TEORIA_2") {
      contenidorEines.innerHTML = `
        <div class="controls-fp-capcalera">
          <button type="button" id="btn-fp-menu" class="btn-fp-capcalera btn-fp-menu">&larr; Men&uacute; principal</button>
          <button type="button" id="btn-fp-pag1" class="btn-fp-capcalera btn-fp-blau">&larr; P&agrave;gina 1: Primers</button>
        </div>
      `;
      contenidorEines.querySelector("#btn-fp-menu")?.addEventListener("click", () => {
        model.canviarEstat("MENU");
        renderitzarVista();
      });
      contenidorEines.querySelector("#btn-fp-pag1")?.addEventListener("click", () => {
        model.canviarEstat("TEORIA_1");
        renderitzarVista();
      });
      return;
    }

    if (model.estat === "EXERCICIS") {
      const totalPassos = model.exerciciActual.passos.length;
      const completat = model.passosMostrats >= totalPassos;
      const textBotoPas = completat ? "Completat" : "Seg&uuml;ent pas";

      contenidorEines.innerHTML = `
        <div class="controls-fp-capcalera">
          <button type="button" id="btn-fp-menu" class="btn-fp-capcalera btn-fp-menu">&larr; Men&uacute; principal</button>
          <button type="button" id="btn-fp-pas" class="btn-fp-capcalera btn-fp-verd" ${completat ? "disabled" : ""}>${textBotoPas}</button>
          <button type="button" id="btn-fp-nou" class="btn-fp-capcalera btn-fp-blau">Nou exercici</button>
        </div>
      `;
      contenidorEines.querySelector("#btn-fp-menu")?.addEventListener("click", () => {
        model.canviarEstat("MENU");
        renderitzarVista();
      });
      contenidorEines.querySelector("#btn-fp-pas")?.addEventListener("click", () => {
        model.avancarPas();
        renderitzarVista();
      });
      contenidorEines.querySelector("#btn-fp-nou")?.addEventListener("click", () => {
        model.nouExercici();
        renderitzarVista();
      });
    }
  };

  const renderitzarVista = () => {
    renderitzarEinesCapcalera();

    if (model.estat === "MENU") {
      zonaContingut.innerHTML = `
        <div class="fp-vista fp-menu">
          <h2 class="fp-titol-pantalla">Descomposici&oacute; en Factors Primers</h2>
          <div class="fp-menu-botons">
            <button type="button" id="btn-fp-anara-teoria" class="fp-btn-menu fp-btn-blau">
              1. Teoria (Nombres primers i Descomposici&oacute;)
            </button>
            <button type="button" id="btn-fp-anara-exercicis" class="fp-btn-menu fp-btn-verd">
              2. Exercicis resolts pas a pas
            </button>
          </div>
        </div>
      `;

      zonaContingut.querySelector("#btn-fp-anara-teoria")?.addEventListener("click", () => {
        model.canviarEstat("TEORIA_1");
        renderitzarVista();
      });
      zonaContingut.querySelector("#btn-fp-anara-exercicis")?.addEventListener("click", () => {
        model.canviarEstat("EXERCICIS");
        renderitzarVista();
      });
      return;
    }

    if (model.estat === "TEORIA_1") {
      const primersHtml = TEORIA_PAGINA_1.primers
        .map((p) => `<span class="fp-primer-item">${p}</span>`)
        .join("");

      zonaContingut.innerHTML = `
        <div class="fp-vista fp-teoria">
          <div class="fp-capcalera-interna">
            <h2 class="fp-titol-pantalla">Teoria &mdash; P&agrave;gina 1 de 2: ${TEORIA_PAGINA_1.titol}</h2>
            <p class="fp-definicio">${TEORIA_PAGINA_1.definicio}</p>
          </div>
          <div class="fp-bloc-primers">
            <h3 class="fp-subtitol-primers">${TEORIA_PAGINA_1.subtitolLlista}</h3>
            <div class="fp-graella-primers">
              ${primersHtml}
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (model.estat === "TEORIA_2") {
      const taulaExemple = renderitzarTaulaDescomposicioHtml(
        TEORIA_PAGINA_2.exempleNumero,
        TEORIA_PAGINA_2.exemplePassos,
        null
      );

      zonaContingut.innerHTML = `
        <div class="fp-vista fp-teoria">
          <div class="fp-capcalera-interna">
            <h2 class="fp-titol-pantalla">Teoria &mdash; P&agrave;gina 2 de 2: ${TEORIA_PAGINA_2.titol}</h2>
            <p class="fp-definicio">${TEORIA_PAGINA_2.definicio}</p>
          </div>
          <div class="fp-graella-exemple">
            <div class="fp-col-exemple-taula">
              <h3 class="fp-titol-exemple">Exemple complet: ${TEORIA_PAGINA_2.exempleNumero}</h3>
              ${taulaExemple}
            </div>
            <div class="fp-col-exemple-resultat">
              <h3 class="fp-titol-resultat">Resultat de la descomposici&oacute;:</h3>
              <p class="fp-linia-producte">${TEORIA_PAGINA_2.exempleNumero} = ${TEORIA_PAGINA_2.exempleProducte}</p>
              <div class="fp-linia-potencies">
                ${renderitzarPotenciesHtml(
                  TEORIA_PAGINA_2.exempleTermes,
                  `Amb pot&egrave;ncies: ${TEORIA_PAGINA_2.exempleNumero} = `
                )}
              </div>
              <p class="fp-nota-comprovacio">
                Comprovaci&oacute;: tots els factors de la dreta de la ratlla vertical s&oacute;n nombres primers.
              </p>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (model.estat === "EXERCICIS") {
      const exercici = model.exerciciActual;
      const nombre = exercici.nombre;
      const totsPassos = exercici.passos;
      const mostrats = totsPassos.slice(0, model.passosMostrats);
      const completat = model.passosMostrats >= totsPassos.length;
      const pasActiu = model.passosMostrats > 0 ? model.passosMostrats - 1 : null;

      const taulaHtml = renderitzarTaulaDescomposicioHtml(nombre, mostrats, pasActiu);

      let explicacioHtml = "";
      if (model.passosMostrats === 0) {
        explicacioHtml = `
          <p class="fp-indicacio-exercici">
            Prem el bot&oacute; &ldquo;Seg&uuml;ent pas&rdquo; per comen&ccedil;ar a dividir ${nombre} pel nombre primer m&eacute;s petit possible.
          </p>
        `;
      } else {
        const ultimPas = mostrats[mostrats.length - 1];
        explicacioHtml = `
          <p class="fp-pas-actual">
            &bull; Dividim ${ultimPas.dividend} entre ${ultimPas.divisor} (nombre primer) i obtenim ${ultimPas.quocient}.
          </p>
        `;

        if (completat) {
          explicacioHtml += `
            <div class="fp-solucio-final">
              <h3 class="fp-titol-solucio">Descomposici&oacute; en nombres primers:</h3>
              <p class="fp-linia-producte">${nombre} = ${exercici.producte}</p>
              <div class="fp-linia-potencies">
                ${renderitzarPotenciesHtml(
                  exercici.termesPotencies,
                  `Forma abreujada amb pot&egrave;ncies: ${nombre} = `
                )}
              </div>
            </div>
          `;
        }
      }

      zonaContingut.innerHTML = `
        <div class="fp-vista fp-exercicis">
          <div class="fp-capcalera-exercici">
            <h2 class="fp-pregunta-exercici">Quina &eacute;s la descomposici&oacute; del nombre ${nombre}?</h2>
            <span class="fp-estat-pas ${completat ? "completat" : ""}">
              Pas ${model.passosMostrats} de ${totsPassos.length}
            </span>
          </div>

          <div class="fp-graella-exercici">
            <div class="fp-col-taula-exercici">
              ${taulaHtml}
            </div>
            <div class="fp-col-explicacio-exercici">
              ${explicacioHtml}
            </div>
          </div>
        </div>
      `;
    }
  };

  const gestionarTeclat = (e) => {
    if (!document.body.contains(zonaContingut)) {
      document.removeEventListener("keydown", gestionarTeclat);
      return;
    }

    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    if (model.estat === "EXERCICIS") {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        model.avancarPas();
        renderitzarVista();
      } else if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        model.nouExercici();
        renderitzarVista();
      }
    }
  };

  document.addEventListener("keydown", gestionarTeclat);
  renderitzarVista();
}
