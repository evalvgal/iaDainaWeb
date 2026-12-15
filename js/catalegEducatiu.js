/**
 * Catàleg curricular d'iaDaina (v0.1.0-Alpha.1).
 */
export const OPERACIONS_DISPONIBLES = [
  { id: "sumes", nom: "Sumes" },
  { id: "restes", nom: "Restes" },
  { id: "multiplicacions", nom: "Multiplicacions" },
  { id: "divisions", nom: "Divisions" }
];

export const DENOMINADORS_DISPONIBLES = [
  { id: "igual", nom: "Igual" },
  { id: "diferent", nom: "Diferent" }
];

export const XIFRES_DISPONIBLES = [
  { id: "1", nom: "1 xifra" },
  { id: "2", nom: "2 xifres" },
  { id: "3", nom: "3 xifres" }
];

export const LECTOESCRIPTURA_OPCIONS = [
  { id: "nombres", nom: "Nombres" },
  { id: "lletres", nom: "Lletres" }
];

export const LECTOESCRIPTURA_CAIXA = [
  { id: "majuscules", nom: "Majúscules" },
  { id: "minuscules", nom: "Minúscules" }
];

export const ACCENTUACIO_MODES = [
  { id: "normes", nom: "Normes d'Accent" },
  { id: "joc", nom: "Mode Joc (Pràctica)" }
];

export const NOMBRES_0_A_9 = Array.from({ length: 10 }, (_, i) => ({
  id: String(i),
  nom: String(i),
  simbol: String(i)
}));

export const LLETRES_A_Z_MAJUSCULES = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ", (lletra) => ({
  id: lletra,
  nom: lletra,
  simbol: lletra
}));

export const LLETRES_A_Z_MINUSCULES = Array.from("abcdefghijklmnopqrstuvwxyz", (lletra) => ({
  id: lletra,
  nom: lletra,
  simbol: lletra
}));

export const CATALEG_EDUCATIU = {
  infantil: {
    id: "infantil",
    nom: "Infantil (I3-I5)",
    teMateries: false,
    exercicis: [
      { id: "dibuix-animat", nom: "Dibuix animat", demoTipus: "dibuix" },
      { id: "lectoescriptura", nom: "Lectoescriptura", demoTipus: "lectoescriptura", teLectoescriptura: true }
    ]
  },

  primaria: {
    id: "primaria",
    nom: "Primària",
    teMateries: true,
    materies: {
      llengua: {
        id: "llengua",
        nom: "Llengua Catalana",
        exercicis: [
          { id: "accentuacio-paraules", nom: "Accentuació de paraules", demoTipus: "accentuacio", teAccentuacio: true },
          { id: "accents-diacritics", nom: "Accents diacrítics", demoTipus: "diacritics" },
          { id: "diftongs-hiats", nom: "Diftongs i hiats", demoTipus: "diftongs-hiats" },
          { id: "regla-duc", nom: "Regla del DUC", demoTipus: "regla-duc" }
        ]
      },
      matematiques: {
        id: "matematiques",
        nom: "Matemàtiques",
        exercicis: [
          { id: "concepte-udc", nom: "Concepte UDC (Unitats, Desenes i Centenes)", demoTipus: "concepte-udc" },
          { id: "factors-primers", nom: "Descomposició en factors primers", demoTipus: "factors-primers" },
          { id: "mcm-mcd", nom: "Mínim Comú Múltiple (m.c.m.) i Màxim Comú Divisor (M.C.D.)", demoTipus: "mcm-mcd" },
          { id: "operacions-nombres", nom: "Operacions amb nombres", demoTipus: null, teOperacions: true },
          { id: "operacions-fraccions", nom: "Operacions amb fraccions", demoTipus: null, teOperacions: true, teDenominadorEnSumaResta: true }
        ]
      }
    }
  },

  eso: {
    id: "eso",
    nom: "ESO",
    teMateries: true,
    materies: {
      llengua: {
        id: "llengua",
        nom: "Llengua Catalana",
        exercicis: [
          {
            id: "analisi-sintactica",
            nom: "Anàlisi sintàctica (Arbre sintàctic descendent)",
            demoTipus: null,
            demoBase: "eso-analisi-sintactica",
            opcio: {
              etiqueta: "4. Nivell",
              placeholder: "-- Selecciona el nivell --",
              opcions: [
                { id: "facil", nom: "Fàcil" },
                { id: "dificil", nom: "Difícil" }
              ]
            }
          }
        ]
      },
      matematiques: {
        id: "matematiques",
        nom: "Matemàtiques",
        exercicis: [
          {
            id: "equacions-1r-2n",
            nom: "Equacions de 1r i 2n grau",
            demoTipus: null,
            demoBase: "eso-equacions",
            opcio: {
              etiqueta: "4. Grau",
              placeholder: "-- Selecciona el grau --",
              opcions: [
                { id: "1r", nom: "1r" },
                { id: "2n", nom: "2n" }
              ]
            }
          },
          {
            id: "operacions-polinomis",
            nom: "Operacions amb polinomis",
            demoTipus: null,
            demoBase: "eso-polinomis",
            opcio: {
              etiqueta: "4. Operacions",
              placeholder: "-- Selecciona l'operació --",
              opcions: [
                { id: "sumes", nom: "Sumes" },
                { id: "restes", nom: "Restes" },
                { id: "multiplicacions", nom: "Multiplicacions" },
                { id: "divisions", nom: "Divisions" }
              ]
            }
          },
          {
            id: "sistemes-equacions",
            nom: "Sistemes d'equacions lineals (2 incògnites)",
            demoTipus: null,
            demoBase: "eso-sistemes",
            opcio: {
              etiqueta: "4. Mètodes",
              placeholder: "-- Selecciona el mètode --",
              opcions: [
                { id: "substitucio", nom: "Substitució" },
                { id: "igualacio", nom: "Igualació" },
                { id: "reduccio", nom: "Reducció" }
              ]
            }
          }
        ]
      }
    }
  },

  batxillerat: {
    id: "batxillerat",
    nom: "Batxillerat",
    teMateries: true,
    materies: {
      matematiques: {
        id: "matematiques",
        nom: "Matemàtiques",
        exercicis: [
          {
            id: "derivades",
            nom: "Derivades pas a pas",
            demoTipus: null,
            demoBase: "batx-derivades",
            opcio: {
              etiqueta: "4. Nivell",
              placeholder: "-- Selecciona el nivell --",
              opcions: [
                { id: "facil", nom: "Fàcil" },
                { id: "intermig", nom: "Intermig" },
                { id: "dificil", nom: "Difícil" }
              ]
            }
          },
          {
            id: "integrals",
            nom: "Integrals pas a pas",
            demoTipus: null,
            demoBase: "batx-integrals",
            opcio: {
              etiqueta: "4. Nivell",
              placeholder: "-- Selecciona el nivell --",
              opcions: [
                { id: "facil", nom: "Fàcil" },
                { id: "intermig", nom: "Intermig" },
                { id: "dificil", nom: "Difícil" }
              ]
            }
          }
        ]
      }
    }
  }
};
