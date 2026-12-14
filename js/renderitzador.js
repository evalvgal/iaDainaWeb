import { CATALEG_EDUCATIU } from "./catalegEducatiu.js";
import { muntarSimulador } from "./simuladors.js";

export class RenderitzadorVistes {
  constructor(contenidorPrincipal, { onAccedirEtapa }) {
    this.contenidor = contenidorPrincipal;
    this.onAccedirEtapa = onAccedirEtapa;
  }

  renderitzar({ etapa, materia, exercici, operacio, denominador }) {
    if (!etapa) {
      this.renderitzarBenvinguda();
      return;
    }

    if (exercici) {
      this.renderitzarExercici(etapa, materia, exercici, operacio, denominador);
      return;
    }

    this.renderitzarResumSeleccio(etapa, materia);
  }

  renderitzarBenvinguda() {
    const etapes = Object.values(CATALEG_EDUCATIU);
    this.contenidor.innerHTML = `
      <section class="targeta-panel">
        <h2>Navegació ràpida per desplegables superiors</h2>
        <p style="color: var(--color-text-suau); line-height: 1.6;">
          Utilitza els menús desplegables de la part superior per anar directament a qualsevol activitat sense saltar de pantalla en pantalla.
          Si selecciones <strong>Infantil (I3-I5)</strong>, el desplegable de matèria s'amaga automàticament; a <strong>Operacions amb nombres</strong> o <strong>Operacions amb fraccions</strong> apareix <strong>4. Operacions</strong>; i a les sumes o restes de fraccions s'activa <strong>5. Denominador</strong> (<strong>Igual</strong> o <strong>Diferent</strong>).
        </p>

        <div class="graella-etapes">
          ${etapes.map((et) => `
            <button type="button" class="targeta-acces-rapid" data-etapa="${et.id}">
              <span class="etiqueta-etapa etiqueta-${et.id}">${et.nom}</span>
              <strong style="font-size:1.05rem;">${et.teMateries ? "Etapa → Matèria → Exercici" : "Accés directe a exercicis"}</strong>
              <span style="font-size:0.9rem; color:var(--color-text-suau);">${et.descripcio}</span>
            </button>
          `).join("")}
        </div>
      </section>
    `;

    this.contenidor.querySelectorAll("[data-etapa]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof this.onAccedirEtapa === "function") {
          this.onAccedirEtapa(btn.dataset.etapa);
        }
      });
    });
  }

  renderitzarResumSeleccio(etapa, materia) {
    const instruccio = !etapa.teMateries
      ? "Selecciona directament l'exercici d'Educació Infantil al segon desplegable superior."
      : !materia
        ? `Has seleccionat <strong>${etapa.nom}</strong>. Ara tria la matèria al segon desplegable superior.`
        : `Has seleccionat <strong>${etapa.nom} · ${materia.nom}</strong>. Ara tria l'exercici al tercer desplegable superior.`;

    this.contenidor.innerHTML = `
      <section class="targeta-panel">
        <span class="etiqueta-etapa etiqueta-${etapa.id}">${etapa.nom}</span>
        <h2 style="margin-top:0.6rem;">${materia ? materia.nom : etapa.descripcio}</h2>
        <p style="font-size:1.05rem; color:var(--color-text-suau);">${instruccio}</p>
      </section>
    `;
  }

  renderitzarExercici(etapa, materia, exercici, operacio, denominador) {
    const subtitol = materia ? `${etapa.nom} · ${materia.nom}` : `${etapa.nom} (Accés directe)`;
    const aplicaDenominador =
      Boolean(exercici.teDenominadorEnSumaResta) &&
      Boolean(operacio && (operacio.id === "sumes" || operacio.id === "restes"));

    let titolExercici = exercici.nom;
    if (operacio) {
      titolExercici += ` — ${operacio.nom}`;
      if (aplicaDenominador && denominador) {
        titolExercici += ` (Denominador ${denominador.nom.toLowerCase()})`;
      }
    }

    let notaOperacio = "";
    if (exercici.teOperacions) {
      if (operacio) {
        const textDetall =
          exercici.id === "operacions-fraccions" ? operacio.detallFraccions : operacio.detallNombres;

        let blocDenominador = "";
        if (aplicaDenominador) {
          blocDenominador = denominador
            ? `<p style="margin:0.6rem 0 0; color:var(--color-text);"><strong>Denominador (${denominador.nom}):</strong> ${denominador.descripcio}</p>`
            : `<p style="margin:0.6rem 0 0; color:#92400e;"><strong>Pendent:</strong> Tria <strong>Igual</strong> o <strong>Diferent</strong> al 5è desplegable (<strong>5. Denominador</strong>).</p>`;
        }

        notaOperacio = `
          <div class="caixa-info" style="margin-top:1rem; background:#eff6ff; border-color:#bfdbfe;">
            <h3>Operació seleccionada: ${operacio.nom}</h3>
            <p style="margin:0; color:var(--color-text);">${textDetall}</p>
            ${blocDenominador}
          </div>
        `;
      } else {
        notaOperacio = `
          <div class="caixa-info" style="margin-top:1rem; background:#fffbeb; border-color:#fde68a;">
            <h3>Tria una operació al 4t desplegable</h3>
            <p style="margin:0; color:var(--color-text-suau);">Selecciona <strong>Sumes</strong>, <strong>Restes</strong>, <strong>Multiplicacions</strong> o <strong>Divisions</strong> a la barra superior.</p>
          </div>
        `;
      }
    }

    this.contenidor.innerHTML = `
      <article class="targeta-panel">
        <div class="capcalera-exercici">
          <div>
            <span class="etiqueta-etapa etiqueta-${etapa.id}">${subtitol}</span>
            <h2>${titolExercici}</h2>
          </div>
        </div>

        <p style="font-size:1.05rem; line-height:1.6;">${exercici.resum}</p>

        ${notaOperacio}

        <div class="llista-detalls">
          <div class="caixa-info">
            <h3>Modalitats i continguts</h3>
            <ul>
              ${exercici.modalitats.map((m) => `<li>${m}</li>`).join("")}
            </ul>
          </div>

          <div class="caixa-info">
            <h3>Dreceres de teclat a l'aula</h3>
            <ul>
              ${exercici.dreceres.map((d) => `<li>${d}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div id="contenidor-simulador"></div>
      </article>
    `;

    const contenidorSimulador = document.getElementById("contenidor-simulador");
    muntarSimulador(exercici.demoTipus, contenidorSimulador);
  }
}
