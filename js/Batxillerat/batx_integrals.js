import { escapeHtml, muntarEinesCapcalera, vincularTeclat, confetiHtml } from "../operacions_comu.js";

const triar = (llista) => llista[Math.floor(Math.random() * llista.length)];

const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
};

const t = (text, extra = {}) => ({ tipus: "text", text, ...extra });
const sup = (base, exp, extra = {}) => ({ tipus: "superindex", base, exp: String(exp), ...extra });
const fraccio = (num, den, signe = "") => ({ tipus: "fraccio", signe, num, den });

function simplificarFraccioEntera(num, den) {
  if (num === 0) return [0, 1, ""];
  const signe = num < 0 !== den < 0 ? "-" : "";
  const g = gcd(num, den);
  return [Math.abs(num) / g, Math.abs(den) / g, signe];
}

function potenciaX(exp) {
  if (exp === 0) return [t("1")];
  if (exp === 1) return [t("x")];
  return [sup("x", exp)];
}

function monomiElements(coef, grau, esPrimer = false, signePositiu = false) {
  if (coef === 0) return [];
  const absC = Math.abs(coef);
  const elements = [];
  if (esPrimer) {
    if (coef < 0) elements.push(t("-"));
  } else if (coef < 0) elements.push(t("- "));
  else if (signePositiu) elements.push(t("+ "));

  if (grau === 0) elements.push(t(String(absC)));
  else if (grau === 1) elements.push(t(absC === 1 ? "x" : `${absC}x`));
  else elements.push(sup(absC === 1 ? "x" : `${absC}x`, grau));
  return elements;
}

function termeIntegralPotencia(coef, grau, esPrimer = false, color = null) {
  const nouExp = grau + 1;
  const [numS, denS, signeS] = simplificarFraccioEntera(coef, nouExp);
  const elements = [];

  if (esPrimer) {
    if (signeS === "-") elements.push(t("-"));
  } else elements.push(t(signeS === "-" ? "- " : "+ "));

  if (denS === 1) {
    if (nouExp === 1) elements.push(t(numS === 1 ? "x" : `${numS}x`));
    else elements.push(sup(numS === 1 ? "x" : `${numS}x`, nouExp));
  } else {
    const numElems = numS === 1 ? potenciaX(nouExp) : [t(String(numS)), ...potenciaX(nouExp)];
    elements.push(fraccio(numElems, [t(String(denS))]));
  }

  if (color) elements.forEach((el) => (el.color = color));
  return elements;
}

function polinomiElements(coefs) {
  const graMax = coefs.length - 1;
  const elements = [];
  coefs.forEach((c, idx) => {
    if (c === 0) return;
    elements.push(...monomiElements(c, graMax - idx, elements.length === 0, elements.length > 0));
  });
  return elements.length ? elements : [t("0")];
}

const verd = { color: "verd" };

function facilConstant(ultimaId) {
  const k = triar([2, 3, 4, 5, 6, 7, 8, 9, -2, -3, -5, -7]);
  const id = `FACIL_CONST:${k}`;
  if (id === ultimaId) return null;
  return {
    id,
    nivell: "facil",
    titolNivell: "Integrals · Nivell Fàcil",
    integralElements: [t(`∫ ${k} dx`)],
    solucioElements: [t(`F(x) = ${k}x + C`, verd)],
    passos: [
      {
        titol: "1. Identifiquem la constant a integrar",
        explicacio:
          `Tenim la integral d'una constant k = ${k}. La integració és l'operació inversa ` +
          `de la derivació: busquem una funció la derivada de la qual sigui ${k}.`,
        pissarra: [[t(`∫ ${k} dx`, { destacat: true })], [t(`Constant: k = ${k}`)]],
        detall: [t("Regla bàsica: ∫ k dx = k·x + C")]
      },
      {
        titol: "2. Multipliquem per x i afegim la constant C",
        explicacio:
          `Com que la derivada de ${k}x és ${k}, la primitiva és ${k}x. ` +
          "Sempre afegim + C al final per representar totes les constants possibles.",
        pissarra: [[t(`∫ ${k} dx = ${k}x + C`)], [t(`F(x) = ${k}x + C`, { destacat: true, color: "verd" })]],
        detall: [t(`Resultat final: F(x) = ${k}x + C`)]
      }
    ]
  };
}

function facilPotenciaDirecta(ultimaId) {
  const n = triar([1, 2, 3, 4, 5]);
  const id = `FACIL_POT:${n}`;
  if (id === ultimaId) return null;

  const intElems = [t("∫"), ...potenciaX(n), t("dx")];
  const solElems = [
    t("F(x) =", verd),
    fraccio(potenciaX(n + 1), [t(String(n + 1))]),
    t("+ C", verd)
  ];
  return {
    id,
    nivell: "facil",
    titolNivell: "Integrals · Nivell Fàcil",
    integralElements: intElems,
    solucioElements: solElems,
    passos: [
      {
        titol: "1. Sumem 1 a l'exponent de la x",
        explicacio:
          `Per integrar una potència amb exponent ${n}, fem el pas contrari a derivar: ` +
          `sumem 1 a l'exponent (${n} + 1 = ${n + 1}).`,
        pissarra: [intElems, [t(`Nou exponent: ${n} + 1 = ${n + 1}`)]],
        detall: [t(`Potència resultant al numerador: exponent ${n + 1}`)]
      },
      {
        titol: "2. Dividim pel nou exponent i sumem C",
        explicacio:
          `Col·loquem el nou exponent (${n + 1}) al denominador de la fracció ` +
          "i afegim la constant d'integració + C.",
        pissarra: [intElems, solElems],
        detall: [t("Resultat:"), ...solElems]
      }
    ]
  };
}

function facilMonomiExacte(ultimaId) {
  const n = triar([2, 3, 4, 5]);
  const k = triar([2, 3, 4, -2, -3]);
  const coef = k * n;
  const id = `FACIL_MON_EX:${coef}:${n - 1}`;
  if (id === ultimaId) return null;

  const intElems = [t("∫"), ...monomiElements(coef, n - 1, true), t("dx")];
  const fracInter = fraccio([t(String(coef)), ...potenciaX(n)], [t(String(n))]);
  const solMonomi = monomiElements(k, n, true);
  solMonomi.forEach((el) => (el.color = "verd"));
  const solElems = [t("F(x) =", verd), ...solMonomi, t("+ C", verd)];
  return {
    id,
    nivell: "facil",
    titolNivell: "Integrals · Nivell Fàcil",
    integralElements: intElems,
    solucioElements: solElems,
    passos: [
      {
        titol: "1. Apliquem la regla de la potència mantenint el coeficient",
        explicacio:
          `Deixem el coeficient ${coef} multiplicant, sumem 1 a l'exponent ` +
          `(${n - 1} + 1 = ${n}) i dividim per ${n}.`,
        pissarra: [intElems, [t("Sense simplificar:"), fracInter, t("+ C")]],
        detall: [t(`Divisió de coeficients: ${coef} ÷ ${n} = ${k}`)]
      },
      {
        titol: "2. Simplifiquem la fracció numèrica",
        explicacio:
          `Com que ${coef} entre ${n} dona exacte (${k}), escrivim el resultat ` +
          "simplificat i afegim + C.",
        pissarra: [solElems],
        detall: [t("Primitiva simplificada:"), ...solElems]
      }
    ]
  };
}

function facilLineal(ultimaId) {
  const a = triar([2, 4, 6, 3, 5, -2, -4]);
  const b = triar([1, 2, 3, 4, 5, -1, -3, -6]);
  const id = `FACIL_LIN:${a}:${b}`;
  if (id === ultimaId) return null;

  const intElems = [t("∫ ("), ...polinomiElements([a, b]), t(") dx")];
  const solElems = [
    t("F(x) =", verd),
    ...termeIntegralPotencia(a, 1, true, "verd"),
    ...termeIntegralPotencia(b, 0, false, "verd"),
    t("+ C", verd)
  ];
  return {
    id,
    nivell: "facil",
    titolNivell: "Integrals · Nivell Fàcil",
    integralElements: intElems,
    solucioElements: solElems,
    passos: [
      {
        titol: "1. Separem la integral de cada terme",
        explicacio:
          "La integral d'una suma o resta és la suma o resta de les integrals " +
          "de cada terme per separat.",
        pissarra: [intElems, [t("1r terme:"), ...monomiElements(a, 1, true)], [t(`2n terme: ${b}`)]],
        detall: [t("Integrem primer el terme amb x i després el nombre sol.")]
      },
      {
        titol: "2. Integrem cada part, simplifiquem i afegim + C",
        explicacio:
          "Sumem 1 a l'exponent de la x (passa a grau 2 i dividim per 2) i multipliquem " +
          `la constant ${b} per x.`,
        pissarra: [solElems],
        detall: [t("Resultat final:"), ...solElems]
      }
    ]
  };
}

export function generarIntegralFacil(ultimaId = null) {
  if (ultimaId === null) return facilPotenciaDirecta(null);
  const generadors = [facilConstant, facilPotenciaDirecta, facilMonomiExacte, facilLineal];
  for (let i = 0; i < 200; i++) {
    const ex = triar(generadors)(ultimaId);
    if (ex) return ex;
  }
  return facilPotenciaDirecta(null);
}

function intermigPolinomiGrau2(ultimaId) {
  const a = triar([3, 6, 2, 4, -3, -6]);
  const b = triar([2, 4, 3, 5, -2, -4]);
  const c = triar([1, 3, 4, 5, -2, -7]);
  const coefs = [a, b, c];
  const id = `INT_POL2:[${coefs.join(", ")}]`;
  if (id === ultimaId) return null;

  const intElems = [t("∫ ("), ...polinomiElements(coefs), t(") dx")];
  const solElems = [
    t("F(x) =", verd),
    ...termeIntegralPotencia(a, 2, true, "verd"),
    ...termeIntegralPotencia(b, 1, false, "verd"),
    ...termeIntegralPotencia(c, 0, false, "verd"),
    t("+ C", verd)
  ];
  return {
    id,
    nivell: "intermig",
    titolNivell: "Integrals · Nivell Intermig",
    integralElements: intElems,
    solucioElements: solElems,
    passos: [
      {
        titol: "1. Apliquem la regla de la potència a cada terme",
        explicacio:
          "Augmentem en 1 l'exponent de cada terme del polinomi: " +
          "el terme de grau 2 passa a grau 3 (dividit per 3), el de grau 1 a grau 2 (dividit per 2) " +
          "i la constant es multiplica per x.",
        pissarra: [intElems, [t("Nous exponents: 2→3,  1→2,  0→1")]],
        detall: [t("Simplifiquem cada fracció numèrica si té divisors comuns.")]
      },
      {
        titol: "2. Escrivim la primitiva simplificada + C",
        explicacio: "Ajuntem tots els termes simplificats i afegim la constant d'integració + C.",
        pissarra: [solElems],
        detall: [t("Primitiva:"), ...solElems]
      }
    ]
  };
}

function intermigLogaritmeSimple(ultimaId) {
  const k = triar([1, 2, 3, 4, 5, 7, -2, -3, -4]);
  const id = `INT_LN_X:${k}`;
  if (id === ultimaId) return null;

  const intElems = [t("∫"), fraccio([t(String(Math.abs(k)))], [t("x")], k < 0 ? "-" : ""), t("dx")];
  let solTxt;
  if (k === 1) solTxt = "F(x) = ln|x| + C";
  else if (k === -1) solTxt = "F(x) = -ln|x| + C";
  else solTxt = `F(x) = ${k}·ln|x| + C`;
  const solElems = [t(solTxt, verd)];
  return {
    id,
    nivell: "intermig",
    titolNivell: "Integrals · Nivell Intermig",
    integralElements: intElems,
    solucioElements: solElems,
    passos: [
      {
        titol: "1. Identifiquem el cas especial d'exponent -1",
        explicacio:
          "Si intentéssim aplicar la regla de la potència a x al denominador (exponent -1), " +
          "dividiríem per -1 + 1 = 0, que no es pot! Aquesta integral és immediata: és el logaritme neperi.",
        pissarra: [
          intElems,
          [t(`${k} · ∫`), fraccio([t("1")], [t("x")]), t("dx")]
        ],
        detall: [t("Integral immediata:"), fraccio([t("1")], [t("x")]), t("→ ln|x|")]
      },
      {
        titol: "2. Multipliquem pel coeficient constant i sumem C",
        explicacio:
          `Traiem la constant ${k} fora de la integral, escrivim ln|x| (amb valor absolut) ` +
          "i afegim + C.",
        pissarra: [solElems],
        detall: [t(`Resultat: ${solTxt}`)]
      }
    ]
  };
}

function intermigPotenciaDenominador(ultimaId) {
  const n = triar([2, 3, 4]);
  const m = n - 1;
  const mult = triar([1, 2, 3]);
  const k = mult * m;
  const id = `INT_INV_N:${k}:${n}`;
  if (id === ultimaId) return null;

  const intElems = [t("∫"), fraccio([t(String(k))], potenciaX(n)), t("dx")];
  const solElems = [
    t("F(x) =", verd),
    fraccio([t(String(mult))], potenciaX(m), "-"),
    t("+ C", verd)
  ];
  return {
    id,
    nivell: "intermig",
    titolNivell: "Integrals · Nivell Intermig",
    integralElements: intElems,
    solucioElements: solElems,
    passos: [
      {
        titol: "1. Passem la potència al numerador amb exponent negatiu",
        explicacio:
          `Com que la x està elevada a ${n} al denominador, la pugem al numerador ` +
          `canviant el signe de l'exponent (-${n}) per aplicar la regla de la potència.`,
        pissarra: [intElems, [t(`= ∫ ${k}·`), sup("x", `-${n}`), t("dx")]],
        detall: [t(`Nou exponent: -${n} + 1 = -${m}`)]
      },
      {
        titol: "2. Dividim pel nou exponent i tornem al denominador",
        explicacio:
          `Dividim ${k} entre -${m} (dona -${mult}) i tornem a baixar la potència ` +
          `amb exponent positiu (${m}) al denominador.`,
        pissarra: [solElems],
        detall: [t("Primitiva:"), ...solElems]
      }
    ]
  };
}

function intermigExponencialLineal(ultimaId) {
  const a = triar([2, 3, 4, 5, -2, -3]);
  const id = `INT_EXP_AX:${a}`;
  if (id === ultimaId) return null;

  const expStr = `${a}x`;
  const intElems = [t("∫"), sup("e", expStr), t("dx")];
  const [numS, denS, signeS] = simplificarFraccioEntera(1, a);
  const solElems = [
    t("F(x) =", verd),
    fraccio([t(String(numS))], [t(String(denS))], signeS),
    t("·", verd),
    sup("e", expStr, verd),
    t("+ C", verd)
  ];
  return {
    id,
    nivell: "intermig",
    titolNivell: "Integrals · Nivell Intermig",
    integralElements: intElems,
    solucioElements: solElems,
    passos: [
      {
        titol: "1. Identifiquem la derivada de l'exponent",
        explicacio:
          `En derivar l'exponencial multiplicaríem per la derivada de l'exponent (${a}). ` +
          `Per tant, en integrar fem l'operació inversa: dividim per ${a}.`,
        pissarra: [intElems, [t(`Exponent: ${expStr}  →  Derivada: ${a}`)]],
        detall: [t("Factor invers que surt davant:"), fraccio([t(String(numS))], [t(String(denS))], signeS)]
      },
      {
        titol: "2. Escrivim la primitiva exponencial + C",
        explicacio:
          "Mantenim la mateixa exponencial multiplicada per la fracció inversa " +
          "i afegim la constant + C.",
        pissarra: [solElems],
        detall: [t("Resultat:"), ...solElems]
      }
    ]
  };
}

export function generarIntegralIntermig(ultimaId = null) {
  if (ultimaId === null) return intermigPolinomiGrau2(null);
  const generadors = [
    intermigPolinomiGrau2,
    intermigLogaritmeSimple,
    intermigPotenciaDenominador,
    intermigExponencialLineal
  ];
  for (let i = 0; i < 200; i++) {
    const ex = triar(generadors)(ultimaId);
    if (ex) return ex;
  }
  return intermigPolinomiGrau2(null);
}

function dificilLogaritmeCompost(ultimaId) {
  const a = triar([2, 3, 4, 5]);
  const b = triar([1, 2, 3, 5, -1, -2, -4]);
  const k = triar([1, 2, 3, 4, 5, 6]);
  const id = `DIF_LN_COMP:${k}:${a}:${b}`;
  if (id === ultimaId) return null;

  const denStr = b >= 0 ? `${a}x + ${b}` : `${a}x - ${Math.abs(b)}`;
  const intElems = [t("∫"), fraccio([t(String(k))], [t(denStr)]), t("dx")];
  const [numS, denS, signeS] = simplificarFraccioEntera(k, a);
  let solElems;
  if (denS === 1) {
    const coefLn = numS !== 1 ? `${numS}·` : "";
    solElems = [t(`F(x) = ${signeS}${coefLn}ln|${denStr}| + C`, verd)];
  } else {
    solElems = [
      t("F(x) =", verd),
      fraccio([t(String(numS))], [t(String(denS))], signeS),
      t(`· ln|${denStr}| + C`, verd)
    ];
  }
  return {
    id,
    nivell: "dificil",
    titolNivell: "Integrals · Nivell Difícil",
    integralElements: intElems,
    solucioElements: solElems,
    passos: [
      {
        titol: "1. Ajustem la derivada del denominador al numerador",
        explicacio:
          `La derivada del denominador u(x) = ${denStr} és ${a}. ` +
          `Traiem la constant ${k} fora i dividim per ${a} per tenir la forma ∫ (u'/u) dx.`,
        pissarra: [
          intElems,
          [
            t("Coeficient ajustat:"),
            fraccio([t(String(k))], [t(String(a))]),
            t("· ∫"),
            fraccio([t(String(a))], [t(denStr)]),
            t("dx")
          ]
        ],
        detall: [t("Fórmula logarítmica:"), fraccio([t("u'")], [t("u")]), t("→ ln|u|")]
      },
      {
        titol: "2. Simplifiquem la fracció i escrivim ln|ax + b| + C",
        explicacio:
          `Simplifiquem ${k}/${a} si és possible i substituïm la integral pel logaritme ` +
          `neperi del valor absolut del denominador: ln|${denStr}|.`,
        pissarra: [solElems],
        detall: [t("Resultat final:"), ...solElems]
      }
    ]
  };
}

function dificilSubstitucioPotencia(ultimaId) {
  const a = triar([2, 3, 4]);
  const b = triar([1, 2, 3, -1, -2]);
  const n = triar([2, 3, 4]);
  const id = `DIF_SUB_POT:${a}:${b}:${n}`;
  if (id === ultimaId) return null;

  const baseStr = b >= 0 ? `(${a}x + ${b})` : `(${a}x - ${Math.abs(b)})`;
  const nouExp = n + 1;
  const denTotal = a * nouExp;
  const intElems = [t("∫"), sup(baseStr, n), t("dx")];
  const solElems = [
    t("F(x) =", verd),
    fraccio([sup(baseStr, nouExp)], [t(String(denTotal))]),
    t("+ C", verd)
  ];
  return {
    id,
    nivell: "dificil",
    titolNivell: "Integrals · Nivell Difícil",
    integralElements: intElems,
    solucioElements: solElems,
    passos: [
      {
        titol: "1. Apliquem la regla de la potència composta",
        explicacio:
          `Tenim una potència d'exponent ${n} sobre una expressió lineal. ` +
          `Sumem 1 a l'exponent (${n} + 1 = ${nouExp}) i dividim tant pel nou exponent (${nouExp}) ` +
          `com per la derivada interior (${a}).`,
        pissarra: [intElems, [t(`Nou exponent: ${nouExp}  ·  Derivada interior: ${a}`)]],
        detall: [t(`Denominador resultant: ${a} · ${nouExp} = ${denTotal}`)]
      },
      {
        titol: "2. Construïm la fracció amb el superíndex elevat + C",
        explicacio:
          `Posem el binomi elevat a ${nouExp} al numerador i ${denTotal} al denominador, ` +
          "i afegim la constant d'integració + C.",
        pissarra: [solElems],
        detall: [t("Primitiva:"), ...solElems]
      }
    ]
  };
}

function dificilExponencialQuadratica(ultimaId) {
  const a = triar([1, 2, 3]);
  const mult = triar([1, 2, 3]);
  const k = mult * (2 * a);
  const id = `DIF_EXP_QUAD:${k}:${a}`;
  if (id === ultimaId) return null;

  const expTxt = a === 1 ? "x²" : `${a}x²`;
  const intElems = [t(`∫ ${k}x ·`), sup("e", expTxt), t("dx")];
  const coefSol = mult === 1 ? "" : `${mult} · `;
  const solElems = [t(`F(x) = ${coefSol}`, verd), sup("e", expTxt, verd), t("+ C", verd)];
  return {
    id,
    nivell: "dificil",
    titolNivell: "Integrals · Nivell Difícil",
    integralElements: intElems,
    solucioElements: solElems,
    passos: [
      {
        titol: "1. Comprovem la derivada de l'exponent",
        explicacio:
          `L'exponent és u = ${expTxt}, i la seva derivada és u' = ${2 * a}x. ` +
          `Al davant tenim ${k}x, que és exactament ${mult} vegades la derivada de l'exponent.`,
        pissarra: [intElems, [t(`Derivada exponent: ${2 * a}x  |  Factor sobrant: ${k} ÷ ${2 * a} = ${mult}`)]],
        detall: [t("Regla composta: ∫ u' · e^u dx = e^u + C")]
      },
      {
        titol: "2. Escrivim la primitiva exponencial + C",
        explicacio:
          "Un cop identificada l'estructura u' · e^u, la integral és directa: " +
          "la mateixa exponencial multiplicada pel factor constant i + C.",
        pissarra: [solElems],
        detall: [t("Resultat final:"), ...solElems]
      }
    ]
  };
}

function dificilDivisioPolinomica(ultimaId) {
  const a = triar([2, 4, 6]);
  const b = triar([3, 5, -2, -4]);
  const c = triar([2, 3, 5, -3]);
  const id = `DIF_DIV_X:${a}:${b}:${c}`;
  if (id === ultimaId) return null;

  const intElems = [t("∫"), fraccio(polinomiElements([a, b, c]), [t("x")]), t("dx")];
  const signeLn = c > 0 ? "+ " : "- ";
  const solElems = [
    t("F(x) =", verd),
    ...termeIntegralPotencia(a, 1, true, "verd"),
    ...termeIntegralPotencia(b, 0, false, "verd"),
    t(`${signeLn}${Math.abs(c)}·ln|x|`, verd),
    t("+ C", verd)
  ];
  return {
    id,
    nivell: "dificil",
    titolNivell: "Integrals · Nivell Difícil",
    integralElements: intElems,
    solucioElements: solElems,
    passos: [
      {
        titol: "1. Descomponem la fracció dividint cada terme entre x",
        explicacio:
          "Abans d'integrar un quocient amb un monomi al denominador, separem la fracció " +
          "en tres sumands senzills dividint cada terme del numerador per x.",
        pissarra: [
          intElems,
          [
            t("= ∫ ("),
            ...polinomiElements([a, b]),
            t(c > 0 ? "+ " : "- "),
            fraccio([t(String(Math.abs(c)))], [t("x")]),
            t(") dx")
          ]
        ],
        detall: [t("Ara tenim dos termes polinòmics i una fracció logarítmica.")]
      },
      {
        titol: "2. Integrem cada sumand i afegim + C",
        explicacio:
          `Integrem ${a}x (donant ${Math.floor(a / 2)}x²), la constant ${b} (donant ${b}x) ` +
          `i el terme fraccional amb x al denominador (donant ${c}·ln|x|).`,
        pissarra: [solElems],
        detall: [t("Primitiva completa:"), ...solElems]
      }
    ]
  };
}

export function generarIntegralDificil(ultimaId = null) {
  if (ultimaId === null) return dificilLogaritmeCompost(null);
  const generadors = [
    dificilLogaritmeCompost,
    dificilSubstitucioPotencia,
    dificilExponencialQuadratica,
    dificilDivisioPolinomica
  ];
  for (let i = 0; i < 200; i++) {
    const ex = triar(generadors)(ultimaId);
    if (ex) return ex;
  }
  return dificilLogaritmeCompost(null);
}

const GENERADORS = {
  facil: generarIntegralFacil,
  intermig: generarIntegralIntermig,
  dificil: generarIntegralDificil
};

function elementsHtml(elements) {
  return elements
    .map((el) => {
      const cls = el.color === "verd" ? " int-verd" : "";
      if (el.tipus === "fraccio") {
        const signe = el.signe ? `<span class="int-t">${escapeHtml(el.signe)}</span>` : "";
        return `${signe}<span class="int-frac${cls}"><span class="int-frac-num">${elementsHtml(el.num)}</span><span class="int-frac-den">${elementsHtml(el.den)}</span></span>`;
      }
      if (el.tipus === "superindex") {
        return `<span class="int-t${cls}">${escapeHtml(el.base)}<sup class="int-sup">${escapeHtml(el.exp)}</sup></span>`;
      }
      return `<span class="int-t${cls}">${escapeHtml(el.text)}</span>`;
    })
    .join("");
}

const liniaHtml = (elements, classe = "") => `<div class="int-linia ${classe}">${elementsHtml(elements)}</div>`;

export function muntarIntegrals(context, contenidor) {
  const nivell = context && context.opcio && GENERADORS[context.opcio.id] ? context.opcio.id : "facil";
  const generar = GENERADORS[nivell];
  let exercici = generar();
  let pasActual = 0;

  const { btnPas, btnNou } = muntarEinesCapcalera();

  contenidor.innerHTML = `
    <section class="panell-sumes-portades" aria-label="Integrals pas a pas">
      <div id="int-contingut-dinamic" class="sumes-contingut-dinamic"></div>
    </section>
  `;
  const zona = contenidor.querySelector("#int-contingut-dinamic");

  const renderitzar = () => {
    const passos = exercici.passos;
    const total = passos.length;
    const completat = pasActual >= total;
    const pas = pasActual > 0 ? passos[pasActual - 1] : null;

    btnPas.disabled = completat;
    btnPas.textContent = completat ? "Completat" : "Següent pas";

    let pissarra;
    if (!pas) {
      pissarra = liniaHtml(exercici.integralElements, "int-destacat");
    } else {
      pissarra = pas.pissarra
        .map((linia) => {
          const primer = linia[0] || {};
          const cls = primer.color === "verd" ? "int-linia-verd" : primer.destacat ? "int-linia-blau" : "";
          return liniaHtml(linia, `${cls} ${primer.destacat ? "int-destacat" : ""}`);
        })
        .join("");
    }

    let explicacio;
    if (!pas) {
      explicacio = `
        <p class="op-explicacio-text int-titol-pas">Comencem!</p>
        <p class="op-explicacio-text op-suau-text" role="status" aria-live="polite">Observa la integral que volem resoldre. Prem «Pas següent» (o la barra espaiadora) per veure el procés pas a pas amb les regles d'integració i la primitiva F(x) + C.</p>`;
    } else {
      explicacio = `
        <p class="op-explicacio-text int-titol-pas">${escapeHtml(pas.titol)}</p>
        <p class="op-explicacio-text" role="status" aria-live="polite">${escapeHtml(pas.explicacio)}</p>
        <div class="int-nota">${elementsHtml(pas.detall)}</div>`;
    }
    if (completat) {
      explicacio += `<div class="int-final">${elementsHtml([t("Completat!"), ...exercici.solucioElements])}</div>`;
    }

    zona.innerHTML = `
      <div class="op-targeta">
        ${completat ? confetiHtml() : ""}
        <div class="op-targeta-capcalera">
          <span class="op-targeta-titol int-titol">Integra: ${elementsHtml(exercici.integralElements)}</span>
          <span class="op-targeta-pas ${completat ? "es-completat" : ""}">Pas ${pasActual} de ${total}</span>
        </div>
        <div class="op-targeta-cos">
          <div class="op-columna-operacio int-columna">
            <div class="int-nivell">${escapeHtml(exercici.titolNivell)}</div>
            <div class="int-pissarra">
              <div class="int-pissarra-titol">Resolució gràfica pas a pas:</div>
              ${pissarra}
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
    exercici = generar(exercici.id);
    pasActual = 0;
    renderitzar();
  };

  btnPas.addEventListener("click", ferPas);
  btnNou.addEventListener("click", ferNou);
  vincularTeclat(zona, ferPas, ferNou);
  renderitzar();
}
