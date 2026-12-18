/**
 * Derivades pas a pas — model i vista adaptats de diccionariDerivades.py,
 * derivades.py i grafics_derivades.py.
 */
import { escapeHtml, nombreAleatori, muntarEinesCapcalera, vincularTeclat, confetiHtml } from "../operacions_comu.js";

const NIVELLS = ["facil", "intermig", "dificil"];

const TITOLS_NIVELL = {
  facil: "Derivades · Nivell Fàcil",
  intermig: "Derivades · Nivell Intermig",
  dificil: "Derivades · Nivell Difícil"
};

const INTRO =
  "Observa la funció a derivar. Prem «Pas següent» (o la barra espaiadora) " +
  "per veure el procés pas a pas amb les regles de derivació i el resultat.";

const triar = (llista) => llista[nombreAleatori(0, llista.length - 1)];

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

const txt = (text, extra = {}) => ({ tipus: "text", text, ...extra });
const sup = (base, exp, extra = {}) => ({ tipus: "superindex", base, exp, ...extra });
const fraccio = (num, den, signe = "") => ({ tipus: "fraccio", signe, num, den });
const verds = (elems) => elems.map((e) => ({ ...e, color: "verd" }));

function monomiElements(coef, grau, esPrimer = false, signePositiu = false) {
  if (coef === 0) return [];
  const neg = coef < 0;
  const abs = Math.abs(coef);
  const elements = [];
  if (esPrimer) {
    if (neg) elements.push(txt("-"));
  } else if (neg) {
    elements.push(txt("- "));
  } else if (signePositiu) {
    elements.push(txt("+ "));
  }
  if (grau === 0) elements.push(txt(String(abs)));
  else if (grau === 1) elements.push(txt(abs === 1 ? "x" : `${abs}x`));
  else elements.push(sup(abs === 1 ? "x" : `${abs}x`, String(grau)));
  return elements;
}

function polinomiElements(coefs) {
  const graMax = coefs.length - 1;
  const elements = [];
  coefs.forEach((c, idx) => {
    if (c === 0) return;
    elements.push(...monomiElements(c, graMax - idx, elements.length === 0, elements.length > 0));
  });
  return elements.length ? elements : [txt("0")];
}

function derivarPolinomiCoefs(coefs) {
  const graMax = coefs.length - 1;
  if (graMax === 0) return [0];
  return coefs.slice(0, graMax).map((c, idx) => c * (graMax - idx));
}

function simplificarFraccioEntera(num, den) {
  if (num === 0) return [0, 1, ""];
  const signe = num < 0 !== den < 0 ? "-" : "";
  const g = gcd(num, den);
  return [Math.abs(num) / g, Math.abs(den) / g, signe];
}

function potenciaXElement(exp) {
  if (exp === 0) return txt("1");
  if (exp === 1) return txt("x");
  return sup("x", String(exp));
}

const interiorLineal = (a, b) => (b >= 0 ? `${a}x + ${b}` : `${a}x - ${Math.abs(b)}`);

function generarFacilConstant(ultimId) {
  const k = triar([2, 3, 4, 5, 7, 8, 9, -3, -4, -6]);
  const id = `FACIL_CONST:${k}`;
  if (id === ultimId) return null;
  return {
    id,
    nivell: "facil",
    funcio: [txt(`f(x) = ${k}`)],
    solucio: [txt("f'(x) = 0")],
    passos: [
      {
        titol: "1. Identifiquem el tipus de funció",
        explicacio: `La funció f(x) = ${k} és una funció constant: el seu valor no canvia encara que canviï la x.`,
        pissarra: [[txt(`f(x) = ${k}`, { destacat: true })], [txt(`Funció constant (k = ${k})`)]],
        detall: [txt("Regla: la derivada d'una constant sempre és 0.")]
      },
      {
        titol: "2. Apliquem la regla de derivació",
        explicacio:
          "Com que no hi ha cap canvi quan varia x, la taxa de variació és zero. Per tant, f'(x) = 0.",
        pissarra: [[txt(`f(x) = ${k}`)], [txt("f'(x) = 0", { destacat: true, color: "verd" })]],
        detall: [txt("Resultat final: f'(x) = 0")]
      }
    ]
  };
}

function generarFacilLineal(ultimId) {
  const a = triar([2, 3, 4, 5, 6, 7, -2, -3, -5]);
  const b = triar([0, 1, 2, 3, 4, 5, -1, -2, -4, 7]);
  const id = `FACIL_LIN:${a}:${b}`;
  if (id === ultimId) return null;
  const f = [txt("f(x) ="), ...polinomiElements([a, b])];
  return {
    id,
    nivell: "facil",
    funcio: f,
    solucio: [txt(`f'(x) = ${a}`)],
    passos: [
      {
        titol: "1. Separem els termes de la funció",
        explicacio:
          "Derivem cada terme per separat: el terme lineal en x i el terme independent (si n'hi ha).",
        pissarra: [f, [txt("Terme en x:"), ...monomiElements(a, 1, true)], [txt(`Terme independent: ${b}`)]],
        detall: [txt("Recorda: la derivada de x és 1, i la d'un nombre sol és 0.")]
      },
      {
        titol: "2. Calculem la derivada de cada terme",
        explicacio: `La derivada del terme en x és ${a}, i la derivada de ${b} és 0. Sumant-ho obtenim f'(x) = ${a}.`,
        pissarra: [f, [txt(`f'(x) = ${a}`, { destacat: true, color: "verd" })]],
        detall: [txt(`Derivada: f'(x) = ${a}`)]
      }
    ]
  };
}

function generarFacilPotencia(ultimId) {
  const n = triar([2, 3, 4, 5]);
  const coef = triar([1, 1, 2, 3, 4, -2, -3]);
  const id = `FACIL_POT:${coef}:${n}`;
  if (id === ultimId) return null;
  const f = [txt("f(x) ="), ...monomiElements(coef, n, true)];
  const nouCoef = coef * n;
  const nouGrau = n - 1;
  const d = verds([txt("f'(x) ="), ...monomiElements(nouCoef, nouGrau, true)]);
  return {
    id,
    nivell: "facil",
    funcio: f,
    solucio: d,
    passos: [
      {
        titol: "1. Baixem l'exponent davant a multiplicar",
        explicacio: `En una potència amb exponent ${n}, baixem l'${n} davant per multiplicar-lo pel coeficient.`,
        pissarra: [f, [txt(`Exponent: ${n}  ·  Coeficient: ${coef}`)]],
        detall: [txt(`Multiplicació de coeficients: ${coef} · ${n} = ${nouCoef}`)]
      },
      {
        titol: "2. Restem 1 a l'exponent de la x",
        explicacio: `Restem 1 a l'exponent ${n}, de manera que el nou exponent és ${n} - 1 = ${nouGrau}.`,
        pissarra: [f, [txt(`Nou exponent: ${n} - 1 = ${nouGrau}`)], d],
        detall: [txt("Resultat:"), ...d]
      }
    ]
  };
}

function generarFacilPolinomiCurt(ultimId) {
  const c2 = triar([1, 2, 3, -2]);
  const c1 = triar([2, 3, 4, 5, -3, -4]);
  const c0 = triar([1, 2, 3, 5, 7, -4, -6]);
  const coefs = [c2, c1, c0];
  const id = `FACIL_POL:${coefs.join(",")}`;
  if (id === ultimId) return null;
  const f = [txt("f(x) ="), ...polinomiElements(coefs)];
  const d = verds([txt("f'(x) ="), ...polinomiElements(derivarPolinomiCoefs(coefs))]);
  return {
    id,
    nivell: "facil",
    funcio: f,
    solucio: d,
    passos: [
      {
        titol: "1. Derivem terme a terme",
        explicacio:
          "La derivada d'una suma o resta de termes és la suma o resta de les derivades de cada terme per separat.",
        pissarra: [
          f,
          [txt("1r terme:"), ...monomiElements(c2, 2, true)],
          [txt("2n terme:"), ...monomiElements(c1, 1, true)],
          [txt(`3r terme: ${c0}`)]
        ],
        detall: [txt("Apliquem la regla de la potència a cada monomi.")]
      },
      {
        titol: "2. Agrupem les derivades obtingudes",
        explicacio: `Apliquem la regla a cada terme (recordant que la constant ${c0} té derivada 0) i unim els resultats.`,
        pissarra: [f, d],
        detall: [txt("Funció derivada:"), ...d]
      }
    ]
  };
}

function generarIntermigPolinomiGrau3(ultimId) {
  const c3 = triar([1, 2, 3, -2, -3]);
  const c2 = triar([2, 3, 4, 5, -4, -5]);
  const c1 = triar([1, 2, 3, 6, -3, -7]);
  const c0 = triar([2, 4, 6, 8, -5, -9]);
  const coefs = [c3, c2, c1, c0];
  const id = `INT_POL3:${coefs.join(",")}`;
  if (id === ultimId) return null;
  const f = [txt("f(x) ="), ...polinomiElements(coefs)];
  const d = verds([txt("f'(x) ="), ...polinomiElements(derivarPolinomiCoefs(coefs))]);
  return {
    id,
    nivell: "intermig",
    funcio: f,
    solucio: d,
    passos: [
      {
        titol: "1. Identifiquem els graus i coeficients de cada terme",
        explicacio:
          "Tenim un polinomi de grau 3. Baixarem l'exponent de cada terme a multiplicar pel coeficient corresponent i restarem 1 al grau.",
        pissarra: [f, [txt(`Grau 3: ${c3}·3 = ${3 * c3}  |  Grau 2: ${c2}·2 = ${2 * c2}  |  Grau 1: ${c1}·1 = ${c1}`)]],
        detall: [txt(`El terme independent (${c0}) té derivada igual a 0.`)]
      },
      {
        titol: "2. Escrivim la funció derivada simplificada",
        explicacio: "Enllacem els nous termes en ordre decreixent de grau per obtenir f'(x).",
        pissarra: [f, d],
        detall: [txt("Derivada:"), ...d]
      }
    ]
  };
}

function generarIntermigFraccioPolinomi(ultimId) {
  const n = triar([2, 3, 4]);
  const k = triar([2, 3, 4, 5, 6]);
  const id = `INT_FRAC_POL:${n}:${k}`;
  if (id === ultimId) return null;
  const xn = potenciaXElement(n);
  const xn1 = potenciaXElement(n - 1);
  const [numS, denS, signeS] = simplificarFraccioEntera(n, k);
  const f = [txt("f(x) ="), fraccio([xn], [txt(String(k))])];
  let sol;
  if (denS === 1) {
    sol = verds([txt("f'(x) ="), ...monomiElements(signeS === "-" ? -numS : numS, n - 1, true)]);
  } else {
    const numParts = [txt(String(numS))];
    if (n - 1 > 0) numParts.push(xn1);
    sol = [txt("f'(x) =", { color: "verd" }), fraccio(numParts, [txt(String(denS))], signeS)];
  }
  return {
    id,
    nivell: "intermig",
    funcio: f,
    solucio: sol,
    passos: [
      {
        titol: "1. Separem el coeficient fraccional de la potència",
        explicacio: `Dividir la potència entre ${k} equival a multiplicar-la per la fracció constant.`,
        pissarra: [f, [txt("Equival a:"), fraccio([txt("1")], [txt(String(k))]), txt("·"), xn]],
        detall: [txt("Factor constant:"), fraccio([txt("1")], [txt(String(k))])]
      },
      {
        titol: "2. Apliquem la regla de la potència i simplifiquem",
        explicacio: `Baixem l'exponent ${n} i restem 1 a l'exponent de la x (queda ${n - 1}). Simplifiquem la fracció resultant si és possible.`,
        pissarra: [sol],
        detall: [txt("Derivada simplificada:"), ...sol]
      }
    ]
  };
}

function generarIntermigPotenciaNegativa(ultimId) {
  const k = triar([1, 2, 3, 4, 5]);
  const n = triar([1, 2, 3]);
  const id = `INT_INV:${k}:${n}`;
  if (id === ultimId) return null;
  const f = [txt("f(x) ="), fraccio([txt(String(k))], [potenciaXElement(n)])];
  const sol = [txt("f'(x) =", { color: "verd" }), fraccio([txt(String(k * n))], [potenciaXElement(n + 1)], "-")];
  return {
    id,
    nivell: "intermig",
    funcio: f,
    solucio: sol,
    passos: [
      {
        titol: "1. Expressem la fracció com a potència d'exponent negatiu",
        explicacio:
          "Quan la potència de x està al denominador, podem escriure-la amb exponent negatiu per aplicar la regla de la potència fàcilment.",
        pissarra: [f, [txt(`f(x) = ${k}·`), sup("x", `-${n}`)]],
        detall: [txt(`Baixem l'exponent -${n} i restem 1: queda exponent -(${n + 1}).`)]
      },
      {
        titol: "2. Tornem a escriure el resultat en forma de fracció",
        explicacio:
          "Passem la potència d'exponent negatiu al denominador perquè quedi en forma de fracció vertical neta.",
        pissarra: [sol],
        detall: [txt("Resultat final:"), ...sol]
      }
    ]
  };
}

function generarIntermigArrelSimple(ultimId) {
  const id = "INT_ARREL_X";
  if (id === ultimId) return null;
  const sol = [txt("f'(x) =", { color: "verd" }), fraccio([txt("1")], [txt("2√x")])];
  return {
    id,
    nivell: "intermig",
    funcio: [txt("f(x) = √x")],
    solucio: sol,
    passos: [
      {
        titol: "1. Recordem la regla directa de l'arrel quadrada",
        explicacio:
          "La derivada de √x és sempre una fracció amb 1 al numerador i el doble de l'arrel (2√x) al denominador.",
        pissarra: [[txt("f(x) = √x", { destacat: true })], sol],
        detall: [txt("Fórmula directa:"), fraccio([txt("1")], [txt("2√x")])]
      },
      {
        titol: "2. Verifiquem el resultat",
        explicacio: "En forma de fracció vertical, el numerador és 1 i el denominador és 2√x.",
        pissarra: [sol],
        detall: [txt("Derivada de √x:"), ...sol]
      }
    ]
  };
}

function generarDificilArrelComposta(ultimId) {
  const a = triar([2, 3, 4, 5, 6]);
  const b = triar([1, 2, 3, 4, 5, -1, -3]);
  const id = `DIF_ARREL_COMP:${a}:${b}`;
  if (id === ultimId) return null;
  const interior = interiorLineal(a, b);
  const [numS, denS, signeS] = simplificarFraccioEntera(a, 2);
  const denText = denS === 1 ? `√(${interior})` : `2√(${interior})`;
  const sol = [txt("f'(x) =", { color: "verd" }), fraccio([txt(String(numS))], [txt(denText)], signeS)];
  return {
    id,
    nivell: "dificil",
    funcio: [txt(`f(x) = √(${interior})`)],
    solucio: sol,
    passos: [
      {
        titol: "1. Apliquem la regla de la cadena a l'arrel",
        explicacio: `Tenim una funció composta: l'arrel quadrada exterior i l'interior u(x) = ${interior}. Primer derivem l'arrel i després multipliquem per la derivada interior u'(x) = ${a}.`,
        pissarra: [[txt(`f(x) = √(${interior})`)], [txt(`Interior: ${interior}  →  Derivada interior: ${a}`)]],
        detall: [txt("Abans de simplificar:"), fraccio([txt(String(a))], [txt(`2√(${interior})`)])]
      },
      {
        titol: "2. Simplifiquem la fracció i obtenim f'(x)",
        explicacio: `Simplifiquem ${a} i 2 si tenen divisors comuns per deixar la fracció en la seva forma més senzilla.`,
        pissarra: [sol],
        detall: [txt("Resultat final:"), ...sol]
      }
    ]
  };
}

function generarDificilExponencial(ultimId) {
  const a = triar([2, 3, 4, 5, -2, -3]);
  const b = triar([1, 2, 3, -1, -4, 0]);
  const id = `DIF_EXP:${a}:${b}`;
  if (id === ultimId) return null;
  const exp = b === 0 ? `${a}x` : interiorLineal(a, b);
  const f = [txt("f(x) ="), sup("e", exp)];
  const sol = [txt(`f'(x) = ${a} ·`, { color: "verd" }), sup("e", exp, { color: "verd" })];
  return {
    id,
    nivell: "dificil",
    funcio: f,
    solucio: sol,
    passos: [
      {
        titol: "1. Identifiquem la funció exponencial composta",
        explicacio: `La derivada d'una funció exponencial és la mateixa exponencial multiplicada per la derivada de l'exponent, que és ${a}.`,
        pissarra: [f, [txt(`Exponent: ${exp}  →  Derivada: ${a}`)]],
        detall: [txt(`Multipliquem per la derivada de l'exponent (${a}).`)]
      },
      {
        titol: "2. Multipliquem per la derivada de l'exponent",
        explicacio: `Col·loquem ${a} davant multiplicant l'exponencial per obtenir la derivada completa.`,
        pissarra: [sol],
        detall: [txt("Resultat:"), ...sol]
      }
    ]
  };
}

function generarDificilLogaritme(ultimId) {
  const a = triar([2, 3, 4, 5, 7]);
  const b = triar([1, 2, 3, 5, -1, -2]);
  const id = `DIF_LN:${a}:${b}`;
  if (id === ultimId) return null;
  const interior = interiorLineal(a, b);
  const sol = [txt("f'(x) =", { color: "verd" }), fraccio([txt(String(a))], [txt(interior)])];
  return {
    id,
    nivell: "dificil",
    funcio: [txt(`f(x) = ln(${interior})`)],
    solucio: sol,
    passos: [
      {
        titol: "1. Apliquem la regla del logaritme neperi compost",
        explicacio:
          "La derivada de ln(u) és una fracció on el numerador és la derivada de l'interior i el denominador és el mateix interior.",
        pissarra: [[txt(`f(x) = ln(${interior})`)], [txt(`Interior u = ${interior}  →  Derivada interior = ${a}`)]],
        detall: [txt("Estructura:"), fraccio([txt("u'")], [txt("u")])]
      },
      {
        titol: "2. Construïm la fracció de la derivada",
        explicacio: `Posem ${a} al numerador i ${interior} al denominador.`,
        pissarra: [sol],
        detall: [txt("Resultat:"), ...sol]
      }
    ]
  };
}

function generarDificilQuocientSimple(ultimId) {
  const a = triar([2, 3, 4]);
  const b = triar([1, 2, 3, -1]);
  let c = triar([1, 2, 3, 4]);
  let numDeriv = a * c - b;
  if (numDeriv === 0) {
    c += 1;
    numDeriv = a * c - b;
  }
  const id = `DIF_QUOC:${a}:${b}:${c}`;
  if (id === ultimId) return null;
  const numF = interiorLineal(a, b);
  const denF = `x + ${c}`;
  const denQuadrat = sup(`(${denF})`, "2");
  const f = [txt("f(x) ="), fraccio([txt(numF)], [txt(denF)])];
  const sol = [txt("f'(x) =", { color: "verd" }), fraccio([txt(String(numDeriv))], [denQuadrat])];
  return {
    id,
    nivell: "dificil",
    funcio: f,
    solucio: sol,
    passos: [
      {
        titol: "1. Apliquem la regla del quocient",
        explicacio: `Tenim el numerador ${numF} (derivada ${a}) i el denominador ${denF} (derivada 1). En operar i simplificar el numerador obtenim ${numDeriv}.`,
        pissarra: [f, [txt(`Numerador simplificat: ${numDeriv}`)]],
        detall: [txt("Denominador elevat al quadrat:"), denQuadrat]
      },
      {
        titol: "2. Escrivim la fracció final de la derivada",
        explicacio: "Col·loquem el resultat simplificat del numerador sobre el denominador al quadrat.",
        pissarra: [sol],
        detall: [txt("Derivada:"), ...sol]
      }
    ]
  };
}

const GENERADORS = {
  facil: [generarFacilConstant, generarFacilLineal, generarFacilPotencia, generarFacilPolinomiCurt],
  intermig: [
    generarIntermigPolinomiGrau3,
    generarIntermigFraccioPolinomi,
    generarIntermigPotenciaNegativa,
    generarIntermigArrelSimple
  ],
  dificil: [
    generarDificilArrelComposta,
    generarDificilExponencial,
    generarDificilLogaritme,
    generarDificilQuocientSimple
  ]
};

export function generarDerivada(nivell, ultimId = null) {
  const generadors = GENERADORS[nivell] || GENERADORS.facil;
  for (let i = 0; i < 200; i++) {
    const exercici = triar(generadors)(ultimId);
    if (exercici) return exercici;
  }
  return generadors[0](null);
}

function elementsHtml(elems) {
  return elems
    .map((el) => {
      const cls = el.color === "verd" ? " der-verd" : el.color === "blau" ? " der-blau" : "";
      if (el.tipus === "text") return `<span class="der-text${cls}">${escapeHtml(el.text)}</span>`;
      if (el.tipus === "superindex") {
        return `<span class="der-potencia${cls}">${escapeHtml(el.base)}<sup class="der-exp">${escapeHtml(el.exp)}</sup></span>`;
      }
      const signe = el.signe ? `<span class="der-text">${escapeHtml(el.signe)}</span>` : "";
      return `<span class="der-fraccio${cls}">${signe}<span class="der-frac-cos"><span class="der-frac-num">${elementsHtml(el.num)}</span><span class="der-frac-den">${elementsHtml(el.den)}</span></span></span>`;
    })
    .join("");
}

export function muntarDerivades(context, contenidor) {
  const nivell = context && context.opcio && NIVELLS.includes(context.opcio.id) ? context.opcio.id : "facil";
  let exercici = generarDerivada(nivell);
  let pasActual = 0;

  const { btnPas, btnNou } = muntarEinesCapcalera();

  contenidor.innerHTML = `
    <section class="panell-sumes-portades" aria-label="Derivades pas a pas">
      <div id="der-contingut-dinamic" class="sumes-contingut-dinamic"></div>
    </section>
  `;
  const zona = contenidor.querySelector("#der-contingut-dinamic");

  const renderitzar = () => {
    const total = exercici.passos.length;
    const completat = pasActual >= total;
    const pas = pasActual > 0 ? exercici.passos[pasActual - 1] : null;

    btnPas.disabled = completat;
    btnPas.textContent = completat ? "Completat" : "Següent pas";

    const pissarra = pas
      ? pas.pissarra
          .map((linia) => {
            const primer = linia[0] || {};
            const cls = primer.color === "verd" ? " der-linia-verda" : primer.destacat ? " der-linia-destacada" : "";
            return `<div class="der-linia${cls}">${elementsHtml(linia)}</div>`;
          })
          .join("")
      : `<div class="der-linia der-linia-gran">${elementsHtml(exercici.funcio)}</div>`;

    let explicacio;
    if (!pas) {
      explicacio = `
        <p class="op-explicacio-text der-comencem">Comencem!</p>
        <p class="op-explicacio-text op-suau-text" role="status" aria-live="polite">${escapeHtml(INTRO)}</p>`;
    } else {
      explicacio = `
        <p class="op-explicacio-text der-titol-pas">${escapeHtml(pas.titol)}</p>
        <p class="op-explicacio-text" role="status" aria-live="polite">${escapeHtml(pas.explicacio)}</p>
        <div class="der-nota">${elementsHtml(pas.detall)}</div>`;
    }
    if (completat) {
      explicacio += `<div class="der-final">${elementsHtml([txt("Completat!"), ...exercici.solucio])}</div>`;
    }

    zona.innerHTML = `
      <div class="op-targeta">
        ${completat ? confetiHtml() : ""}
        <div class="op-targeta-capcalera">
          <span class="op-targeta-titol der-titol">${elementsHtml([txt("Deriva:"), ...exercici.funcio])}</span>
          <span class="op-targeta-pas ${completat ? "es-completat" : ""}">Pas ${pasActual} de ${total}</span>
        </div>
        <div class="op-targeta-cos der-cos">
          <div class="op-columna-operacio der-columna">
            <div class="der-pissarra">
              <div class="der-pissarra-titol">RESOLUCIÓ GRÀFICA PAS A PAS:</div>
              <div class="der-pissarra-cos">${pissarra}</div>
              <div class="der-nivell">${escapeHtml(TITOLS_NIVELL[exercici.nivell])}</div>
            </div>
          </div>
          <div class="op-columna-explicacio">
            <h3 class="op-explicacio-titol">Explicació del pas:</h3>
            ${explicacio}
          </div>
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
    exercici = generarDerivada(nivell, exercici.id);
    pasActual = 0;
    renderitzar();
  };

  btnPas.addEventListener("click", ferPas);
  btnNou.addEventListener("click", ferNou);
  vincularTeclat(zona, ferPas, ferNou);
  renderitzar();
}
