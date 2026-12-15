/**
 * Utilitats compartides per a les activitats pas a pas de Multiplicacions i Divisions.
 */

const ID_EINES = "eines-operacions-xifres-capcalera";

export const NOMS_POSICIO = [
  "unitats",
  "desenes",
  "centenes",
  "unitats de miler",
  "desenes de miler",
  "centenes de miler",
  "unitats de milió"
];

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function xifresDretaAEsquerra(nombre) {
  return Array.from(String(nombre), Number).reverse();
}

export function enter(llistaXifresDretaAEsquerra) {
  return Number(llistaXifresDretaAEsquerra.slice().reverse().join(""));
}

export function nombreAleatori(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function netejarEinesOperacionsXifresCapcalera() {
  document.body.classList.remove("mode-operacions-xifres");
  const contenidorCapcalera = document.getElementById(ID_EINES);
  const accionsCapcalera = document.querySelector(".accions-capcalera");
  if (contenidorCapcalera) {
    contenidorCapcalera.innerHTML = "";
    contenidorCapcalera.classList.add("ocult");
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.remove("amb-eines-sumes-portades");
  }
}

export function muntarEinesCapcalera() {
  document.body.classList.add("mode-operacions-xifres");
  const contenidorEines = document.getElementById(ID_EINES);
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  contenidorEines.classList.remove("ocult");
  contenidorEines.innerHTML = `
    <div class="controls-sumes-capcalera">
      <button type="button" class="btn-sumes-capcalera btn-sumes-blau" data-accio="pas">Següent pas</button>
      <button type="button" class="btn-sumes-capcalera btn-sumes-verd" data-accio="nou">Nou exercici</button>
    </div>
  `;
  accionsCapcalera.classList.add("amb-eines-sumes-portades");

  return {
    btnPas: contenidorEines.querySelector('[data-accio="pas"]'),
    btnNou: contenidorEines.querySelector('[data-accio="nou"]')
  };
}

export function vincularTeclat(zona, ferPas, ferNou) {
  const gestionarTeclat = (e) => {
    if (!document.body.contains(zona)) {
      document.removeEventListener("keydown", gestionarTeclat);
      return;
    }
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea") return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      ferPas();
    } else if (e.key === "n" || e.key === "N") {
      e.preventDefault();
      ferNou();
    }
  };
  document.addEventListener("keydown", gestionarTeclat);
}

/**
 * Genera una graella vertical alineada a la dreta.
 * files: [{ signe, cels: { [columnaDesDeLaDreta]: { t, cls } }, classe }] o { linia: true }
 */
export function graellaVertical(files, nColumnes) {
  const html = files
    .map((fila) => {
      if (fila.linia) {
        return `<div class="op-linia"></div>`;
      }
      let cel = "";
      for (let col = nColumnes - 1; col >= 0; col--) {
        const dada = fila.cels ? fila.cels[col] : null;
        cel += dada
          ? `<span class="op-cel ${dada.cls || ""}">${escapeHtml(dada.t)}</span>`
          : `<span class="op-cel"></span>`;
      }
      return `
        <div class="op-fila ${fila.classe || ""}">
          <span class="op-signe">${fila.signe ? escapeHtml(fila.signe) : ""}</span>
          ${cel}
        </div>`;
    })
    .join("");
  return `<div class="op-graella" style="--op-columnes:${nColumnes}">${html}</div>`;
}

export function confetiHtml() {
  return `<div class="sumes-confeti-capa" aria-hidden="true">${Array.from({ length: 28 })
    .map((_, idx) => {
      const left = (idx * 37) % 100;
      const delay = ((idx * 0.13) % 1.4).toFixed(2);
      return `<span class="sumes-confeti-peca c-${idx % 4}" style="left:${left}%;animation-delay:${delay}s;"></span>`;
    })
    .join("")}</div>`;
}
