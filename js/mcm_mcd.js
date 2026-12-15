/**
 * Mínim Comú Múltiple (m.c.m.) i Màxim Comú Divisor (M.C.D.) — Model lògic i vista interactiva
 * adaptats a iaDaina-web a partir de diccionarimcmMcd.py, grafics_mcmMcd.py i mcmMcd.py.
 */

export const PARELLES_EXERCICIS = [
  [12, 18], [15, 20], [16, 24], [18, 24], [20, 30],
  [24, 36], [28, 42], [30, 45], [32, 48], [36, 48],
  [40, 60], [45, 75], [48, 72], [50, 75], [54, 72],
  [60, 84], [60, 90], [72, 96], [80, 120], [90, 150],
  [14, 21], [25, 35], [18, 30], [24, 40], [36, 54]
];

function mcdEuclides(a, b) {
  let x = Math.abs(Number(a));
  let y = Math.abs(Number(b));
  while (y !== 0) {
    const temp = y;
    y = x % y;
    x = temp;
  }
  return x;
}

function mcmEuclides(a, b) {
  const divisor = mcdEuclides(a, b);
  if (divisor === 0) return 0;
  return Math.abs(Math.floor((Number(a) / divisor) * Number(b)));
}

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

export function obtenirDiccionariFactors(passos) {
  const factors = {};
  for (const pas of passos || []) {
    const factor = pas.divisor;
    factors[factor] = (factors[factor] || 0) + 1;
  }
  return factors;
}

export function obtenirTermesPotencies(factorsDict) {
  if (!factorsDict) return [];
  const clausOrdenades = Object.keys(factorsDict)
    .map(Number)
    .sort((a, b) => a - b);

  return clausOrdenades.map((base) => ({
    base: String(base),
    exponent: factorsDict[base] > 1 ? String(factorsDict[base]) : null
  }));
}

export function formatarProductePotencies(factorsDict) {
  const termes = obtenirTermesPotencies(factorsDict);
  if (!termes.length) return "1";
  return termes.map((t) => (t.exponent ? `${t.base}(${t.exponent})` : t.base)).join(" · ");
}

export function analitzarParella(x, y) {
  const passosX = calcularPassosDescomposicio(x);
  const passosY = calcularPassosDescomposicio(y);

  const factorsX = obtenirDiccionariFactors(passosX);
  const factorsY = obtenirDiccionariFactors(passosY);

  const conjuntX = new Set(Object.keys(factorsX).map(Number));
  const conjuntY = new Set(Object.keys(factorsY).map(Number));

  const totsFactors = Array.from(new Set([...conjuntX, ...conjuntY])).sort((a, b) => a - b);
  const comuns = Array.from(conjuntX)
    .filter((f) => conjuntY.has(f))
    .sort((a, b) => a - b);

  // m.c.m.: comuns i no comuns amb el major exponent
  const factorsMcm = {};
  for (const f of totsFactors) {
    factorsMcm[f] = Math.max(factorsX[f] || 0, factorsY[f] || 0);
  }
  const valorMcm = mcmEuclides(x, y);

  // M.C.D.: només comuns amb el menor exponent
  const factorsMcd = {};
  for (const f of comuns) {
    factorsMcd[f] = Math.min(factorsX[f], factorsY[f]);
  }
  const valorMcd = mcdEuclides(x, y);

  return {
    x,
    y,
    passosX,
    passosY,
    factorsXStr: formatarProductePotencies(factorsX),
    factorsYStr: formatarProductePotencies(factorsY),
    termesX: obtenirTermesPotencies(factorsX),
    termesY: obtenirTermesPotencies(factorsY),
    mcmValor: valorMcm,
    mcmExpressio: formatarProductePotencies(factorsMcm),
    termesMcm: obtenirTermesPotencies(factorsMcm),
    mcdValor: valorMcd,
    mcdExpressio: Object.keys(factorsMcd).length ? formatarProductePotencies(factorsMcd) : "1",
    termesMcd: obtenirTermesPotencies(factorsMcd),
    teComuns: comuns.length > 0
  };
}

export const TEORIA_MCM_PAGINA_1 = {
  titol: "Mínim Comú Múltiple (m.c.m.)",
  definicio:
    "El mínim comú múltiple (m.c.m.) de dos o més nombres naturals és el múltiple " +
    "comú més petit diferent de zero. Per calcular-lo: 1) Descomposem cada nombre " +
    "en factors primers amb la ratlla vertical. 2) Multipliquem els factors primers " +
    "comuns i no comuns elevats al seu major exponent.",
  exemple: analitzarParella(12, 18)
};

export const TEORIA_MCD_PAGINA_2 = {
  titol: "Màxim Comú Divisor (M.C.D.)",
  definicio:
    "El màxim comú divisor (M.C.D.) de dos o més nombres naturals és el divisor comú " +
    "més gran que els divideix de manera exacta. Per calcular-lo: 1) Descomposem cada " +
    "nombre en factors primers amb la ratlla vertical. 2) Multipliquem només els " +
    "factors primers comuns elevats al seu menor exponent.",
  exemple: analitzarParella(24, 36)
};

export function generarExerciciAleatori(ultimaParella = null) {
  const opcions = PARELLES_EXERCICIS.filter(
    ([a, b]) =>
      !ultimaParella ||
      !((a === ultimaParella[0] && b === ultimaParella[1]) || (a === ultimaParella[1] && b === ultimaParella[0]))
  );
  const llista = opcions.length ? opcions : PARELLES_EXERCICIS;
  let [x, y] = llista[Math.floor(Math.random() * llista.length)];
  if (Math.random() < 0.5) {
    [x, y] = [y, x];
  }
  return analitzarParella(x, y);
}

export class McmMcdModel {
  constructor() {
    this.estat = "MENU"; // MENU, TEORIA_1, TEORIA_2, EXERCICIS
    this.exerciciActual = generarExerciciAleatori();
    this.etapaActual = 0;
  }

  totalEtapesExercici() {
    if (!this.exerciciActual) return 2;
    return this.exerciciActual.passosX.length + this.exerciciActual.passosY.length + 2;
  }

  canviarEstat(nouEstat) {
    this.estat = nouEstat;
    if (nouEstat === "EXERCICIS") {
      this.nouExercici();
    }
  }

  nouExercici() {
    const ultima = this.exerciciActual
      ? [this.exerciciActual.x, this.exerciciActual.y]
      : null;
    this.exerciciActual = generarExerciciAleatori(ultima);
    this.etapaActual = 0;
  }

  avancarPas() {
    const total = this.totalEtapesExercici();
    if (this.etapaActual < total) {
      this.etapaActual += 1;
    }
  }
}

export function netejarEinesMcmMcdCapcalera() {
  document.body.classList.remove("mode-mcm-mcd");
  const contenidorCapcalera = document.getElementById("eines-mcm-mcd-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");
  if (contenidorCapcalera) {
    contenidorCapcalera.innerHTML = "";
    contenidorCapcalera.classList.add("ocult");
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.remove("amb-eines-mcm-mcd");
  }
}

function renderitzarPotenciesHtml(termes, prefix = "", sufix = "") {
  const parts = (termes || [])
    .map(
      (t) =>
        `<span class="mcm-potencia-base">${t.base}${
          t.exponent ? `<sup class="mcm-potencia-exp">${t.exponent}</sup>` : ""
        }</span>`
    )
    .join(`<span class="mcm-potencia-sep"> &middot; </span>`);

  const cos = parts || `<span class="mcm-potencia-base">1</span>`;
  return `<span class="mcm-expressio-potencies">${prefix}${cos}${sufix}</span>`;
}

function renderitzarTaulaDescomposicioHtml(numero, passosVisibles, pasActiuIndex = null) {
  const valorsEsquerra = [numero, ...passosVisibles.map((p) => p.quocient)];
  const filesHtml = valorsEsquerra
    .map((val, filaIdx) => {
      const esPasFila = filaIdx < passosVisibles.length;
      const pasInfo = esPasFila ? passosVisibles[filaIdx] : null;
      const esFilaActiva = pasActiuIndex !== null && filaIdx === pasActiuIndex;
      const esQuocientActiu = pasActiuIndex !== null && filaIdx === pasActiuIndex + 1;

      const classeFila = esFilaActiva ? " mcm-fila-activa" : "";
      const classeEsq = esQuocientActiu ? " mcm-quocient-actiu" : "";
      const classeDiv = esFilaActiva ? " mcm-factor-actiu" : "";
      const textDreta = pasInfo ? String(pasInfo.divisor) : "";

      return `
        <div class="mcm-fila-taula${classeFila}">
          <div class="mcm-col-esq${classeEsq}">${val}</div>
          <div class="mcm-col-dreta${classeDiv}">${textDreta}</div>
        </div>
      `;
    })
    .join("");

  return `
    <div class="mcm-taula-descomposicio" role="table" aria-label="Taula de descomposició en factors primers">
      ${filesHtml}
    </div>
  `;
}

function renderitzarPaginaTeoriaHtml(dades, numPagina, esMcm) {
  const ex = dades.exemple;
  const xVal = ex.x;
  const yVal = ex.y;
  const titEx = `Exemple: calcular el ${esMcm ? "m.c.m." : "M.C.D."}(${xVal}, ${yVal})`;

  const regraHtml = esMcm
    ? renderitzarPotenciesHtml(
        ex.termesMcm,
        `m.c.m.(${xVal}, ${yVal}) = `,
        ` = ${ex.mcmValor}`
      )
    : ex.teComuns
    ? renderitzarPotenciesHtml(
        ex.termesMcd,
        `M.C.D.(${xVal}, ${yVal}) = `,
        ` = ${ex.mcdValor}`
      )
    : `<span class="mcm-expressio-potencies">M.C.D.(${xVal}, ${yVal}) = 1 (no hi ha factors comuns)</span>`;

  return `
    <div class="mcm-vista mcm-teoria">
      <div class="mcm-capcalera-interna">
        <h2 class="mcm-titol-pantalla">Teoria &mdash; P&agrave;gina ${numPagina} de 2: ${dades.titol}</h2>
        <p class="mcm-definicio">${dades.definicio}</p>
      </div>

      <div class="mcm-graella-teoria">
        <div class="mcm-col-descomposicio">
          <h3 class="mcm-titol-col">Descomposici&oacute; de ${xVal}</h3>
          ${renderitzarTaulaDescomposicioHtml(xVal, ex.passosX, null)}
        </div>

        <div class="mcm-col-descomposicio">
          <h3 class="mcm-titol-col">Descomposici&oacute; de ${yVal}</h3>
          ${renderitzarTaulaDescomposicioHtml(yVal, ex.passosY, null)}
        </div>

        <div class="mcm-col-calcul">
          <h3 class="mcm-titol-exemple ${esMcm ? "es-mcm" : "es-mcd"}">${titEx}</h3>
          <div class="mcm-bloc-pas">
            <div class="mcm-etiqueta-pas">1. Expressi&oacute; en factors primers:</div>
            <div class="mcm-linia-factor">
              ${renderitzarPotenciesHtml(ex.termesX, `&bull; ${xVal} = `)}
            </div>
            <div class="mcm-linia-factor">
              ${renderitzarPotenciesHtml(ex.termesY, `&bull; ${yVal} = `)}
            </div>
          </div>

          <div class="mcm-bloc-pas">
            <div class="mcm-etiqueta-pas">
              2. Prenem ${
                esMcm
                  ? "els factors comuns i no comuns amb el MAJOR exponent:"
                  : "nom&eacute;s els factors comuns amb el MENOR exponent:"
              }
            </div>
            <div class="mcm-resultat-destacat ${esMcm ? "es-mcm" : "es-mcd"}">
              ${regraHtml}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function muntarMcmMcd(_context, contenidor) {
  const model = new McmMcdModel();

  document.body.classList.add("mode-mcm-mcd");
  const contenidorEines = document.getElementById("eines-mcm-mcd-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  if (contenidorEines) {
    contenidorEines.classList.remove("ocult");
    contenidorEines.innerHTML = "";
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.add("amb-eines-mcm-mcd");
  }

  contenidor.innerHTML = `
    <section class="panell-mcm-mcd" aria-label="Activitat de Mínim Comú Múltiple i Màxim Comú Divisor">
      <div id="mcm-contingut-dinamic" class="mcm-contingut-dinamic"></div>
    </section>
  `;

  const zonaContingut = contenidor.querySelector("#mcm-contingut-dinamic");

  const renderitzarEinesCapcalera = () => {
    if (!contenidorEines) return;

    if (model.estat === "MENU") {
      contenidorEines.innerHTML = "";
      return;
    }

    if (model.estat === "TEORIA_1") {
      contenidorEines.innerHTML = `
        <div class="controls-mcm-capcalera">
          <button type="button" id="btn-mcm-menu" class="btn-mcm-capcalera btn-mcm-menu">&larr; Men&uacute; principal</button>
          <button type="button" id="btn-mcm-pag2" class="btn-mcm-capcalera btn-mcm-taronja">P&agrave;gina 2: M.C.D. &rarr;</button>
        </div>
      `;
      contenidorEines.querySelector("#btn-mcm-menu")?.addEventListener("click", () => {
        model.canviarEstat("MENU");
        renderitzarVista();
      });
      contenidorEines.querySelector("#btn-mcm-pag2")?.addEventListener("click", () => {
        model.canviarEstat("TEORIA_2");
        renderitzarVista();
      });
      return;
    }

    if (model.estat === "TEORIA_2") {
      contenidorEines.innerHTML = `
        <div class="controls-mcm-capcalera">
          <button type="button" id="btn-mcm-menu" class="btn-mcm-capcalera btn-mcm-menu">&larr; Men&uacute; principal</button>
          <button type="button" id="btn-mcm-pag1" class="btn-mcm-capcalera btn-mcm-blau">&larr; P&agrave;gina 1: m.c.m.</button>
        </div>
      `;
      contenidorEines.querySelector("#btn-mcm-menu")?.addEventListener("click", () => {
        model.canviarEstat("MENU");
        renderitzarVista();
      });
      contenidorEines.querySelector("#btn-mcm-pag1")?.addEventListener("click", () => {
        model.canviarEstat("TEORIA_1");
        renderitzarVista();
      });
      return;
    }

    if (model.estat === "EXERCICIS") {
      const totalEtapes = model.totalEtapesExercici();
      const completat = model.etapaActual >= totalEtapes;
      const textBotoPas = completat ? "Completat" : "Seg&uuml;ent pas";

      contenidorEines.innerHTML = `
        <div class="controls-mcm-capcalera">
          <button type="button" id="btn-mcm-menu" class="btn-mcm-capcalera btn-mcm-menu">&larr; Men&uacute; principal</button>
          <button type="button" id="btn-mcm-pas" class="btn-mcm-capcalera btn-mcm-verd" ${completat ? "disabled" : ""}>${textBotoPas}</button>
          <button type="button" id="btn-mcm-nou" class="btn-mcm-capcalera btn-mcm-blau">Nou exercici</button>
        </div>
      `;
      contenidorEines.querySelector("#btn-mcm-menu")?.addEventListener("click", () => {
        model.canviarEstat("MENU");
        renderitzarVista();
      });
      contenidorEines.querySelector("#btn-mcm-pas")?.addEventListener("click", () => {
        model.avancarPas();
        renderitzarVista();
      });
      contenidorEines.querySelector("#btn-mcm-nou")?.addEventListener("click", () => {
        model.nouExercici();
        renderitzarVista();
      });
    }
  };

  const renderitzarVista = () => {
    renderitzarEinesCapcalera();

    if (model.estat === "MENU") {
      zonaContingut.innerHTML = `
        <div class="mcm-vista mcm-menu">
          <h2 class="mcm-titol-pantalla">M&iacute;nim Com&uacute; M&uacute;ltiple i M&agrave;xim Com&uacute; Divisor</h2>
          <div class="mcm-menu-botons">
            <button type="button" id="btn-mcm-anara-teoria" class="mcm-btn-menu mcm-btn-blau">
              1. Teoria (m.c.m. i M.C.D. amb exemples)
            </button>
            <button type="button" id="btn-mcm-anara-exercicis" class="mcm-btn-menu mcm-btn-verd">
              2. Exercicis resolts pas a pas
            </button>
          </div>
        </div>
      `;

      zonaContingut.querySelector("#btn-mcm-anara-teoria")?.addEventListener("click", () => {
        model.canviarEstat("TEORIA_1");
        renderitzarVista();
      });
      zonaContingut.querySelector("#btn-mcm-anara-exercicis")?.addEventListener("click", () => {
        model.canviarEstat("EXERCICIS");
        renderitzarVista();
      });
      return;
    }

    if (model.estat === "TEORIA_1") {
      zonaContingut.innerHTML = renderitzarPaginaTeoriaHtml(TEORIA_MCM_PAGINA_1, 1, true);
      return;
    }

    if (model.estat === "TEORIA_2") {
      zonaContingut.innerHTML = renderitzarPaginaTeoriaHtml(TEORIA_MCD_PAGINA_2, 2, false);
      return;
    }

    if (model.estat === "EXERCICIS") {
      const exercici = model.exerciciActual;
      const xVal = exercici.x;
      const yVal = exercici.y;
      const passosX = exercici.passosX;
      const passosY = exercici.passosY;
      const nx = passosX.length;
      const ny = passosY.length;
      const totalEtapes = model.totalEtapesExercici();
      const etapa = model.etapaActual;
      const completat = etapa >= totalEtapes;

      const mostratsX = Math.min(etapa, nx);
      const mostratsY = Math.max(0, Math.min(etapa - nx, ny));

      const pasActiuX = etapa >= 1 && etapa <= nx ? mostratsX - 1 : null;
      const pasActiuY = etapa > nx && etapa <= nx + ny ? mostratsY - 1 : null;

      const taulaXHtml = renderitzarTaulaDescomposicioHtml(
        xVal,
        passosX.slice(0, mostratsX),
        pasActiuX
      );
      const taulaYHtml = renderitzarTaulaDescomposicioHtml(
        yVal,
        passosY.slice(0, mostratsY),
        pasActiuY
      );

      let explicacioHtml = "";
      if (etapa === 0) {
        explicacioHtml = `
          <p class="mcm-indicacio-exercici">
            Prem el bot&oacute; &ldquo;Seg&uuml;ent pas&rdquo; per anar descomposant primer el ${xVal},
            despr&eacute;s el ${yVal}, i finalment calcular el m.c.m. i el M.C.D.
          </p>
        `;
      } else if (etapa <= nx) {
        const ultimX = passosX[mostratsX - 1];
        explicacioHtml = `
          <p class="mcm-pas-actual">
            Descomponent ${xVal}: dividim ${ultimX.dividend} entre ${ultimX.divisor} i obtenim ${ultimX.quocient}.
          </p>
        `;
      } else if (etapa <= nx + ny) {
        const ultimY = passosY[mostratsY - 1];
        explicacioHtml = `
          <p class="mcm-pas-actual">
            Descomponent ${yVal}: dividim ${ultimY.dividend} entre ${ultimY.divisor} i obtenim ${ultimY.quocient}.
          </p>
        `;
      }

      if (etapa >= nx + ny + 1) {
        explicacioHtml += `
          <div class="mcm-bloc-factors">
            <div class="mcm-etiqueta-pas">Descomposici&oacute; en factors primers:</div>
            <div class="mcm-linia-factor">
              ${renderitzarPotenciesHtml(exercici.termesX, `&bull; ${xVal} = `)}
            </div>
            <div class="mcm-linia-factor">
              ${renderitzarPotenciesHtml(exercici.termesY, `&bull; ${yVal} = `)}
            </div>
          </div>
        `;
      }

      if (etapa >= totalEtapes) {
        const mcmHtml = exercici.termesMcm.length
          ? renderitzarPotenciesHtml(
              exercici.termesMcm,
              `m.c.m. (${xVal}, ${yVal}) = `,
              ` = ${exercici.mcmValor}`
            )
          : `<span class="mcm-expressio-potencies">m.c.m. (${xVal}, ${yVal}) = ${exercici.mcmValor}</span>`;

        const mcdHtml = exercici.teComuns
          ? renderitzarPotenciesHtml(
              exercici.termesMcd,
              `M.C.D. (${xVal}, ${yVal}) = `,
              ` = ${exercici.mcdValor}`
            )
          : `<span class="mcm-expressio-potencies">M.C.D. (${xVal}, ${yVal}) = 1</span>`;

        explicacioHtml += `
          <div class="mcm-solucio-final">
            <div class="mcm-resultat-destacat es-mcm">${mcmHtml}</div>
            <div class="mcm-resultat-destacat es-mcd">${mcdHtml}</div>
          </div>
        `;
      }

      zonaContingut.innerHTML = `
        <div class="mcm-vista mcm-exercicis">
          <div class="mcm-capcalera-exercici">
            <h2 class="mcm-pregunta-exercici">
              Quin &eacute;s el m&iacute;nim com&uacute; m&uacute;ltiple i m&agrave;xim com&uacute; divisor entre ${xVal} i ${yVal}?
            </h2>
            <span class="mcm-estat-pas ${completat ? "completat" : ""}">
              Pas ${etapa} de ${totalEtapes}
            </span>
          </div>

          <div class="mcm-graella-exercici">
            <div class="mcm-col-descomposicio">
              <h3 class="mcm-titol-col">Nombre ${xVal}</h3>
              ${taulaXHtml}
            </div>

            <div class="mcm-col-descomposicio">
              <h3 class="mcm-titol-col">Nombre ${yVal}</h3>
              ${taulaYHtml}
            </div>

            <div class="mcm-col-calcul">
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
