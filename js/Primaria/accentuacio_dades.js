/**
 * Dades de les normes d'accentuació (sense dependències del DOM), compartides
 * entre l'activitat d'Accentuació i el selector de normes de la barra superior.
 */

export const NORMES_ACCENTUACIO = [
  {
    tipus: "Paraules Agudes",
    norma: "S'accentuen si acaben en vocal, vocal + 's', 'en' o 'in'.",
    exemples: [
      { paraula: "català", silabes: ["ca", "ta", "là"], accentuada: true, raquel: "Acaba en vocal (a)." },
      { paraula: "excursió", silabes: ["ex", "cur", "si", "ó"], accentuada: true, raquel: "Acaba en vocal (ó) (en aquest cas s'accentua)." },
      { paraula: "també", silabes: ["tam", "bé"], accentuada: true, raquel: "Acaba en vocal (é)." },
      { paraula: "camió", silabes: ["ca", "mi", "ó"], accentuada: true, raquel: "Acaba en vocal (ó)." },
      { paraula: "paper", silabes: ["pa", "per"], accentuada: false, raquel: "És aguda però acaba en 'r' (no vocal, ni -s, ni -en/-in)." },
      { paraula: "parlar", silabes: ["par", "lar"], accentuada: false, raquel: "És aguda però acaba en 'r'." }
    ]
  },
  {
    tipus: "Paraules Planes",
    norma: "S'accentuen si NO acaben en vocal, vocal + 's', 'en' o 'in'.",
    exemples: [
      { paraula: "llapis", silabes: ["lla", "pis"], accentuada: true, raquel: "És plana i acaba en 's' precedida de consonant (no vocal)." },
      { paraula: "arbre", silabes: ["ar", "bre"], accentuada: false, raquel: "És plana i acaba en vocal ('e'), per tant no porta accent." },
      { paraula: "fàcil", silabes: ["fà", "cil"], accentuada: true, raquel: "És plana i acaba en consonant ('l')." },
      { paraula: "taula", silabes: ["tau", "la"], accentuada: false, raquel: "És plana i acaba en vocal (a)." },
      { paraula: "cotxe", silabes: ["cot", "xe"], accentuada: false, raquel: "És plana i acaba en vocal (e)." }
    ]
  },
  {
    tipus: "Paraules Esdrúixoles",
    norma: "S'accentuen SEMPRE (totes porten accent tònic a l'avantpenúltima síl·laba).",
    exemples: [
      { paraula: "música", silabes: ["mú", "si", "ca"], accentuada: true, raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
      { paraula: "pàgina", silabes: ["pà", "gi", "na"], accentuada: true, raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
      { paraula: "brúixola", silabes: ["brúi", "xo", "la"], accentuada: true, raquel: "Totes les paraules esdrúixoles s'accentuen sempre." },
      { paraula: "telèfon", silabes: ["te", "lè", "fon"], accentuada: true, raquel: "Atenció: telèfon porta accent perquè és esdrúixola." }
    ]
  }
];
