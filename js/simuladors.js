const PARELLS_DIACRITICS = [
  { amb: "més", catAmb: "Adverbi de quantitat", exAmb: "Vull més aigua, si us plau.", sense: "mes", catSense: "Nom / Conjunció", exSense: "El mes de maig farà calor." },
  { amb: "bé", catAmb: "Adverbi / Nom", exAmb: "Ho has fet molt bé!", sense: "be", catSense: "Anyell / Lletra", exSense: "El be pastura al prat." },
  { amb: "mà", catAmb: "Part del cos", exAmb: "Dona'm la mà per creuar.", sense: "ma", catSense: "Possessiu àton", exSense: "Aquesta és ma casa." },
  { amb: "què", catAmb: "Pronom interrogatiu/relatiu", exAmb: "Què vols berenar avui?", sense: "que", catSense: "Conjunció / Relatiu àton", exSense: "Espero que vinguis aviat." },
  { amb: "sí", catAmb: "Adverbi d'afirmació", exAmb: "Sí, vindré demà a l'escola.", sense: "si", catSense: "Conjunció condicional / Nota", exSense: "Si plou, jugarem a dins." }
];

export function muntarSimulador(tipus, contenidor) {
  if (tipus === "duc") {
    muntarSimuladorDUC(contenidor);
  } else if (tipus === "diacritics") {
    muntarSimuladorDiacritics(contenidor);
  } else if (tipus === "dibuix") {
    muntarSimuladorDibuix(contenidor);
  }
}

function muntarSimuladorDUC(contenidor) {
  let numero = 269;
  let pas = 0;

  const convertirCatala = (n) => {
    const unitats = ["", "u", "dos", "tres", "quatre", "cinc", "sis", "set", "vuit", "nou"];
    const especials = ["deu", "onze", "dotze", "tretze", "catorze", "quinze", "setze", "disset", "divuit", "dinou"];
    const desenes = ["", "", "vint", "trenta", "quaranta", "cinquanta", "seixanta", "setanta", "vuitanta", "noranta"];

    const c = Math.floor(n / 100);
    const d = Math.floor((n % 100) / 10);
    const u = n % 10;

    const partC = c === 1 ? "cent" : `${unitats[c]}-cents`;
    let partDU = "";
    const resta = n % 100;

    if (resta === 0) partDU = "";
    else if (resta < 10) partDU = unitats[resta];
    else if (resta < 20) partDU = especials[resta - 10];
    else if (d === 2) partDU = u === 0 ? "vint" : `vint-i-${unitats[u]}`;
    else partDU = u === 0 ? desenes[d] : `${desenes[d]}-${unitats[u]}`;

    return [partC, partDU].filter(Boolean).join(" ");
  };

  const render = () => {
    const c = Math.floor(numero / 100);
    const d = Math.floor((numero % 100) / 10);
    const u = numero % 10;

    contenidor.innerHTML = `
      <div class="zona-demo">
        <h3>Simulació interactiva · Regla del DUC</h3>
        <div class="duc-numero">${numero}</div>
        <div class="duc-lletres">« ${pas >= 3 ? convertirCatala(numero) : "??? - ??? - ???"} »</div>
        <div class="duc-columnes">
          <div class="duc-casella">
            <div class="lletra" style="color:#2563eb">D · Desenes</div>
            <div class="xifra">${pas >= 1 ? d : "?"}</div>
            <div>${pas >= 1 ? `Valor: ${d * 10} unitats` : "Valor: ?? unitats"}</div>
          </div>
          <div class="duc-casella">
            <div class="lletra" style="color:#16a34a">U · Unitats</div>
            <div class="xifra">${pas >= 2 ? u : "?"}</div>
            <div>${pas >= 2 ? `Valor: ${u} unitats` : "Valor: ?? unitats"}</div>
          </div>
          <div class="duc-casella">
            <div class="lletra" style="color:#ea580c">C · Centenes</div>
            <div class="xifra">${pas >= 3 ? c : "?"}</div>
            <div>${pas >= 3 ? `Valor: ${c * 100} unitats` : "Valor: ?? unitats"}</div>
          </div>
        </div>
        <div class="controls-demo">
          <button type="button" id="duc-pas" class="btn-primari">${pas < 3 ? "Següent pas (DUC)" : "Tot descobert!"}</button>
          <button type="button" id="duc-nou" class="btn-secundari">Canviar número</button>
        </div>
      </div>
    `;

    contenidor.querySelector("#duc-pas").addEventListener("click", () => {
      if (pas < 3) {
        pas += 1;
        render();
      }
    });

    contenidor.querySelector("#duc-nou").addEventListener("click", () => {
      numero = Math.floor(100 + Math.random() * 900);
      pas = 0;
      render();
    });
  };

  render();
}

function muntarSimuladorDiacritics(contenidor) {
  let index = 0;

  const render = () => {
    const item = PARELLS_DIACRITICS[index];
    contenidor.innerHTML = `
      <div class="zona-demo">
        <h3>Simulació interactiva · Targetes duals d'accents diacrítics (${index + 1} de ${PARELLS_DIACRITICS.length})</h3>
        <div class="llista-detalls">
          <div class="caixa-info" style="border-color:#93c5fd; background:#eff6ff;">
            <span class="etiqueta-etapa" style="background:#1d4ed8">AMB ACCENT DIACRÍTIC</span>
            <h4 style="font-size:2rem; margin:0.5rem 0; color:#1e3a8a">${item.amb}</h4>
            <p><strong>Categoria:</strong> ${item.catAmb}</p>
            <p><strong>Exemple:</strong> ${item.exAmb}</p>
          </div>
          <div class="caixa-info" style="border-color:#86efac; background:#f0fdf4;">
            <span class="etiqueta-etapa" style="background:#15803d">SENSE ACCENT</span>
            <h4 style="font-size:2rem; margin:0.5rem 0; color:#14532d">${item.sense}</h4>
            <p><strong>Categoria:</strong> ${item.catSense}</p>
            <p><strong>Exemple:</strong> ${item.exSense}</p>
          </div>
        </div>
        <div class="controls-demo">
          <button type="button" id="dia-ant" class="btn-secundari">← Anterior</button>
          <button type="button" id="dia-seg" class="btn-primari">Següent →</button>
        </div>
      </div>
    `;

    contenidor.querySelector("#dia-ant").addEventListener("click", () => {
      index = (index - 1 + PARELLS_DIACRITICS.length) % PARELLS_DIACRITICS.length;
      render();
    });

    contenidor.querySelector("#dia-seg").addEventListener("click", () => {
      index = (index + 1) % PARELLS_DIACRITICS.length;
      render();
    });
  };

  render();
}

function muntarSimuladorDibuix(contenidor) {
  contenidor.innerHTML = `
    <div class="zona-demo">
      <h3>Simulació tàctil · Pissarra de Dibuix Infantil</h3>
      <p style="margin-top:0; color:#115e59;">Dibuixa amb el dit, el llapis tàctil o el ratolí. Cada traç cobra vida amb estrelles!</p>
      <canvas id="canvas-infantil" class="canvas-infantil"></canvas>
      <div class="controls-demo">
        <button type="button" id="btn-netejar-canvas" class="btn-secundari">Netejar pissarra</button>
      </div>
    </div>
  `;

  const canvas = contenidor.querySelector("#canvas-infantil");
  const ctx = canvas.getContext("2d");
  let dpr = 1;
  let ultimAmplada = 0;
  let ultimaAlcada = 0;

  const ajustarMida = () => {
    const rect = canvas.getBoundingClientRect();
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (!w || !h || (w === ultimAmplada && h === ultimaAlcada)) return;

    ultimAmplada = w;
    ultimaAlcada = h;
    dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  ajustarMida();

  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(ajustarMida);
    observer.observe(canvas);
  } else {
    window.addEventListener("resize", ajustarMida);
  }

  let dibuixant = false;
  const colors = ["#db2777", "#2563eb", "#16a34a", "#ea580c", "#7c3aed"];
  let colorActual = colors[0];

  const obtenirPunt = (e) => {
    const rect = canvas.getBoundingClientRect();
    let clientX = e.clientX;
    let clientY = e.clientY;
    if ((typeof clientX !== "number" || typeof clientY !== "number") && e.touches && e.touches[0]) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    }
    return {
      x: (clientX || 0) - rect.left,
      y: (clientY || 0) - rect.top
    };
  };

  const iniciarTrac = (e) => {
    if (e.cancelable) e.preventDefault();
    const pt = obtenirPunt(e);
    dibuixant = true;
    colorActual = colors[Math.floor(Math.random() * colors.length)];
    ctx.strokeStyle = colorActual;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  };

  const moureTrac = (e) => {
    if (!dibuixant) return;
    if (e.cancelable) e.preventDefault();
    const pt = obtenirPunt(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();

    ctx.fillStyle = colorActual;
    ctx.beginPath();
    ctx.arc(pt.x + (Math.random() * 16 - 8), pt.y + (Math.random() * 16 - 8), 2.5, 0, Math.PI * 2);
    ctx.fill();
  };

  const aturar = () => {
    dibuixant = false;
  };

  if (window.PointerEvent) {
    canvas.addEventListener("pointerdown", iniciarTrac, { passive: false });
    canvas.addEventListener("pointermove", moureTrac, { passive: false });
    canvas.addEventListener("pointerup", aturar);
    canvas.addEventListener("pointercancel", aturar);
    canvas.addEventListener("pointerleave", aturar);
  } else {
    canvas.addEventListener("mousedown", iniciarTrac);
    canvas.addEventListener("mousemove", moureTrac);
    window.addEventListener("mouseup", aturar);
    canvas.addEventListener("touchstart", iniciarTrac, { passive: false });
    canvas.addEventListener("touchmove", moureTrac, { passive: false });
    canvas.addEventListener("touchend", aturar);
  }

  contenidor.querySelector("#btn-netejar-canvas").addEventListener("click", () => {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  });
}
