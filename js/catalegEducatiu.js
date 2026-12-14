/**
 * Catàleg curricular d'iaDaina (v0.1.0-Alpha.1).
 */
export const OPERACIONS_DISPONIBLES = [
  {
    id: "sumes",
    nom: "Sumes",
    detallNombres: "Suma vertical columna per columna amb càlcul i animació de portades.",
    detallFraccions: "Suma de fraccions amb denominador igual o diferent (via m.c.m.) i reducció per M.C.D."
  },
  {
    id: "restes",
    nom: "Restes",
    detallNombres: "Resta vertical pel mètode de compensació amb pas visual de la portada.",
    detallFraccions: "Resta de fraccions amb denominador igual o diferent (garantint fracció 1a > 2a) i reducció per M.C.D."
  },
  {
    id: "multiplicacions",
    nom: "Multiplicacions",
    detallNombres: "Multiplicació vertical amb 1, 2 o 3 xifres al multiplicador, portades i productes parcials.",
    detallFraccions: "Multiplicació en línia (numerador per numerador i denominador per denominador) amb simplificació final."
  },
  {
    id: "divisions",
    nom: "Divisions",
    detallNombres: "Divisió amb caixa pas a pas (1, 2 o 3 xifres al divisor) amb residu i prova final.",
    detallFraccions: "Divisió en creu (numerador 1r × denominador 2n i denominador 1r × numerador 2n) amb reducció per M.C.D."
  }
];

export const DENOMINADORS_DISPONIBLES = [
  {
    id: "igual",
    nom: "Igual",
    descripcio: "Es manté el mateix denominador i s'operen directament els numeradors abans de simplificar per M.C.D."
  },
  {
    id: "diferent",
    nom: "Diferent",
    descripcio: "Es calcula el mínim comú múltiple (m.c.m.) dels denominadors per obtenir fraccions equivalents i operar."
  }
];

export const CATALEG_EDUCATIU = {
  infantil: {
    id: "infantil",
    nom: "Infantil (I3-I5)",
    descripcio: "Dibuix animat i primers traços de lectoescriptura tàctil.",
    teMateries: false,
    exercicis: [
      {
        id: "dibuix-animat",
        nom: "Dibuix animat",
        resum: "Dibuix lliure amb animació procedimental: reconeix traços (onades, personatges caminant, figures) i hi afegeix partícules.",
        modalitats: ["Traç lliure amb colors i goma", "Detecció d'onades i personatges caminants", "Desfer (Ctrl+Z) i Refer (Ctrl+Y)"],
        dreceres: ["Ctrl + Z: Desfà l'últim traç", "Ctrl + Y: Refà el traç desfet", "F11: Pantalla completa"],
        demoTipus: "dibuix"
      },
      {
        id: "lectoescriptura",
        nom: "Lectoescriptura",
        resum: "Pràctica guiada de nombres (0-9) i lletres (majúscules i minúscules): mostra primer l'animació del traç i després l'infant el ressegueix.",
        modalitats: ["Nombres del 0 al 9", "Lletres majúscules i minúscules", "Mode demostració + resseguiment tàctil"],
        dreceres: ["Lletra/Número: Escriu l'element", "Intro: Inicia l'animació guiada", "Retrocés: Esborra"],
        demoTipus: "fitxa"
      }
    ]
  },

  primaria: {
    id: "primaria",
    nom: "Primària",
    descripcio: "Llengua Catalana i Matemàtiques pas a pas amb suport visual.",
    teMateries: true,
    materies: {
      llengua: {
        id: "llengua",
        nom: "Llengua Catalana",
        exercicis: [
          {
            id: "accentuacio-paraules",
            nom: "Accentuació de paraules",
            resum: "Consulta visual de les normes (agudes, planes i esdrúixoles separades per síl·labes) i Mode Joc per deduir si porta accent.",
            modalitats: ["Normes d'accentuació", "Mode Joc de pràctica"],
            dreceres: ["Fletxes ← / →: Norma anterior o següent"],
            demoTipus: "fitxa"
          },
          {
            id: "accents-diacritics",
            nom: "Accents diacrítics",
            resum: "Repàs dels 15 parells d'accents diacrítics en català (bé/be, mà/ma, més/mes, què/que...) amb targetes duals comparatives.",
            modalitats: ["15 parells comparatius", "Categoria gramatical i exemples en frase"],
            dreceres: ["Fletxes ← / →: Parell anterior o següent"],
            demoTipus: "diacritics"
          },
          {
            id: "diftongs-hiats",
            nom: "Diftongs i hiats",
            resum: "Teoria de diftongs creixents/decreixents i hiats, i zona pràctica per classificar la paraula i separar-la per síl·labes.",
            modalitats: ["Teoria de diftongs", "Teoria d'hiats", "Zona d'exercicis pràctics"],
            dreceres: ["Intro: Valida la resposta i passa a la següent"],
            demoTipus: "fitxa"
          },
          {
            id: "regla-duc",
            nom: "Regla del DUC",
            resum: "Regla mnemotècnica DUC (Desenes, Unitats, Centenes) que revela progressivament les xifres i com s'escriu el nombre en català.",
            modalitats: ["Descoberta pas a pas (D - U - C)", "Escriptura normativa amb guionets"],
            dreceres: ["Espai / Intro: Avança al pas següent", "N / →: Genera un nombre nou"],
            demoTipus: "duc"
          }
        ]
      },
      matematiques: {
        id: "matematiques",
        nom: "Matemàtiques",
        exercicis: [
          {
            id: "concepte-udc",
            nom: "Concepte UDC (Unitats, Desenes i Centenes)",
            resum: "Visualització interactiva amb blocs de base 10 per entendre el valor posicional de cada xifra.",
            modalitats: ["Blocs de centenes, desenes i unitats", "Equivalències progressives"],
            dreceres: ["Espai / Intro: Avança al pas següent o nombre nou"],
            demoTipus: "fitxa"
          },
          {
            id: "factors-primers",
            nom: "Descomposició en factors primers",
            resum: "Taula de nombres primers fins al 1000 i descomposició pas a pas amb el mètode de la ratlla vertical.",
            modalitats: ["Teoria i primers de l'1 al 1000", "Exercicis resolts pas a pas"],
            dreceres: ["Espai / Intro: Pas següent", "N: Nou exercici"],
            demoTipus: "fitxa"
          },
          {
            id: "mcm-mcd",
            nom: "Mínim Comú Múltiple (m.c.m.) i Màxim Comú Divisor (M.C.D.)",
            resum: "Factorització simultània amb ratlla vertical i selecció guiada dels factors comuns i no comuns.",
            modalitats: ["Teoria amb exemples", "Càlcul pas a pas de m.c.m. i M.C.D."],
            dreceres: ["Espai / Intro: Pas següent", "N: Nou exercici"],
            demoTipus: "fitxa"
          },
          {
            id: "operacions-nombres",
            nom: "Operacions amb nombres",
            resum: "Càlcul vertical columna per columna amb animació de portades, compensació i divisió amb caixa i prova final.",
            modalitats: ["Sumes amb portades", "Restes amb portades", "Multiplicacions (1, 2 o 3 xifres)", "Divisions pas a pas (1, 2 o 3 xifres)"],
            dreceres: ["Espai / Intro: Pas següent", "N: Nou exercici"],
            demoTipus: "fitxa",
            teOperacions: true
          },
          {
            id: "operacions-fraccions",
            nom: "Operacions amb fraccions",
            resum: "Sumes, restes, multiplicacions i divisions de fraccions amb càlcul de m.c.m. i reducció final al màxim per M.C.D.",
            modalitats: ["Sumes i restes (mateix o diferent denominador)", "Multiplicacions i divisions en creu", "Reducció irreductible"],
            dreceres: ["Espai / Intro: Pas següent", "N: Nou exercici"],
            demoTipus: "fitxa",
            teOperacions: true,
            teDenominadorEnSumaResta: true
          }
        ]
      }
    }
  },

  eso: {
    id: "eso",
    nom: "ESO",
    descripcio: "Sintaxi descendent en català i àlgebra pas a pas.",
    teMateries: true,
    materies: {
      llengua: {
        id: "llengua",
        nom: "Llengua Catalana",
        exercicis: [
          {
            id: "analisi-sintactica",
            nom: "Anàlisi sintàctica (Arbre sintàctic descendent)",
            resum: "Construcció guiada de l'arbre sintàctic: categories morfològiques, sintagmes, complements, Subjecte, Predicat i node O.",
            modalitats: ["Nivell fàcil (Oracions simples)", "Nivell difícil (Complements circumstancials)"],
            dreceres: ["1 / 2: Nivell fàcil o difícil", "Espai / Intro: Pas següent", "N: Nova frase"],
            demoTipus: "fitxa"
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
            resum: "Aïllament pas a pas de la incògnita i aplicació de la fórmula general amb fraccions verticals i discriminant.",
            modalitats: ["Equacions de 1r grau", "Equacions de 2n grau (x₁ i x₂)"],
            dreceres: ["Espai / Intro: Pas següent", "N: Nova equació"],
            demoTipus: "fitxa"
          },
          {
            id: "operacions-polinomis",
            nom: "Operacions amb polinomis",
            resum: "Sumes, restes, multiplicacions alineades per grau i divisions tant pel mètode tradicional de caixa com per Ruffini.",
            modalitats: ["Sumes i restes", "Multiplicacions", "Divisió tradicional i Regla de Ruffini"],
            dreceres: ["1 / 2 / 3 / 4: Tria operació", "Espai / Intro: Pas següent", "N: Nou exercici"],
            demoTipus: "fitxa"
          },
          {
            id: "sistemes-equacions",
            nom: "Sistemes d'equacions lineals (2 incògnites)",
            resum: "Resolució d'un mateix sistema (x, y) comparant substitució, igualació i reducció amb explicació detallada.",
            modalitats: ["Mètode de substitució", "Mètode d'igualació", "Mètode de reducció"],
            dreceres: ["1 / 2 / 3: Canvia el mètode", "Espai / Intro: Pas següent", "N: Nou sistema"],
            demoTipus: "fitxa"
          }
        ]
      }
    }
  },

  batxillerat: {
    id: "batxillerat",
    nom: "Batxillerat",
    descripcio: "Càlcul infinitesimal: derivades i integrals indefinides pas a pas.",
    teMateries: true,
    materies: {
      matematiques: {
        id: "matematiques",
        nom: "Matemàtiques",
        exercicis: [
          {
            id: "derivades",
            nom: "Derivades pas a pas",
            resum: "Derivació guiada des de potències bàsiques fins a la regla de la cadena, quocients, arrels i exponencials.",
            modalitats: ["Nivell fàcil", "Nivell intermig", "Nivell difícil (Regla de la cadena)"],
            dreceres: ["1 / 2 / 3: Nivell de dificultat", "Espai / Intro: Pas següent", "N: Nova funció"],
            demoTipus: "fitxa"
          },
          {
            id: "integrals",
            nom: "Integrals pas a pas",
            resum: "Càlcul d'integrals indefinides amb simplificació de fraccions, logaritmes neperians i constant d'integració (+ C).",
            modalitats: ["Nivell fàcil", "Nivell intermig", "Nivell difícil (Substitucions i logaritmes)"],
            dreceres: ["1 / 2 / 3: Nivell de dificultat", "Espai / Intro: Pas següent", "N: Nova integral"],
            demoTipus: "fitxa"
          }
        ]
      }
    }
  }
};
