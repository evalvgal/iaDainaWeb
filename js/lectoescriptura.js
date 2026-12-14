const BLANC = "#ffffff";
const FONS_PISSARRA = "#f0f8ff";
const GRIS_GUIA = "#d2d7dc";
const VERMELL_TRAC = "#e74c3c";
const BLAU_BOTO = "#3498db";
const TEXT_FOSC = "#2c3e50";

function interpolarLinia(p1, p2, passos = 25) {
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

/**
 * Genera una ruta normalitzada en coordenades locals [-1, 1] x [-1, 1] per a qualsevol
 * lletra (A-Z / a-z) o nombre (0-9), escalable a qualsevol mida de canvas sense perdre proporcions.
 */
export function generarRutaNormalitzada(element, tipusTreball, caixaId = "") {
  const ruta = [];
  const cx = 0.0;
  const cy = 0.0;

  if (tipusTreball === "nombres") {
    const num = String(element || "");
    const xEsq = -0.52;
    const xDre = 0.52;
    const yDalt = -0.78;
    const yBaix = 0.78;

    if (num === "0") {
      for (let i = 0; i <= 34; i++) {
        const a = (2 * Math.PI * i) / 34.0;
        ruta.push([cx + 0.42 * Math.cos(a), cy + 0.74 * Math.sin(a)]);
      }
    } else if (num === "1") {
      ruta.push(...interpolarLinia([cx - 0.16, yDalt + 0.22], [cx, yDalt]));
      ruta.push(...interpolarLinia([cx, yDalt], [cx, yBaix]));
      ruta.push(...interpolarLinia([cx - 0.24, yBaix], [cx + 0.24, yBaix]));
    } else if (num === "2") {
      for (let i = 0; i <= 19; i++) {
        const a = Math.PI / 2 + (Math.PI * i) / 19.0;
        ruta.push([cx + 0.34 * Math.cos(a), yDalt + 0.36 + 0.36 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([cx + 0.34, yDalt + 0.36], [xEsq, yBaix]));
      ruta.push(...interpolarLinia([xEsq, yBaix], [xDre, yBaix]));
    } else if (num === "3") {
      for (let i = 0; i <= 17; i++) {
        const a = -Math.PI / 2 + (Math.PI * i) / 17.0;
        ruta.push([cx + 0.28 * Math.cos(a), cy - 0.39 + 0.39 * Math.sin(a)]);
      }
      for (let i = 0; i <= 17; i++) {
        const a = -Math.PI / 2 + (Math.PI * i) / 17.0;
        ruta.push([cx + 0.28 * Math.cos(a), cy + 0.39 + 0.39 * Math.sin(a)]);
      }
    } else if (num === "4") {
      ruta.push(...interpolarLinia([xDre - 0.12, yDalt], [xEsq + 0.12, cy + 0.18]));
      ruta.push(...interpolarLinia([xEsq + 0.12, cy + 0.18], [xDre, cy + 0.18]));
      ruta.push(...interpolarLinia([cx + 0.14, yDalt], [cx + 0.14, yBaix]));
    } else if (num === "5") {
      ruta.push(...interpolarLinia([xDre, yDalt], [xEsq, yDalt]));
      ruta.push(...interpolarLinia([xEsq, yDalt], [xEsq, cy - 0.04]));
      for (let i = 0; i <= 19; i++) {
        const a = -Math.PI / 2 + (1.5 * Math.PI * i) / 19.0;
        ruta.push([cx + 0.34 * Math.cos(a), cy + 0.36 + 0.42 * Math.sin(a)]);
      }
    } else if (num === "6") {
      for (let i = 0; i <= 19; i++) {
        const a = Math.PI / 2 + (Math.PI * i) / 19.0;
        ruta.push([cx + 0.12 + 0.34 * Math.cos(a), yDalt + 0.36 + 0.36 * Math.sin(a)]);
      }
      for (let i = 0; i <= 24; i++) {
        const a = (2 * Math.PI * i) / 24.0;
        ruta.push([cx + 0.06 + 0.32 * Math.cos(a), cy + 0.34 + 0.38 * Math.sin(a)]);
      }
    } else if (num === "7") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xDre, yDalt]));
      ruta.push(...interpolarLinia([xDre, yDalt], [xEsq + 0.14, yBaix]));
    } else if (num === "8") {
      for (let i = 0; i <= 19; i++) {
        const a = (2 * Math.PI * i) / 19.0;
        ruta.push([cx + 0.28 * Math.cos(a), cy - 0.36 + 0.36 * Math.sin(a)]);
      }
      for (let i = 0; i <= 19; i++) {
        const a = (2 * Math.PI * i) / 19.0;
        ruta.push([cx + 0.34 * Math.cos(a), cy + 0.38 + 0.4 * Math.sin(a)]);
      }
    } else if (num === "9") {
      for (let i = 0; i <= 24; i++) {
        const a = (2 * Math.PI * i) / 24.0;
        ruta.push([cx + 0.06 + 0.32 * Math.cos(a), cy - 0.34 + 0.38 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([cx + 0.38, cy - 0.34], [cx - 0.2, yBaix]));
    }
  } else if (caixaId === "majuscules") {
    const up = String(element || "").toUpperCase();
    const xEsq = -0.52;
    const xDre = 0.52;
    const yDalt = -0.78;
    const yBaix = 0.78;
    const yMitj = 0.0;

    if (up === "A") {
      ruta.push(...interpolarLinia([xEsq + 0.1, yBaix], [cx, yDalt]));
      ruta.push(...interpolarLinia([cx, yDalt], [xDre - 0.1, yBaix]));
      ruta.push(...interpolarLinia([xEsq + 0.24, yMitj + 0.14], [xDre - 0.24, yMitj + 0.14]));
    } else if (up === "B") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xEsq, yBaix]));
      ruta.push(...interpolarLinia([xEsq, yDalt], [cx + 0.12, yDalt]));
      for (let i = 0; i <= 19; i++) {
        const a = Math.PI / 2 - (Math.PI * i) / 19.0;
        ruta.push([cx + 0.12 + 0.28 * Math.cos(a), cy - 0.39 + 0.39 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([cx + 0.12, yMitj], [xEsq, yMitj]));
      for (let i = 0; i <= 19; i++) {
        const a = Math.PI / 2 - (Math.PI * i) / 19.0;
        ruta.push([cx + 0.12 + 0.28 * Math.cos(a), cy + 0.39 + 0.39 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([cx + 0.12, yBaix], [xEsq, yBaix]));
    } else if (up === "C") {
      for (let i = 0; i <= 29; i++) {
        const a = Math.PI / 4 + (1.5 * Math.PI * i) / 29.0;
        ruta.push([cx + 0.15 + 0.42 * Math.cos(a), cy + 0.72 * Math.sin(a)]);
      }
    } else if (up === "D") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xEsq, yBaix]));
      ruta.push(...interpolarLinia([xEsq, yDalt], [cx, yDalt]));
      for (let i = 0; i <= 24; i++) {
        const a = Math.PI / 2 - (Math.PI * i) / 24.0;
        ruta.push([cx + 0.32 * Math.cos(a), cy + 0.78 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([cx, yBaix], [xEsq, yBaix]));
    } else if (up === "E") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xEsq, yBaix]));
      ruta.push(...interpolarLinia([xEsq, yDalt], [xDre, yDalt]));
      ruta.push(...interpolarLinia([xEsq, yMitj], [cx + 0.14, yMitj]));
      ruta.push(...interpolarLinia([xEsq, yBaix], [xDre, yBaix]));
    } else if (up === "F") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xEsq, yBaix]));
      ruta.push(...interpolarLinia([xEsq, yDalt], [xDre, yDalt]));
      ruta.push(...interpolarLinia([xEsq, yMitj], [cx + 0.14, yMitj]));
    } else if (up === "G") {
      for (let i = 0; i <= 24; i++) {
        const a = Math.PI / 4 + (1.6 * Math.PI * i) / 24.0;
        ruta.push([cx + 0.15 + 0.42 * Math.cos(a), cy + 0.72 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([xDre - 0.06, cy], [xDre, cy]));
      ruta.push(...interpolarLinia([xDre, cy], [xDre, yBaix - 0.12]));
    } else if (up === "H") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xEsq, yBaix]));
      ruta.push(...interpolarLinia([xDre, yDalt], [xDre, yBaix]));
      ruta.push(...interpolarLinia([xEsq, yMitj], [xDre, yMitj]));
    } else if (up === "I") {
      ruta.push(...interpolarLinia([cx, yDalt], [cx, yBaix]));
      ruta.push(...interpolarLinia([xEsq + 0.12, yDalt], [xDre - 0.12, yDalt]));
      ruta.push(...interpolarLinia([xEsq + 0.12, yBaix], [xDre - 0.12, yBaix]));
    } else if (up === "J") {
      ruta.push(...interpolarLinia([xEsq + 0.12, yDalt], [xDre, yDalt]));
      ruta.push(...interpolarLinia([cx + 0.12, yDalt], [cx + 0.12, yBaix - 0.22]));
      for (let i = 0; i <= 14; i++) {
        const a = (Math.PI * i) / 14.0;
        ruta.push([cx + 0.12 - 0.22 * Math.sin(a), yBaix - 0.22 + 0.22 * (1 - Math.cos(a))]);
      }
    } else if (up === "K") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xEsq, yBaix]));
      ruta.push(...interpolarLinia([xDre, yDalt], [xEsq, yMitj]));
      ruta.push(...interpolarLinia([xEsq, yMitj], [xDre, yBaix]));
    } else if (up === "L") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xEsq, yBaix]));
      ruta.push(...interpolarLinia([xEsq, yBaix], [xDre, yBaix]));
    } else if (up === "M") {
      ruta.push(...interpolarLinia([xEsq, yBaix], [xEsq, yDalt]));
      ruta.push(...interpolarLinia([xEsq, yDalt], [cx, yMitj]));
      ruta.push(...interpolarLinia([cx, yMitj], [xDre, yDalt]));
      ruta.push(...interpolarLinia([xDre, yDalt], [xDre, yBaix]));
    } else if (up === "N") {
      ruta.push(...interpolarLinia([xEsq, yBaix], [xEsq, yDalt]));
      ruta.push(...interpolarLinia([xEsq, yDalt], [xDre, yBaix]));
      ruta.push(...interpolarLinia([xDre, yBaix], [xDre, yDalt]));
    } else if (up === "O") {
      for (let i = 0; i <= 34; i++) {
        const a = (2 * Math.PI * i) / 34.0;
        ruta.push([cx + 0.45 * Math.cos(a), cy + 0.76 * Math.sin(a)]);
      }
    } else if (up === "P") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xEsq, yBaix]));
      ruta.push(...interpolarLinia([xEsq, yDalt], [xDre, yDalt]));
      ruta.push(...interpolarLinia([xDre, yDalt], [xDre, yMitj]));
      ruta.push(...interpolarLinia([xDre, yMitj], [xEsq, yMitj]));
    } else if (up === "Q") {
      for (let i = 0; i <= 34; i++) {
        const a = (2 * Math.PI * i) / 34.0;
        ruta.push([cx + 0.45 * Math.cos(a), cy + 0.76 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([cx, cy + 0.22], [xDre, yBaix]));
    } else if (up === "R") {
      ruta.push(...interpolarLinia([xEsq, yBaix], [xEsq, yDalt]));
      ruta.push(...interpolarLinia([xEsq, yDalt], [xDre, yDalt]));
      ruta.push(...interpolarLinia([xDre, yDalt], [xDre, yMitj]));
      ruta.push(...interpolarLinia([xDre, yMitj], [xEsq, yMitj]));
      ruta.push(...interpolarLinia([xEsq, yMitj], [xDre, yBaix]));
    } else if (up === "S") {
      for (let i = 0; i <= 24; i++) {
        const a = (Math.PI * i) / 24.0;
        ruta.push([cx + 0.34 * Math.cos(a + Math.PI / 2), yDalt + 0.38 + 0.38 * Math.sin(a + Math.PI / 2)]);
      }
      for (let i = 0; i <= 24; i++) {
        const a = (Math.PI * i) / 24.0;
        ruta.push([cx - 0.34 * Math.cos(a + Math.PI / 2), yBaix - 0.38 + 0.38 * Math.sin(a + Math.PI / 2)]);
      }
    } else if (up === "T") {
      ruta.push(...interpolarLinia([cx, yDalt], [cx, yBaix]));
      ruta.push(...interpolarLinia([xEsq, yDalt], [xDre, yDalt]));
    } else if (up === "U") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xEsq, yBaix - 0.22]));
      for (let i = 0; i <= 14; i++) {
        const a = (Math.PI * i) / 14.0;
        ruta.push([cx - 0.34 * Math.cos(a), yBaix - 0.22 + 0.22 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([xDre, yBaix - 0.22], [xDre, yDalt]));
    } else if (up === "V") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [cx, yBaix]));
      ruta.push(...interpolarLinia([cx, yBaix], [xDre, yDalt]));
    } else if (up === "W") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xEsq + 0.26, yBaix]));
      ruta.push(...interpolarLinia([xEsq + 0.26, yBaix], [cx, yMitj]));
      ruta.push(...interpolarLinia([cx, yMitj], [xDre - 0.26, yBaix]));
      ruta.push(...interpolarLinia([xDre - 0.26, yBaix], [xDre, yDalt]));
    } else if (up === "X") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xDre, yBaix]));
      ruta.push(...interpolarLinia([xDre, yDalt], [xEsq, yBaix]));
    } else if (up === "Y") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [cx, yMitj]));
      ruta.push(...interpolarLinia([xDre, yDalt], [cx, yMitj]));
      ruta.push(...interpolarLinia([cx, yMitj], [cx, yBaix]));
    } else if (up === "Z") {
      ruta.push(...interpolarLinia([xEsq, yDalt], [xDre, yDalt]));
      ruta.push(...interpolarLinia([xDre, yDalt], [xEsq, yBaix]));
      ruta.push(...interpolarLinia([xEsq, yBaix], [xDre, yBaix]));
    }
  } else {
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
    } else if (low === "b") {
      ruta.push(...interpolarLinia([cx - 0.28, yDaltMin - 0.35], [cx - 0.28, yBaixMin]));
      for (let i = 0; i <= 24; i++) {
        const a = (2 * Math.PI * i) / 24.0;
        ruta.push([cx + 0.08 + 0.24 * Math.cos(a), yMitjMin + 0.28 * Math.sin(a)]);
      }
    } else if (low === "c") {
      for (let i = 0; i <= 24; i++) {
        const a = Math.PI / 4 + (1.5 * Math.PI * i) / 24.0;
        ruta.push([cx + 0.24 * Math.cos(a), yMitjMin + 0.28 * Math.sin(a)]);
      }
    } else if (low === "d") {
      for (let i = 0; i <= 24; i++) {
        const a = (2 * Math.PI * i) / 24.0;
        ruta.push([cx - 0.08 + 0.24 * Math.cos(a), yMitjMin + 0.28 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([cx + 0.16, yDaltMin - 0.35], [cx + 0.16, yBaixMin]));
    } else if (low === "e") {
      ruta.push(...interpolarLinia([cx - 0.28, yMitjMin], [cx + 0.28, yMitjMin]));
      for (let i = 0; i <= 21; i++) {
        const a = (Math.PI * i) / 21.0;
        ruta.push([cx + 0.24 * Math.cos(a), yMitjMin - 0.28 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([cx + 0.24, yMitjMin], [cx - 0.28, yBaixMin]));
    } else if (low === "f") {
      for (let i = 0; i <= 14; i++) {
        const a = Math.PI / 2 + (Math.PI * i) / 14.0;
        ruta.push([cx + 0.16 + 0.16 * Math.cos(a), yDaltMin - 0.16 + 0.16 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([cx + 0.16, yDaltMin], [cx + 0.16, yBaixMin]));
      ruta.push(...interpolarLinia([cx - 0.08, yMitjMin], [cx + 0.24, yMitjMin]));
    } else if (low === "g") {
      for (let i = 0; i <= 24; i++) {
        const a = (2 * Math.PI * i) / 24.0;
        ruta.push([cx - 0.08 + 0.24 * Math.cos(a), yMitjMin + 0.28 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([cx + 0.16, yMitjMin], [cx + 0.16, yBaixMin + 0.32]));
      for (let i = 0; i <= 11; i++) {
        const a = (Math.PI * i) / 11.0;
        ruta.push([cx + 0.16 - 0.16 * Math.sin(a), yBaixMin + 0.32 - 0.16 * (1 - Math.cos(a))]);
      }
    } else if (low === "h") {
      ruta.push(...interpolarLinia([cx - 0.28, yDaltMin - 0.35], [cx - 0.28, yBaixMin]));
      ruta.push(...interpolarLinia([cx - 0.28, yMitjMin], [cx + 0.04, yMitjMin]));
      ruta.push(...interpolarLinia([cx + 0.04, yMitjMin], [cx + 0.04, yBaixMin]));
    } else if (low === "i") {
      ruta.push(...interpolarLinia([cx, yMitjMin], [cx, yBaixMin]));
      ruta.push([cx, yDaltMin - 0.08]);
    } else if (low === "j") {
      ruta.push(...interpolarLinia([cx, yMitjMin], [cx, yBaixMin + 0.24]));
      for (let i = 0; i <= 11; i++) {
        const a = (Math.PI * i) / 11.0;
        ruta.push([cx - 0.16 * Math.sin(a), yBaixMin + 0.24 - 0.16 * (1 - Math.cos(a))]);
      }
      ruta.push([cx, yDaltMin - 0.08]);
    } else if (low === "k") {
      ruta.push(...interpolarLinia([cx - 0.28, yDaltMin - 0.35], [cx - 0.28, yBaixMin]));
      ruta.push(...interpolarLinia([cx + 0.16, yMitjMin - 0.08], [cx - 0.28, yMitjMin + 0.08]));
      ruta.push(...interpolarLinia([cx - 0.28, yMitjMin + 0.08], [cx + 0.2, yBaixMin]));
    } else if (low === "l") {
      ruta.push(...interpolarLinia([cx, yDaltMin - 0.35], [cx, yBaixMin]));
    } else if (low === "m") {
      ruta.push(...interpolarLinia([cx - 0.32, yBaixMin], [cx - 0.32, yMitjMin]));
      ruta.push(...interpolarLinia([cx - 0.32, yMitjMin], [cx - 0.08, yBaixMin]));
      ruta.push(...interpolarLinia([cx - 0.08, yBaixMin], [cx - 0.08, yMitjMin]));
      ruta.push(...interpolarLinia([cx - 0.08, yMitjMin], [cx + 0.2, yBaixMin]));
    } else if (low === "n") {
      ruta.push(...interpolarLinia([cx - 0.24, yBaixMin], [cx - 0.24, yMitjMin]));
      ruta.push(...interpolarLinia([cx - 0.24, yMitjMin], [cx + 0.16, yBaixMin]));
    } else if (low === "o") {
      for (let i = 0; i <= 24; i++) {
        const a = (2 * Math.PI * i) / 24.0;
        ruta.push([cx + 0.24 * Math.cos(a), yMitjMin + 0.28 * Math.sin(a)]);
      }
    } else if (low === "p") {
      ruta.push(...interpolarLinia([cx - 0.28, yMitjMin], [cx - 0.28, yBaixMin + 0.32]));
      for (let i = 0; i <= 24; i++) {
        const a = (2 * Math.PI * i) / 24.0;
        ruta.push([cx + 0.08 + 0.24 * Math.cos(a), yMitjMin + 0.28 * Math.sin(a)]);
      }
    } else if (low === "q") {
      for (let i = 0; i <= 24; i++) {
        const a = (2 * Math.PI * i) / 24.0;
        ruta.push([cx - 0.08 + 0.24 * Math.cos(a), yMitjMin + 0.28 * Math.sin(a)]);
      }
      ruta.push(...interpolarLinia([cx + 0.16, yMitjMin], [cx + 0.16, yBaixMin + 0.32]));
    } else if (low === "r") {
      ruta.push(...interpolarLinia([cx - 0.2, yBaixMin], [cx - 0.2, yMitjMin]));
      for (let i = 0; i <= 11; i++) {
        const a = (Math.PI * i) / 11.0;
        ruta.push([cx - 0.2 + 0.16 * Math.sin(a), yMitjMin - 0.16 * (1 - Math.cos(a))]);
      }
    } else if (low === "s") {
      for (let i = 0; i <= 17; i++) {
        const a = (Math.PI * i) / 17.0;
        ruta.push([cx + 0.2 * Math.cos(a + Math.PI / 2), yMitjMin - 0.12 + 0.18 * Math.sin(a + Math.PI / 2)]);
      }
      for (let i = 0; i <= 17; i++) {
        const a = (Math.PI * i) / 17.0;
        ruta.push([cx - 0.2 * Math.cos(a + Math.PI / 2), yBaixMin - 0.12 + 0.18 * Math.sin(a + Math.PI / 2)]);
      }
    } else if (low === "t") {
      ruta.push(...interpolarLinia([cx, yDaltMin - 0.16], [cx, yBaixMin]));
      ruta.push(...interpolarLinia([cx - 0.16, yMitjMin], [cx + 0.16, yMitjMin]));
    } else if (low === "u") {
      ruta.push(...interpolarLinia([cx - 0.28, yMitjMin], [cx - 0.28, yBaixMin - 0.12]));
      for (let i = 0; i <= 14; i++) {
        const a = (Math.PI * i) / 14.0;
        ruta.push([cx + 0.28 * Math.cos(a - Math.PI), yBaixMin - 0.12 + 0.12 * Math.sin(a - Math.PI)]);
      }
      ruta.push(...interpolarLinia([cx + 0.28, yMitjMin], [cx + 0.28, yBaixMin]));
    } else if (low === "v") {
      ruta.push(...interpolarLinia([cx - 0.28, yMitjMin], [cx, yBaixMin]));
      ruta.push(...interpolarLinia([cx, yBaixMin], [cx + 0.28, yMitjMin]));
    } else if (low === "w") {
      ruta.push(...interpolarLinia([cx - 0.32, yMitjMin], [cx - 0.12, yBaixMin]));
      ruta.push(...interpolarLinia([cx - 0.12, yBaixMin], [cx, yMitjMin + 0.12]));
      ruta.push(...interpolarLinia([cx, yMitjMin + 0.12], [cx + 0.12, yBaixMin]));
      ruta.push(...interpolarLinia([cx + 0.12, yBaixMin], [cx + 0.32, yMitjMin]));
    } else if (low === "x") {
      ruta.push(...interpolarLinia([cx - 0.24, yMitjMin], [cx + 0.24, yBaixMin]));
      ruta.push(...interpolarLinia([cx + 0.24, yMitjMin], [cx - 0.24, yBaixMin]));
    } else if (low === "y") {
      ruta.push(...interpolarLinia([cx - 0.24, yMitjMin], [cx, yBaixMin + 0.24]));
      ruta.push(...interpolarLinia([cx + 0.24, yMitjMin], [cx - 0.24, yBaixMin + 0.32]));
    } else if (low === "z") {
      ruta.push(...interpolarLinia([cx - 0.24, yMitjMin], [cx + 0.24, yMitjMin]));
      ruta.push(...interpolarLinia([cx + 0.24, yMitjMin], [cx - 0.24, yBaixMin]));
      ruta.push(...interpolarLinia([cx - 0.24, yBaixMin], [cx + 0.24, yBaixMin]));
    }
  }

  if (!ruta.length) {
    ruta.push(...interpolarLinia([-0.3, -0.5], [0, 0], 20));
    ruta.push(...interpolarLinia([0, 0], [0.3, 0.5], 20));
  }

  return ruta;
}

function escalarRuta(rutaNorm, cx, cy, escalaX, escalaY) {
  return rutaNorm.map(([nx, ny]) => [
    cx + nx * escalaX,
    cy + ny * escalaY
  ]);
}

function calcularLongitudPunts(punts) {
  if (!punts || punts.length < 2) return 0;
  let total = 0;
  for (let i = 1; i < punts.length; i++) {
    total += Math.hypot(punts[i][0] - punts[i - 1][0], punts[i][1] - punts[i - 1][1]);
  }
  return total;
}

function calcularTracosNecessaris(element, tipusTreball, caixaId) {
  const elemUp = String(element || "").toUpperCase();
  if (tipusTreball === "lletres" && caixaId === "majuscules") {
    if (["E", "F", "H", "K", "R", "Z"].includes(elemUp)) return 4;
    if (["A", "B", "M", "N", "W", "Y"].includes(elemUp)) return 4;
    if (["C", "G", "I", "J", "L", "O", "S", "U", "V", "D", "P", "Q"].includes(elemUp)) return 1;
    return 3;
  }
  if (tipusTreball === "lletres" && caixaId === "minuscules") {
    return ["C", "O", "S", "E"].includes(elemUp) ? 1 : 2;
  }
  // NOMBRES
  return ["0", "3", "8"].includes(elemUp) ? 1 : 2;
}

export function netejarEinesLectoescripturaCapcalera() {
  document.body.classList.remove("mode-lectoescriptura");
  const contenidor = document.getElementById("eines-lectoescriptura-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");
  if (contenidor) {
    contenidor.innerHTML = "";
    contenidor.classList.add("ocult");
  }
  if (accionsCapcalera && !accionsCapcalera.classList.contains("amb-eines-dibuix")) {
    accionsCapcalera.classList.remove("amb-eines-lectoescriptura");
  }
}

export function muntarLectoescriptura(context, contenidor) {
  const { lectoTipus, lectoCaixa, lectoElement } = context || {};
  const contenidorEines = document.getElementById("eines-lectoescriptura-capcalera");
  const accionsCapcalera = document.querySelector(".accions-capcalera");

  document.body.classList.add("mode-lectoescriptura");

  // Si encara no s'ha triat un element concret (lletra o nombre), mostrem la fitxa guia
  if (!lectoTipus || (lectoTipus.id === "lletres" && !lectoCaixa) || !lectoElement) {
    netejarEinesLectoescripturaCapcalera();
    document.body.classList.add("mode-lectoescriptura");

    let titolEtiqueta = "Lectoescriptura · Infantil (I3-I5)";
    let simbol = lectoTipus && lectoTipus.id === "nombres" ? "0–9" : "A–Z / a–z";
    let missatge =
      "Selecciona a la barra superior <strong>3.Què vols treballar?</strong> (<strong>Nombres</strong> o <strong>Lletres</strong>).";

    if (lectoTipus && lectoTipus.id === "nombres") {
      titolEtiqueta = "Lectoescriptura · Nombres (Fase 1 i Fase 2)";
      simbol = "0–9";
      missatge = "Tria un nombre del <strong>0 al 9</strong> al desplegable superior per començar.";
    } else if (lectoTipus && lectoTipus.id === "lletres") {
      titolEtiqueta = `Lectoescriptura · Lletres · ${lectoCaixa ? lectoCaixa.nom : "Caixa"}`;
      if (!lectoCaixa) {
        simbol = "Aa";
        missatge = "Tria primer si vols treballar <strong>Majúscules</strong> o <strong>Minúscules</strong>.";
      } else {
        simbol = lectoCaixa.id === "majuscules" ? "A–Z" : "a–z";
        missatge = `Tria una lletra (${simbol}) al desplegable superior per veure la <strong>Fase 1</strong> i practicar la <strong>Fase 2</strong>.`;
      }
    }

    contenidor.innerHTML = `
      <section class="fitxa-lectoescriptura" aria-live="polite">
        <span class="etiqueta-lectoescriptura">${titolEtiqueta}</span>
        <div class="caracter-lectoescriptura">${simbol}</div>
        <p class="descripcio-lectoescriptura">${missatge}</p>
      </section>
    `;
    return;
  }

  // Element seleccionat: muntar pissarra interactiva amb Fase 1 (Animació) -> Fase 2 (Resseguir) -> Celebració
  const tipusTreball = lectoTipus.id; // "nombres" o "lletres"
  const caixaId = lectoCaixa ? lectoCaixa.id : ""; // "majuscules" o "minuscules"
  const element = lectoElement.simbol;
  const rutaNorm = generarRutaNormalitzada(element, tipusTreball, caixaId);

  if (contenidorEines) {
    contenidorEines.classList.remove("ocult");
    contenidorEines.innerHTML = `
      <div class="grup-eines-lecto">
        <button type="button" id="btn-lecto-fase1" class="btn-lecto-eina btn-lecto-fase1">Fase 1: Animació</button>
        <button type="button" id="btn-lecto-fase2" class="btn-lecto-eina btn-lecto-fase2">Fase 2: Resseguir</button>
        <button type="button" id="btn-lecto-esborrar" class="btn-lecto-eina btn-lecto-esborrar">Esborrar traç</button>
      </div>
    `;
  }
  if (accionsCapcalera) {
    accionsCapcalera.classList.add("amb-eines-lectoescriptura");
  }

  contenidor.innerHTML = `<canvas id="canvas-lectoescriptura" class="canvas-lectoescriptura"></canvas>`;

  const canvas = contenidor.querySelector("#canvas-lectoescriptura");
  const ctx = canvas.getContext("2d");

  const arrelEines = contenidorEines || contenidor;
  const btnFase1 = arrelEines.querySelector("#btn-lecto-fase1");
  const btnFase2 = arrelEines.querySelector("#btn-lecto-fase2");
  const btnEsborrar = arrelEines.querySelector("#btn-lecto-esborrar");

  let ampleCss = 0;
  let alcadaCss = 0;
  let dpr = 1;

  // Estats: "FASE_ANIMACIO" | "FASE_RESSEGUIR" | "CELEBRACIO"
  let estat = "FASE_ANIMACIO";
  let progresAnimacio = 0;
  const limitProgres = 240;

  let tracosNen = [];
  let tracActual = [];
  let pressionat = false;
  let confeti = [];

  const obtenirGeometria = () => {
    const cx = ampleCss / 2;
    const cy = alcadaCss / 2 + 12;
    const escalaY = Math.max(95, Math.min(alcadaCss * 0.34, 240));
    const escalaX = Math.max(85, Math.min(ampleCss * 0.24, escalaY * 0.85));
    const midaFont = Math.round(Math.max(150, Math.min(alcadaCss * 0.56, ampleCss * 0.42, 360)));
    return { cx, cy, escalaX, escalaY, midaFont };
  };

  const crearConfeti = () => {
    const colors = ["#e74c3c", "#2ecc71", "#3498db", "#f1c40f", "#9b59b6"];
    confeti = Array.from({ length: 120 }, () => ({
      x: Math.random() * Math.max(1, ampleCss),
      y: -Math.random() * Math.max(1, alcadaCss),
      vx: -2 + Math.random() * 4,
      vy: 3 + Math.random() * 4,
      radi: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
  };

  const iniciarFase1 = () => {
    estat = "FASE_ANIMACIO";
    progresAnimacio = 0;
    tracosNen = [];
    tracActual = [];
    pressionat = false;
    confeti = [];
    actualitzarEstatBotons();
  };

  const iniciarFase2 = () => {
    estat = "FASE_RESSEGUIR";
    tracosNen = [];
    tracActual = [];
    pressionat = false;
    confeti = [];
    actualitzarEstatBotons();
  };

  const actualitzarEstatBotons = () => {
    if (!btnFase1) return;
    btnFase1.classList.toggle("actiu", estat === "FASE_ANIMACIO");
    btnFase2.classList.toggle("actiu", estat === "FASE_RESSEGUIR");
    btnEsborrar.disabled = estat === "FASE_ANIMACIO";
  };

  const ajustarMidaCanvas = () => {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    if (w === ampleCss && h === alcadaCss) return;
    ampleCss = w;
    alcadaCss = h;
    dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  ajustarMidaCanvas();
  iniciarFase1();

  let resizeObserver = null;
  if (typeof ResizeObserver !== "undefined") {
    resizeObserver = new ResizeObserver(ajustarMidaCanvas);
    resizeObserver.observe(canvas);
  } else {
    window.addEventListener("resize", ajustarMidaCanvas);
  }

  const obtenirPunt = (e) => {
    const rect = canvas.getBoundingClientRect();
    let clientX = e.clientX;
    let clientY = e.clientY;
    if ((typeof clientX !== "number" || typeof clientY !== "number") && e.touches && e.touches[0]) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    }
    return [
      Math.round((clientX || 0) - rect.left),
      Math.round((clientY || 0) - rect.top)
    ];
  };

  const iniciarTrac = (e) => {
    if (estat !== "FASE_RESSEGUIR") return;
    if (e.cancelable) e.preventDefault();
    pressionat = true;
    tracActual = [obtenirPunt(e)];
  };

  const moureTrac = (e) => {
    if (!pressionat || estat !== "FASE_RESSEGUIR") return;
    if (e.cancelable) e.preventDefault();
    const pos = obtenirPunt(e);
    const ultim = tracActual[tracActual.length - 1];
    if (!ultim || ultim[0] !== pos[0] || ultim[1] !== pos[1]) {
      tracActual.push(pos);
    }
  };

  const finalitzarTrac = () => {
    if (!pressionat || estat !== "FASE_RESSEGUIR") return;
    pressionat = false;
    if (tracActual.length > 1) {
      tracosNen.push([...tracActual]);
    }
    tracActual = [];

    const { escalaX, escalaY } = obtenirGeometria();
    const rutaEscalades = escalarRuta(rutaNorm, 0, 0, escalaX, escalaY);
    const longitudEsperada = Math.max(120, calcularLongitudPunts(rutaEscalades));
    const longitudTotal = tracosNen.reduce((acc, tr) => acc + calcularLongitudPunts(tr), 0);
    const tracosNecessaris = calcularTracosNecessaris(element, tipusTreball, caixaId);

    if (tracosNen.length >= tracosNecessaris && longitudTotal > longitudEsperada * 0.4) {
      estat = "CELEBRACIO";
      crearConfeti();
      actualitzarEstatBotons();
    }
  };

  if (window.PointerEvent) {
    canvas.addEventListener("pointerdown", iniciarTrac, { passive: false });
    canvas.addEventListener("pointermove", moureTrac, { passive: false });
    canvas.addEventListener("pointerup", finalitzarTrac);
    canvas.addEventListener("pointercancel", finalitzarTrac);
    canvas.addEventListener("pointerleave", finalitzarTrac);
  } else {
    canvas.addEventListener("mousedown", iniciarTrac);
    canvas.addEventListener("mousemove", moureTrac);
    window.addEventListener("mouseup", finalitzarTrac);
    canvas.addEventListener("touchstart", iniciarTrac, { passive: false });
    canvas.addEventListener("touchmove", moureTrac, { passive: false });
    canvas.addEventListener("touchend", finalitzarTrac);
  }

  if (btnFase1) btnFase1.addEventListener("click", iniciarFase1);
  if (btnFase2) btnFase2.addEventListener("click", iniciarFase2);
  if (btnEsborrar) btnEsborrar.addEventListener("click", iniciarFase2);

  const dibuixarElementGuia = (cx, cy, midaFont) => {
    ctx.save();
    ctx.font = `700 ${midaFont}px Arial, sans-serif`;
    ctx.fillStyle = GRIS_GUIA;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(element, cx, cy);
    ctx.restore();
  };

  const dibuixarTracVermell = (punts) => {
    if (!punts || punts.length === 0) return;
    ctx.save();
    ctx.strokeStyle = VERMELL_TRAC;
    ctx.fillStyle = VERMELL_TRAC;
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (punts.length === 1) {
      ctx.beginPath();
      ctx.arc(punts[0][0], punts[0][1], 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    ctx.beginPath();
    ctx.moveTo(punts[0][0], punts[0][1]);
    for (let i = 1; i < punts.length; i++) {
      ctx.lineTo(punts[i][0], punts[i][1]);
    }
    ctx.stroke();

    for (const p of punts) {
      ctx.beginPath();
      ctx.arc(p[0], p[1], 7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const dibuixarCaraSomrient = (cx, cy, radi = 36) => {
    ctx.save();
    ctx.fillStyle = "#f1c40f";
    ctx.strokeStyle = TEXT_FOSC;
    ctx.lineWidth = 3.5;

    ctx.beginPath();
    ctx.arc(cx, cy, radi, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ulls
    ctx.fillStyle = TEXT_FOSC;
    ctx.beginPath();
    ctx.arc(cx - radi * 0.34, cy - radi * 0.2, Math.max(3, radi * 0.12), 0, Math.PI * 2);
    ctx.arc(cx + radi * 0.34, cy - radi * 0.2, Math.max(3, radi * 0.12), 0, Math.PI * 2);
    ctx.fill();

    // Somriure alegre (arc inferior en Canvas 2D: 0.15*PI -> 0.85*PI)
    ctx.beginPath();
    ctx.arc(cx, cy + radi * 0.05, radi * 0.52, Math.PI * 0.15, Math.PI * 0.85, false);
    ctx.stroke();
    ctx.restore();
  };

  const dibuixarCapcaleraFase = (textCapcalera, textPeu) => {
    ctx.save();
    ctx.fillStyle = TEXT_FOSC;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.font = `700 ${Math.max(15, Math.min(22, ampleCss * 0.022))}px Arial, sans-serif`;
    ctx.fillText(textCapcalera, ampleCss / 2, 14);

    if (textPeu) {
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.font = `600 ${Math.max(13, Math.min(18, ampleCss * 0.017))}px Arial, sans-serif`;
      ctx.fillText(textPeu, 22, alcadaCss - 14);
    }
    ctx.restore();
  };

  const dibuixarCelebracioOverlay = () => {
    const cxCara = ampleCss / 2;
    const cyCara = 68;
    dibuixarCaraSomrient(cxCara, cyCara, Math.min(36, Math.max(26, alcadaCss * 0.065)));
  };

  const actualitzarIrenderitzar = () => {
    if (!document.body.contains(canvas)) {
      if (resizeObserver) resizeObserver.disconnect();
      return;
    }

    ctx.fillStyle = FONS_PISSARRA;
    ctx.fillRect(0, 0, ampleCss, alcadaCss);

    const { cx, cy, escalaX, escalaY, midaFont } = obtenirGeometria();
    const tipusEtiqueta = tipusTreball === "nombres" ? "el nombre" : "la lletra";

    if (estat === "FASE_ANIMACIO") {
      progresAnimacio += 1;
      dibuixarCapcaleraFase(
        `Escrivim ${tipusEtiqueta} '${element}'`,
        "Fase 1: Mira atentament com s'escriu"
      );
      dibuixarElementGuia(cx, cy, midaFont);

      const rutaEscalades = escalarRuta(rutaNorm, cx, cy, escalaX, escalaY);
      const totalPunts = rutaEscalades.length;
      const idxActual = Math.min(
        totalPunts - 1,
        Math.floor((progresAnimacio / limitProgres) * totalPunts)
      );

      if (idxActual > 0) {
        dibuixarTracVermell(rutaEscalades.slice(0, idxActual + 1));
      }

      const punter = rutaEscalades[idxActual];
      if (punter) {
        ctx.save();
        ctx.fillStyle = "rgba(231, 76, 60, 0.35)";
        ctx.beginPath();
        ctx.arc(punter[0], punter[1], 24, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
        ctx.beginPath();
        ctx.arc(punter[0], punter[1], 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (progresAnimacio > limitProgres) {
        estat = "FASE_RESSEGUIR";
        actualitzarEstatBotons();
      }
    } else if (estat === "FASE_RESSEGUIR") {
      dibuixarCapcaleraFase(
        `Vine a la pissarra i ressegueix el '${element}'!`,
        "Fase 2: Ressegueix amb el dit o el ratolí!"
      );
      dibuixarElementGuia(cx, cy, midaFont);

      for (const tr of tracosNen) {
        dibuixarTracVermell(tr);
      }
      if (pressionat && tracActual.length > 1) {
        dibuixarTracVermell(tracActual);
      }
    } else if (estat === "CELEBRACIO") {
      dibuixarElementGuia(cx, cy, midaFont);
      for (const tr of tracosNen) {
        dibuixarTracVermell(tr);
      }

      for (const c of confeti) {
        c.x += c.vx;
        c.y += c.vy;
        if (c.y > alcadaCss + 15) {
          c.y = -15;
          c.x = Math.random() * Math.max(1, ampleCss);
        }
        ctx.save();
        ctx.fillStyle = c.color;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.radi, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      dibuixarCelebracioOverlay();
    }

    requestAnimationFrame(actualitzarIrenderitzar);
  };

  requestAnimationFrame(actualitzarIrenderitzar);
}
