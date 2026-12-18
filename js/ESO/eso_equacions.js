import { escapeHtml, nombreAleatori, muntarEinesCapcalera, vincularTeclat, confetiHtml } from "../operacions_comu.js";

function triar(llista) {
  return llista[nombreAleatori(0, llista.length - 1)];
}

function rang(min, max, exclosos = []) {
  const res = [];
  for (let n = min; n <= max; n++) if (!exclosos.includes(n)) res.push(n);
  return res;
}

const signat = (n) => (n >= 0 ? `+${n}` : `${n}`);

function formatTermeX(coef, esPrimer = false) {
  if (coef === 0) return "";
  const signe = coef < 0 ? "-" : esPrimer ? "" : "+";
  const abs = Math.abs(coef);
  const num = abs === 1 ? "" : String(abs);
  if (esPrimer) return coef < 0 ? `-${num}x` : `${num}x`;
  return ` ${signe} ${num}x`;
}

function formatTermeIndep(val, esPrimer = false) {
  if (val === 0) return "";
  if (esPrimer) return String(val);
  return ` ${val > 0 ? "+" : "-"} ${Math.abs(val)}`;
}

function formatMembre(coefX, indep) {
  const parts = [];
  if (coefX !== 0) parts.push(formatTermeX(coefX, true));
  if (indep !== 0) parts.push(formatTermeIndep(indep, parts.length === 0));
  return parts.length ? parts.join("") : "0";
}

function formatEquacio2nGrau(a, b, c) {
  const parts = [];
  if (a === 1) parts.push("x²");
  else if (a === -1) parts.push("-x²");
  else parts.push(`${a}x²`);
  if (b !== 0) parts.push(formatTermeX(b, false));
  if (c !== 0) parts.push(formatTermeIndep(c, false));
  return `${parts.join("")} = 0`;
}

export function generarEquacio1rGrau(ultimEnunciat = null) {
  for (let intent = 0; intent < 200; intent++) {
    const dificultat = triar(["facil", "dificil"]);
    const solucioX = triar(rang(-9, 9, [0]));
    let a, b, c, d, etiquetaNivell;

    if (dificultat === "facil") {
      a = triar(rang(-7, 7, [0, 1]));
      b = triar(rang(-12, 12, [0]));
      c = 0;
      d = a * solucioX + b;
      etiquetaNivell = "Nivell Bàsic (incògnita a un costat)";
    } else {
      a = triar(rang(-7, 7, [0]));
      c = triar(rang(-6, 6).filter((n) => n !== 0 && n !== a && a - n !== 1));
      b = triar(rang(-12, 12, [0]));
      d = (a - c) * solucioX + b;
      etiquetaNivell = "Nivell Avançat (incògnites a tots dos costats)";
    }

    const membreEsq = formatMembre(a, b);
    const membreDrt = formatMembre(c, d);
    const enunciat = `${membreEsq} = ${membreDrt}`;
    if (enunciat === ultimEnunciat) continue;

    const passos = [];
    passos.push({
      titol: "1. Observem l'equació",
      expressio: enunciat,
      explicacio:
        `Tenim una equació de 1r grau (${etiquetaNivell.toLowerCase()}). ` +
        "L'objectiu és deixar la incògnita 'x' sola a l'esquerra del signe '=' " +
        "i agrupar tots els nombres sense 'x' a la dreta.",
      detall: `Primer membre (esquerra): ${membreEsq}   |   Segon membre (dreta): ${membreDrt}`
    });

    const opB = b > 0 ? `- ${b}` : `+ ${Math.abs(b)}`;
    if (dificultat === "facil") {
      passos.push({
        titol: "2. Passem els nombres a la dreta",
        expressio: `${formatTermeX(a, true)} = ${d} ${opB}`,
        explicacio:
          `El nombre ${signat(b)} que acompanya la 'x' passa a l'altre costat fent l'operació ` +
          `contrària (${opB}).`,
        detall: "Recorda: el que està sumant passa restant, i el que està restant passa sumant."
      });
    } else {
      const opC = c > 0 ? `- ${c}x` : `+ ${Math.abs(c)}x`;
      const termeDInicial = d !== 0 ? String(d) : "";
      let drtMou = `${termeDInicial} ${opB}`.trim();
      if (drtMou.startsWith("+ ")) drtMou = drtMou.slice(2);
      passos.push({
        titol: "2. Agrupem les 'x' a l'esquerra i els nombres a la dreta",
        expressio: `${formatTermeX(a, true)} ${opC} = ${drtMou}`,
        explicacio:
          `Passem ${formatTermeX(c, true)} a l'esquerra canviant-li el signe (${opC}), ` +
          `i passem ${signat(b)} a la dreta també canviant-li el signe (${opB}).`,
        detall: "Tots els termes amb 'x' queden junts a l'esquerra, i els nombres sols a la dreta."
      });
    }

    const coefFinal = a - c;
    const indepFinal = d - b;
    const exprReduida = `${formatTermeX(coefFinal, true)} = ${indepFinal}`;
    const opResta = `${d} ${b > 0 ? "-" : "+"} ${Math.abs(b)} = ${indepFinal}`;
    passos.push({
      titol: "3. Operem i reduïm cada costat",
      expressio: exprReduida,
      explicacio:
        "Calculem les operacions de cada costat: " +
        (dificultat === "facil"
          ? `a la dreta fem ${opResta}.`
          : `a l'esquerra (${a} - ${c})x = ${formatTermeX(coefFinal, true)}, i a la dreta ${opResta}.`),
      detall: `Ara tenim una expressió molt més senzilla: ${exprReduida}`
    });

    if (coefFinal === -1) {
      passos.push({
        titol: "4. Canviem el signe per deixar 'x' positiva",
        expressio: `x = ${solucioX}`,
        explicacio:
          `Com que tenim -x = ${indepFinal}, dividim per -1 (canviem el signe a tots dos costats) ` +
          `i obtenim x = ${solucioX}.`,
        detall: `Comprovació ràpida: substituint x = ${solucioX} a l'equació inicial es compleix la igualtat.`
      });
    } else {
      passos.push({
        titol: "4. Aïllem la 'x' dividint",
        expressio: `x = ${indepFinal} / ${coefFinal}   →   x = ${solucioX}`,
        fraccio: {
          incognita: "x",
          num: String(indepFinal),
          den: String(coefFinal),
          resultat: `x = ${solucioX}`
        },
        explicacio:
          `El coeficient ${coefFinal} que multiplica la 'x' passa a la dreta dividint ` +
          `(conservant el seu signe). Dividim ${indepFinal} entre ${coefFinal} i dona ${solucioX}.`,
        detall: `Solució final: x = ${solucioX}`
      });
    }

    return {
      tipus: "1r_grau",
      enunciat,
      nivell: etiquetaNivell,
      solucioX,
      coeficients: { a, b, c, d },
      solucio_text: `x = ${solucioX}`,
      passos
    };
  }
  return generarEquacio1rGrau(null);
}

export function generarEquacio2nGrau(ultimEnunciat = null) {
  for (let intent = 0; intent < 200; intent++) {
    const dificultat = triar(["facil", "dificil"]);
    let a, x1, x2, etiquetaNivell;
    if (dificultat === "facil") {
      a = 1;
      x1 = triar(rang(-6, 6, [0]));
      x2 = triar(rang(-6, 6, [0]));
      etiquetaNivell = "Nivell Bàsic (a = 1)";
    } else {
      a = triar([-2, 2, 3]);
      x1 = triar(rang(-5, 5, [0]));
      x2 = triar(rang(-5, 5, [0]));
      etiquetaNivell = `Nivell Avançat (a = ${a})`;
    }

    const b = -a * (x1 + x2);
    const c = a * x1 * x2;
    if (b === 0 || c === 0) continue;

    const enunciat = formatEquacio2nGrau(a, b, c);
    if (enunciat === ultimEnunciat) continue;

    const discriminant = b * b - 4 * a * c;
    const arrelDisc = Math.floor(Math.sqrt(discriminant) + 1e-9);
    const menysB = -b;
    const dosA = 2 * a;
    const sol1 = Math.floor((menysB + arrelDisc) / dosA);
    const sol2 = Math.floor((menysB - arrelDisc) / dosA);

    const passos = [];
    passos.push({
      titol: "1. Identifiquem els coeficients a, b i c",
      expressio: `a = ${a}      b = ${b}      c = ${c}`,
      explicacio:
        "Comparem la nostra equació amb la forma general ax² + bx + c = 0 " +
        "fixant-nos molt bé en el signe de cada nombre.",
      detall:
        `• 'a' acompanya x² → a = ${a}   |   ` +
        `• 'b' acompanya x → b = ${b}   |   ` +
        `• 'c' és el terme sol → c = ${c}`
    });

    const bPar = b < 0 ? `(${b})` : String(b);
    const aPar = a < 0 ? `(${a})` : String(a);
    const cPar = c < 0 ? `(${c})` : String(c);
    const dosAExpr = a < 0 ? `2·${aPar}` : `2·${a}`;
    passos.push({
      titol: "2. Substituïm a, b i c a la fórmula",
      expressio: `x = [ -(${b}) ± √(${bPar}² - 4·${aPar}·${cPar}) ] / (${dosAExpr})`,
      fraccio_pas: {
        esquerra: "x =",
        num: `-(${b}) ± √(${bPar}² - 4·${aPar}·${cPar})`,
        den: dosAExpr
      },
      explicacio:
        "Canviem cada lletra de la fórmula pel seu valor numèric. " +
        "Posem parèntesis als nombres negatius per no equivocar-nos amb els signes.",
      detall: `Fixa't que -b vol dir canviar el signe de b: -(${b}) = ${menysB}`
    });

    const bQuadrat = b * b;
    const quatreAc = 4 * a * c;
    const signe4ac = quatreAc >= 0 ? `- ${quatreAc}` : `+ ${Math.abs(quatreAc)}`;
    passos.push({
      titol: "3. Calculem l'interior de l'arrel (discriminant)",
      expressio: `x = ( ${menysB} ± √(${bQuadrat} ${signe4ac}) ) / ${dosA}`,
      fraccio_pas: {
        esquerra: "x =",
        num: `${menysB} ± √(${bQuadrat} ${signe4ac})`,
        den: String(dosA),
        fletxa_num: `${menysB} ± √${discriminant}`,
        fletxa_den: String(dosA)
      },
      explicacio:
        `Calculem b² = ${bQuadrat} i 4·a·c = ${quatreAc}. ` +
        `En fer la resta obtenim el discriminant Δ = ${discriminant}.`,
      detall:
        discriminant > 0
          ? `Com que Δ = ${discriminant} > 0, l'equació té dues solucions reals.`
          : "Com que Δ = 0, l'equació té una única solució doble."
    });

    passos.push({
      titol: "4. Calculem l'arrel quadrada",
      expressio: `x = ( ${menysB} ± ${arrelDisc} ) / ${dosA}`,
      fraccio_pas: { esquerra: "x =", num: `${menysB} ± ${arrelDisc}`, den: String(dosA) },
      explicacio:
        `L'arrel quadrada de ${discriminant} és ${arrelDisc} (perquè ${arrelDisc} × ${arrelDisc} = ${discriminant}). ` +
        "Ara separem l'operació en dos camins: un amb el signe '+' i l'altre amb el signe '-'.",
      detall: `Camí 1 (amb +): (${menysB} + ${arrelDisc}) / ${dosA}   |   Camí 2 (amb -): (${menysB} - ${arrelDisc}) / ${dosA}`
    });

    const num1 = menysB + arrelDisc;
    const num2 = menysB - arrelDisc;
    const solucioResum = sol1 !== sol2 ? `x1 = ${sol1} ,  x2 = ${sol2}` : `x = ${sol1} (solució doble)`;
    passos.push({
      titol: "5. Calculem les solucions finals (x1 i x2)",
      expressio: `x1 = ${num1}/${dosA} = ${sol1}        |        x2 = ${num2}/${dosA} = ${sol2}`,
      fraccions_solucio: [
        { var: "x1", num: String(num1), den: String(dosA), valor: String(sol1) },
        { var: "x2", num: String(num2), den: String(dosA), valor: String(sol2) }
      ],
      explicacio: `Sumem a dalt per trobar x1 = ${sol1}, i restem a dalt per trobar x2 = ${sol2}.`,
      detall: `Resultat final: ${solucioResum}`
    });

    return {
      tipus: "2n_grau",
      enunciat,
      nivell: etiquetaNivell,
      coeficients: [a, b, c],
      solucions: [sol1, sol2],
      solucio_text: solucioResum,
      passos
    };
  }
  return generarEquacio2nGrau(null);
}

function html(text) {
  return escapeHtml(text).replace(/(^|[^A-Za-z0-9])x([12])(?![A-Za-z0-9])/g, "$1x<sub>$2</sub>");
}

function fracHtml(num, den, classe = "") {
  return `<span class="eq-frac ${classe}"><span class="eq-frac-num">${html(num)}</span><span class="eq-frac-den">${html(den)}</span></span>`;
}

function contingutPas(p) {
  if (p.fraccio) {
    const f = p.fraccio;
    return `<span>${html(f.incognita)} =</span>${fracHtml(f.num, f.den)}<span class="eq-verd">→&nbsp; ${html(f.resultat)}</span>`;
  }
  if (p.fraccio_pas) {
    const f = p.fraccio_pas;
    let s = `<span>${html(f.esquerra)}</span>${fracHtml(f.num, f.den)}`;
    if (f.fletxa_num) s += `<span class="eq-suau">→</span>${fracHtml(f.fletxa_num, f.fletxa_den)}`;
    return s;
  }
  if (p.fraccions_solucio) {
    return p.fraccions_solucio
      .map(
        (it, i) =>
          `${i > 0 ? '<span class="eq-suau">|</span>' : ""}<span>${html(it.var)} =</span>${fracHtml(it.num, it.den)}<span class="eq-verd">= ${html(it.valor)}</span>`
      )
      .join("");
  }
  return `<span>${html(p.expressio)}</span>`;
}

export function muntarEquacions(context, contenidor) {
  const grau = context && context.opcio && context.opcio.id === "2n" ? 2 : 1;
  const generar = (ultim) => (grau === 1 ? generarEquacio1rGrau(ultim) : generarEquacio2nGrau(ultim));
  let exercici = generar(null);
  let pasActual = 0;

  const { btnPas, btnNou } = muntarEinesCapcalera();

  contenidor.innerHTML = `
    <section class="panell-sumes-portades" aria-label="Equacions de ${grau === 1 ? "1r" : "2n"} grau">
      <div id="equacions-contingut-dinamic" class="sumes-contingut-dinamic"></div>
    </section>
  `;
  const zona = contenidor.querySelector("#equacions-contingut-dinamic");

  const formulaHtml = () => `
    <div class="eq-formula">
      <div class="eq-formula-etiqueta">FÓRMULA GENERAL (ax² + bx + c = 0):</div>
      <div class="eq-formula-cos">
        <span class="eq-formula-x">x =</span>${fracHtml("-b ± √(b² - 4·a·c)", "2·a")}
        <span class="eq-formula-nota">Resol primer l'interior de l'arrel (b² - 4ac)</span>
      </div>
    </div>`;

  const renderitzar = () => {
    const passos = exercici.passos;
    const completat = pasActual >= passos.length;
    const pas = pasActual > 0 ? passos[pasActual - 1] : null;

    btnPas.disabled = completat;
    btnPas.textContent = completat ? "Completat" : "Següent pas";

    const files = passos
      .slice(0, pasActual)
      .map((p, idx) => {
        const ultim = idx === pasActual - 1;
        const classe = ultim ? (completat ? "eq-pas-final" : "eq-pas-actual") : "";
        return `<div class="eq-pas ${classe}">${contingutPas(p)}</div>`;
      })
      .join("");

    let dreta;
    if (!pas) {
      let pista = "";
      if (grau === 2) {
        const [a, b, c] = exercici.coeficients;
        pista = `<p class="op-explicacio-text eq-pista">${html(`Pista inicial: fixa't en els coeficients a = ${a}, b = ${b} i c = ${c}.`)}</p>`;
      }
      dreta = `
        <h3 class="op-explicacio-titol">Comencem!</h3>
        <p class="op-explicacio-text op-suau-text" role="status" aria-live="polite">Observa l'equació de l'esquerra. Prem el botó «Següent pas» (o la barra espaiadora) per anar veient cada pas de la resolució amb la seva explicació.</p>
        ${pista}`;
    } else {
      dreta = `
        <h3 class="op-explicacio-titol">${html(pas.titol)}</h3>
        <p class="op-explicacio-text" role="status" aria-live="polite">${html(pas.explicacio)}</p>
        <div class="eq-nota">${html(pas.detall)}</div>`;
    }
    if (completat) dreta += `<div class="eq-final">Completat!&nbsp; ${html(exercici.solucio_text)}</div>`;

    zona.innerHTML = `
      <div class="op-targeta">
        ${completat ? confetiHtml() : ""}
        <div class="op-targeta-capcalera">
          <span class="op-targeta-titol">Resol: ${html(exercici.enunciat)}<small class="eq-nivell">${html(exercici.nivell)}</small></span>
          <span class="op-targeta-pas ${completat ? "es-completat" : ""}">Pas ${pasActual} de ${passos.length}</span>
        </div>
        <div class="op-targeta-cos eq-cos">
          <div class="op-columna-operacio eq-columna">
            ${grau === 2 ? formulaHtml() : ""}
            <div class="eq-pissarra">
              <div class="eq-pissarra-titol">DESENVOLUPAMENT PAS A PAS:</div>
              <div class="eq-pas eq-pas-inicial"><span>Equació inicial:&nbsp;&nbsp; ${html(exercici.enunciat)}</span></div>
              ${files}
            </div>
          </div>
          <div class="op-columna-explicacio">${dreta}</div>
        </div>
      </div>
    `;
  };

  const ferPas = () => {
    if (pasActual < exercici.passos.length) {
      pasActual += 1;
      renderitzar();
    }
  };

  const ferNou = () => {
    exercici = generar(exercici.enunciat);
    pasActual = 0;
    renderitzar();
  };

  btnPas.addEventListener("click", ferPas);
  btnNou.addEventListener("click", ferNou);
  vincularTeclat(zona, ferPas, ferNou);
  renderitzar();
}
