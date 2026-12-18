import { GestorNavegacio } from "./gestorNavegacio.js";
import { RenderitzadorVistes } from "./renderitzador.js";
import { TEXT_PEU } from "./versio.js";

function obtenirEtiquetaPerfil(esMobil, orientacio) {
  if (esMobil) {
    return orientacio === "horitzontal" ? "Mòbil (horitzontal)" : "Mòbil";
  }
  return orientacio === "horitzontal" ? "Portàtil / Escriptori (horitzontal)" : "Portàtil / Escriptori";
}

function actualitzarPerfilPantalla() {
  const amplada = window.innerWidth;
  const alcada = window.innerHeight;
  const esMobil = amplada < 768 || (amplada < 1024 && alcada > amplada);
  const orientacio = alcada >= amplada ? "vertical" : "horitzontal";

  document.body.dataset.perfilPantalla = esMobil ? "mobil" : "escriptori";
  document.body.dataset.orientacio = orientacio;

  const infoPantalla = document.getElementById("info-pantalla");
  if (infoPantalla) {
    const etiqueta = obtenirEtiquetaPerfil(esMobil, orientacio);
    const screenW = window.screen && window.screen.width ? window.screen.width : null;
    const screenH = window.screen && window.screen.height ? window.screen.height : null;
    const textPantalla =
      screenW && screenH && (screenW !== amplada || screenH !== alcada)
        ? ` · Pantalla ${screenW}×${screenH}px`
        : "";
    infoPantalla.textContent = `${etiqueta} (${amplada}×${alcada}px · ${orientacio})${textPantalla}`;
  }
}

function mostrarVersio() {
  const peuVersio = document.getElementById("versio-app");
  if (peuVersio) peuVersio.textContent = TEXT_PEU;
}

document.addEventListener("DOMContentLoaded", () => {
  mostrarVersio();
  actualitzarPerfilPantalla();
  window.addEventListener("resize", actualitzarPerfilPantalla, { passive: true });
  window.addEventListener("orientationchange", actualitzarPerfilPantalla, { passive: true });

  const zonaPrincipal = document.getElementById("zona-principal");
  const btnPantallaCompleta = document.getElementById("btn-pantalla-completa");
  const btnReiniciar = document.getElementById("btn-reiniciar");

  let navegador = null;

  const renderitzador = new RenderitzadorVistes(zonaPrincipal, {
    onAccedirEtapa: (etapaId) => {
      if (navegador) navegador.seleccionarEtapa(etapaId);
    }
  });

  navegador = new GestorNavegacio({
    onCanviSeleccio: (context) => {
      renderitzador.renderitzar(context);
    }
  });

  renderitzador.renderitzar(navegador.obtenirContextActual());

  if (btnPantallaCompleta) {
    const actualitzarEstatPantallaCompleta = () => {
      const activa = Boolean(document.fullscreenElement);
      btnPantallaCompleta.setAttribute("aria-pressed", String(activa));
      btnPantallaCompleta.textContent = activa ? "Sortir de pantalla completa" : "Pantalla completa";
      actualitzarPerfilPantalla();
    };

    btnPantallaCompleta.addEventListener("click", async () => {
      try {
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
        } else if (document.exitFullscreen) {
          await document.exitFullscreen();
        }
      } catch (_) {
        // Ignorem si el navegador bloqueja pantalla completa
      }
    });

    document.addEventListener("fullscreenchange", actualitzarEstatPantallaCompleta);
  }

  if (btnReiniciar) {
    btnReiniciar.addEventListener("click", () => {
      navegador.reiniciar();
    });
  }
});
