const BLANC = "#ffffff";
const FONS_PISSARRA = "#f0f8ff";
const GRIS_GUIA = "#d2d7dc";
const VERMELL_TRAC = "#e74c3c";
const BLAU_BOTO = "#3498db";
const TEXT_FOSC = "#2c3e50";

export function interpolarLinia(p1, p2, passos = 25) {
  const punts = [];
  for (let i = 0; i <= passos; i++) {
    const t = i / passos;
    punts.push([
      p1[0] + (p2[0] - p1[0]) * t,
      p1[1] + (p2[1] - p1[1]) * t
    ]);
  }
  return punts;
}

export function generarRutaNormalitzada(element, tipusTreball, caixaId = "") {
  const ruta = [];
  const cx = 0.0;
  const cy = 0.0;
  const low = String(element || "").toLowerCase();
  const yDaltMin = -0.35;
  const yBaixMin = 0.65;
  const yMitjMin = 0.15;

  if (low === "a") {
    for (let i = 0; i <= 29; i++) {
      const a = (2 * Math.PI * i) / 29.0;
      ruta.push([cx - 0.12 + 0.24 * Math.cos(a), yMitjMin + 0.28 * Math.sin(a)]);
    }
    ruta.push(...interpolarLinia([cx + 0.12, yMitjMin - 0.16], [cx + 0.12, yBaixMin]));
  } else if (low === "e") {
    ruta.push(...interpolarLinia([cx - 0.28, yMitjMin], [cx + 0.28, yMitjMin]));
    for (let i = 0; i <= 21; i++) {
      const a = (Math.PI * i) / 21.0;
      ruta.push([cx + 0.24 * Math.cos(a), yMitjMin - 0.28 * Math.sin(a)]);
    }
    ruta.push(...interpolarLinia([cx + 0.24, yMitjMin], [cx - 0.28, yBaixMin]));
  } else if (low === "i") {
    ruta.push(...interpolarLinia([cx, yMitjMin], [cx, yBaixMin]));
    ruta.push([cx, yDaltMin - 0.08]);
  } else if (low === "o") {
    for (let i = 0; i <= 24; i++) {
      const a = (2 * Math.PI * i) / 24.0;
      ruta.push([cx + 0.24 * Math.cos(a), yMitjMin + 0.28 * Math.sin(a)]);
    }
  } else if (low === "u") {
    ruta.push(...interpolarLinia([cx - 0.28, yMitjMin], [cx - 0.28, yBaixMin - 0.12]));
    for (let i = 0; i <= 14; i++) {
      const a = (Math.PI * i) / 14.0;
      ruta.push([cx + 0.28 * Math.cos(a - Math.PI), yBaixMin - 0.12 + 0.12 * Math.sin(a - Math.PI)]);
    }
    ruta.push(...interpolarLinia([cx + 0.28, yMitjMin], [cx + 0.28, yBaixMin]));
  } else {
    ruta.push(...interpolarLinia([-0.3, -0.5], [0, 0], 20));
    ruta.push(...interpolarLinia([0, 0], [0.3, 0.5], 20));
  }
  return ruta;
}

export function escalarRuta(rutaNorm, cx, cy, escalaX, escalaY) {
  return rutaNorm.map(([nx, ny]) => [
    cx + nx * escalaX,
    cy + ny * escalaY
  ]);
}

export function calcularLongitudPunts(punts) {
  if (!punts || punts.length < 2) return 0;
  let total = 0;
  for (let i = 1; i < punts.length; i++) {
    total += Math.hypot(punts[i][0] - punts[i - 1][0], punts[i][1] - punts[i - 1][1]);
  }
  return total;
}
