/**
 * Accentuació en Català — Model i vista interactiva adaptats a iaDaina-web
 * a partir de accentuacio_2.py, diccionari_2.py i grafics_accentuacio_2.py.
 */

export const NORMES_ACCENTUACIO = [
  {
    tipus: "Paraules Agudes",
    norma: "S'accentuen si acaben en vocal, vocal + 's', 'en' o 'in'.",
    exemples: [
      { paraula: "català", silabes: ["ca", "ta", "là"], accentuada: true, raquel: "Acaba en vocal (a)." },
      { paraula: "excursió", silabes: ["ex", "cur", "si", "ó"], accentuada: true, raquel: "Acaba en vocal (ó) (en aquest cas s'accentua)." },
      { paraula: "també", silabes: ["tam", "bé"], accentuada: true, raquel: "Acaba en vocal (é)." },
      { paraula: "camió", silabes: ["ca", "mi", "ó"], accentuada: true, raquel: "Acaba en vocal (ó)." },
      { paraula: "paper", silabes: ["pa", "per"], accentuada: false, raquel: "És aguda però acaba en 'r' (no vocal, ni -s, ni -en/-in)." },
      { paraula: "parlar", silabes: ["par", "lar"], accentuada: false, raquel: "És aguda però acaba en 'r'." }
    ]
  },
  {
    tipus: "Paraules Planes",
    norma: "S'accentuen si NO acaben en vocal, vocal + 's', 'en' o 'in'.",
    exemples: [
      { paraula: "llapis", silabes: ["lla", "pis"], accentuada: true, raquel: "És plana i acaba en 's' precedida de consonant (no vocal)." },
      { paraula: "arbre", silabes: ["ar", "bre"], accentuada: false, raquel: "És plana i acaba en vocal ('e'), per tant no porta accent." },
      { paraula: "fàcil", silabes: ["fà", "cil"], accentuada: true, raquel: "És plana i acaba en consonant ('l')." },
      { paraula: "taula", silabes: ["tau", "la"], accentuada: false, raquel: "És plana i acaba en vocal (a)." },
      { paraula: "cotxe", silabes: ["cot", "xe"], accentuada: false, raquel: "És plana i acaba en vocal (e)." }
    ]
  },
  {
    tipus: "Paraules Esdrúixoles",
    norma: "S'accentuen SEMPRE (totes porten accent tònic a l'avantpenúltima síl·laba).",
    exemples: [
      { paraula: "música", silabes: ["mú", "si", "ca"], accentuada: true, raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
      { paraula: "pàgina", silabes: ["pà", "gi", "na"], accentuada: true, raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
      { paraula: "brúixola", silabes: ["brúi", "xo", "la"], accentuada: true, raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
      { paraula: "telèfon", silabes: ["te", "lè", "fon"], accentuada: true, raquel: "Atenció: telèfon porta accent perquè és esdrúixola." }
    ]
  }
];

export const BANC_JOC_REALS = [
  { paraula: "avió", silabes: ["a", "vi", "ó"], accentuada: true, tipus: "Aguda", raquel: "És aguda i acaba en vocal ('ó')." },
  { paraula: "cafè", silabes: ["ca", "fè"], accentuada: true, tipus: "Aguda", raquel: "És aguda i acaba en vocal ('è')." },
  { paraula: "excursió", silabes: ["ex", "cur", "si", "ó"], accentuada: true, tipus: "Aguda", raquel: "És aguda i acaba en vocal ('ó')." },
  { paraula: "camí", silabes: ["ca", "mí"], accentuada: true, tipus: "Aguda", raquel: "És aguda i acaba en vocal ('í')." },
  { paraula: "balcó", silabes: ["bal", "có"], accentuada: true, tipus: "Aguda", raquel: "És aguda i acaba en vocal ('ó')." },
  { paraula: "tió", silabes: ["ti", "ó"], accentuada: true, tipus: "Aguda", raquel: "És aguda i acaba en vocal ('ó')." },
  { paraula: "també", silabes: ["tam", "bé"], accentuada: true, tipus: "Aguda", raquel: "És aguda i acaba en vocal ('é')." },
  { paraula: "pastís", silabes: ["pas", "tís"], accentuada: true, tipus: "Aguda", raquel: "És aguda i acaba en vocal + 's' ('ís')." },
  { paraula: "excursionista", silabes: ["ex", "cur", "sio", "nis", "ta"], accentuada: false, tipus: "Plana", raquel: "És plana i acaba en vocal." },
  { paraula: "català", silabes: ["ca", "ta", "là"], accentuada: true, tipus: "Aguda", raquel: "És aguda i acaba en vocal ('à')." },
  { paraula: "morrió", silabes: ["mor", "ri", "ó"], accentuada: true, tipus: "Aguda", raquel: "És aguda i acaba en vocal ('ó')." },
  { paraula: "pardal", silabes: ["par", "dal"], accentuada: false, tipus: "Aguda", raquel: "És aguda però acaba en consonant ('l')." },
  { paraula: "fongs", silabes: ["fongs"], accentuada: false, tipus: "Aguda", raquel: "És aguda però acaba en grup consonàntic, per tant no porta accent." },
  { paraula: "cantant", silabes: ["can", "tant"], accentuada: false, tipus: "Aguda", raquel: "És aguda i acaba en 'nt' (consonant tancada, no s'accentua)." },
  { paraula: "paper", silabes: ["pa", "per"], accentuada: false, tipus: "Aguda", raquel: "És aguda però acaba en 'r', per tant no porta accent." },
  { paraula: "paret", silabes: ["pa", "ret"], accentuada: false, tipus: "Aguda", raquel: "És aguda però acaba en 't', per tant no porta accent." },
  { paraula: "gelat", silabes: ["ge", "lat"], accentuada: false, tipus: "Aguda", raquel: "És aguda però acaba en 't', per tant no porta accent." },

  { paraula: "llapis", silabes: ["lla", "pis"], accentuada: true, tipus: "Plana", raquel: "És plana i acaba en 's' precedida de consonant." },
  { paraula: "fàcil", silabes: ["fà", "cil"], accentuada: true, tipus: "Plana", raquel: "És plana i acaba en consonant ('l')." },
  { paraula: "útil", silabes: ["ú", "til"], accentuada: true, tipus: "Plana", raquel: "És plana i acaba en consonant ('l')." },
  { paraula: "núvol", silabes: ["nú", "vol"], accentuada: true, tipus: "Plana", raquel: "És plana i acaba en consonant ('l')." },
  { paraula: "còmode", silabes: ["cò", "mo", "de"], accentuada: true, tipus: "Esdrúixola", raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
  { paraula: "difícil", silabes: ["dí", "fi", "cil"], accentuada: true, tipus: "Plana", raquel: "És plana i acaba en consonant ('l')." },
  { paraula: "gràcies", silabes: ["grà", "cies"], accentuada: true, tipus: "Plana", raquel: "És plana i porta accent gràfic." },
  { paraula: "antics", silabes: ["an", "tics"], accentuada: true, tipus: "Plana", raquel: "És plana i acaba en grup consonàntic amb 's'." },
  { paraula: "feble", silabes: ["fe", "ble"], accentuada: false, tipus: "Plana", raquel: "És plana i acaba en vocal ('e'), per tant no porta accent." },
  { paraula: "taula", silabes: ["tau", "la"], accentuada: false, tipus: "Plana", raquel: "És plana i acaba en vocal ('a'), per tant no porta accent." },
  { paraula: "cotxe", silabes: ["cot", "xe"], accentuada: false, tipus: "Plana", raquel: "És plana i acaba en vocal ('e'), per tant no porta accent." },
  { paraula: "finestra", silabes: ["fi", "nes", "tra"], accentuada: false, tipus: "Plana", raquel: "És plana i acaba en vocal ('a'), per tant no porta accent." },
  { paraula: "cartera", silabes: ["car", "te", "ra"], accentuada: false, tipus: "Plana", raquel: "És plana i acaba en vocal ('a'), per tant no porta accent." },
  { paraula: "llibres", silabes: ["lli", "bres"], accentuada: false, tipus: "Plana", raquel: "És plana i acaba en vocal + 's' ('es'), per tant no porta accent." },
  { paraula: "xocolata", silabes: ["xo", "co", "la", "ta"], accentuada: false, tipus: "Plana", raquel: "És plana i acaba en vocal ('a'), per tant no porta accent." },

  { paraula: "plàtan", silabes: ["plà", "tan"], accentuada: true, tipus: "Esdrúixola", raquel: "És una paraula esdrúixola (avantpenúltima síl·laba) i s'accentua sempre." },
  { paraula: "piràmide", silabes: ["pi", "rà", "mi", "de"], accentuada: true, tipus: "Esdrúixola", raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
  { paraula: "pàgina", silabes: ["pà", "gi", "na"], accentuada: true, tipus: "Esdrúixola", raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
  { paraula: "brúixola", silabes: ["brúi", "xo", "la"], accentuada: true, tipus: "Esdrúixola", raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
  { paraula: "màgic", silabes: ["mà", "gic"], accentuada: true, tipus: "Esdrúixola", raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
  { paraula: "telèfon", silabes: ["te", "lè", "fon"], accentuada: true, tipus: "Esdrúixola", raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
  { paraula: "crani", silabes: ["cra", "ni"], accentuada: false, tipus: "Plana", raquel: "És plana acabada en vocal, per tant no porta accent." },
  { paraula: "matemàtiques", silabes: ["ma", "te", "mà", "ti", "ques"], accentuada: true, tipus: "Esdrúixola", raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
  { paraula: "pel·lícula", silabes: ["pel", "li", "cu", "la"], accentuada: true, tipus: "Esdrúixola", raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
  { paraula: "geografia", silabes: ["ge", "o", "gra", "fi", "a"], accentuada: true, tipus: "Plana", raquel: "Porta accent per hiat." },
  { paraula: "únic", silabes: ["ú", "nic"], accentuada: true, tipus: "Esdrúixola", raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
  { paraula: "lògic", silabes: ["lò", "gic"], accentuada: true, tipus: "Esdrúixola", raquel: "Totes les paraules esdrúixoles s'accentuen sempre." }
];

const REEMPLACOS = {
  "à": "a", "è": "e", "é": "e", "í": "i", "ò": "o", "ó": "o", "ú": "u",
  "À": "A", "È": "E", "É": "E", "Í": "I", "Ò": "O", "Ó": "O", "Ú": "U"
};

export function treureAccent(paraula) {
  return String(paraula || "")
    .split("")
    .map((c) => REEMPLACOS[c] || c)
    .join("");
}

function teVocalAccent(silaba) {
  return /[àèéíòóúÀÈÉÍÓÚ]/.test(String(silaba || ""));
}

class AccentuacioModel {
  constructor() {
    this.modeActual = "normes";
    this.normaIndex = 0;
    this.jocPas = 0;
    this.paraulaActual = null;
    this._ultimesParaules = [];
    this.carregarNovaParaulaJoc();
  }

  canviarMode(mode) {
    this.modeActual = mode;
    if (mode === "joc") {
      this.carregarNovaParaulaJoc();
    }
  }

  seguentNorma() {
    this.normaIndex = (this.normaIndex + 1) % NORMES_ACCENTUACIO.length;
  }

  anteriorNorma() {
    this.normaIndex = (this.normaIndex - 1 + NORMES_ACCENTUACIO.length) % NORMES_ACCENTUACIO.length;
  }

  setNormaIndex(idx) {
    if (typeof idx === "number" && idx >= 0 && idx < NORMES_ACCENTUACIO.length) {
      this.normaIndex = idx;
    }
  }

  get normaActualInfo() {
    return NORMES_ACCENTUACIO[this.normaIndex];
  }

  get paraulaSenseAccent() {
    if (!this.paraulaActual) return "";
    return treureAccent(this.paraulaActual.paraula).toUpperCase();
  }

  carregarNovaParaulaJoc() {
    let opcionsDisponibles = BANC_JOC_REALS.filter(
      (p) => !this._ultimesParaules.includes(p.paraula)
    );
    if (!opcionsDisponibles.length) {
      opcionsDisponibles = BANC_JOC_REALS;
      this._ultimesParaules = [];
    }

    const triada = opcionsDisponibles[Math.floor(Math.random() * opcionsDisponibles.length)];
    this.paraulaActual = triada;

    this._ultimesParaules.push(this.paraulaActual.paraula);
    if (this._ultimesParaules.length > 5) {
      this._ultimesParaules.shift();
    }

    this.jocPas = 0;
  }

  avancarPasJoc() {
    if (this.jocPas < 3) {
      this.jocPas += 1;
    } else {
      this.carregarNovaParaulaJoc();
    }
  }
}

export function netejarEinesAccentuacioCapcalera() {
  document.body.classList.remove("mode-accentuacio");
  const contenidorCapcalera = document.getElementById("eines-accentuacio-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");
  if (contenidorCapcalera) {
    contenidorCapcalera.innerHTML = "";
    contenidorCapcalera.classList.add("ocult");
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.remove("amb-eines-accentuacio");
  }
}

function etiquetaBotoJoc(pas) {
  if (pas === 1) return "Veure resposta i raó";
  if (pas === 2) return "Veure síl·labes";
  if (pas === 3) return "Següent paraula";
  return "Preguntar: Porta accent?";
}

function renderitzarSilabesHtml(silabes, midaGran = false) {
  return (silabes || [])
    .map((sil) => {
      const classeAccent = teVocalAccent(sil) ? " silaba-accentuada" : "";
      const classeGran = midaGran ? " silaba-joc" : "";
      return `<span class="caixa-silaba${classeAccent}${classeGran}">${sil}</span>`;
    })
    .join("");
}

export function muntarAccentuacio(context, contenidor) {
  const { accMode, accNorma } = context || {};
  const model = new AccentuacioModel();

  if (accMode) {
    model.canviarMode(accMode.id);
  }
  if (accNorma) {
    model.setNormaIndex(Number(accNorma.id));
  }

  document.body.classList.add("mode-accentuacio");
  const contenidorEines = document.getElementById("eines-accentuacio-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  if (contenidorEines) {
    contenidorEines.classList.remove("ocult");
    contenidorEines.innerHTML = "";
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.add("amb-eines-accentuacio");
  }

  contenidor.innerHTML = `
    <section class="panell-accentuacio" aria-label="Activitat d'accentuació de paraules en català">
      <div id="accent-contingut-dinamic" class="accent-contingut-dinamic"></div>
    </section>
  `;

  const zonaContingut = contenidor.querySelector("#accent-contingut-dinamic");

  const renderitzarVista = () => {
    if (model.modeActual === "normes") {
      const info = model.normaActualInfo;
      const filesHtml = info.exemples
        .map((ex) => {
          const raoCompleta = ex.raquel || "";
          return `
            <article class="fila-exemple-accent">
              <div class="paraula-exemple-accent">${ex.paraula}</div>
              <div class="silabes-exemple-accent">${renderitzarSilabesHtml(ex.silabes, false)}</div>
              <div class="rao-exemple-accent">${raoCompleta}</div>
            </article>
          `;
        })
        .join("");

      zonaContingut.innerHTML = `
        <div class="targeta-accentuacio targeta-normes-accent">
          <div class="capcalera-norma-accent">
            <h2 class="titol-norma-accent">${info.tipus}</h2>
            <p class="text-norma-accent">${info.norma}</p>
          </div>
          <div class="subtitol-exemples-accent">Exemples visuals pas a pas:</div>
          <div class="llista-exemples-accent">
            ${filesHtml}
          </div>
        </div>
      `;

      if (contenidorEines) {
        contenidorEines.innerHTML = `
          <div class="controls-acc-capcalera">
            <button type="button" id="btn-norma-ant" class="btn-acc-nav">&lt; Anterior</button>
            <span class="indicador-norma-accent">${model.normaIndex + 1} / ${NORMES_ACCENTUACIO.length}</span>
            <button type="button" id="btn-norma-seg" class="btn-acc-nav">Següent &gt;</button>
          </div>
        `;

        const btnAnt = contenidorEines.querySelector("#btn-norma-ant");
        const btnSeg = contenidorEines.querySelector("#btn-norma-seg");
        if (btnAnt) {
          btnAnt.addEventListener("click", () => {
            model.anteriorNorma();
            renderitzarVista();
          });
        }
        if (btnSeg) {
          btnSeg.addEventListener("click", () => {
            model.seguentNorma();
            renderitzarVista();
          });
        }
      }
    } else {
      const paraulaObj = model.paraulaActual;
      const paraulaMostrar = model.paraulaSenseAccent;
      const portaAccent = Boolean(paraulaObj && paraulaObj.accentuada);
      const estatAccentText = portaAccent ? "PORTA ACCENT? SÍ" : "PORTA ACCENT? NO";
      const classeAccentEstat = portaAccent ? "estat-accent-si" : "estat-accent-no";
      const raoText = paraulaObj && paraulaObj.raquel ? `Perquè: ${paraulaObj.raquel}` : "";
      const silabesHtml = renderitzarSilabesHtml(paraulaObj ? paraulaObj.silabes : [], true);

      let pasHtml = "";
      if (model.jocPas === 1) {
        pasHtml = `<p class="pregunta-joc-accent">PORTA ACCENT?</p>`;
      } else if (model.jocPas === 2) {
        pasHtml = `
          <p class="resposta-joc-accent ${classeAccentEstat}">${estatAccentText}</p>
          <p class="rao-joc-accent">${raoText}</p>
        `;
      } else if (model.jocPas >= 3) {
        pasHtml = `
          <p class="resposta-joc-accent ${classeAccentEstat}">${estatAccentText}</p>
          <p class="rao-joc-accent">${raoText}</p>
          <div class="bloc-silabes-joc">
            <span class="titol-silabes-joc">Descomposició per síl·labes:</span>
            <div class="silabes-joc-contenidor">${silabesHtml}</div>
          </div>
        `;
      }

      zonaContingut.innerHTML = `
        <div class="targeta-accentuacio targeta-joc-accent">
          <p class="instruccio-joc-accent">
            Escriu aquesta paraula al teu paper i pensa si s'ha d'accentuar:
          </p>
          <div class="paraula-joc-accent">${paraulaMostrar}</div>
          <div class="detalls-pas-joc">
            ${pasHtml}
          </div>
        </div>
      `;

      if (contenidorEines) {
        contenidorEines.innerHTML = `
          <div class="controls-acc-capcalera">
            <button type="button" id="btn-joc-accio" class="btn-acc-accio-joc">
              ${etiquetaBotoJoc(model.jocPas)}
            </button>
          </div>
        `;

        const btnAccio = contenidorEines.querySelector("#btn-joc-accio");
        if (btnAccio) {
          btnAccio.addEventListener("click", () => {
            model.avancarPasJoc();
            renderitzarVista();
          });
        }
      }
    }
  };

  const gestionarTeclat = (e) => {
    if (!document.body.contains(zonaContingut)) {
      document.removeEventListener("keydown", gestionarTeclat);
      return;
    }
    if (model.modeActual === "normes") {
      if (e.key === "ArrowLeft") {
        model.anteriorNorma();
        renderitzarVista();
      } else if (e.key === "ArrowRight") {
        model.seguentNorma();
        renderitzarVista();
      }
    }
  };
  document.addEventListener("keydown", gestionarTeclat);

  renderitzarVista();
}
