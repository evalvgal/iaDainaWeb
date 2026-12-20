# 🎓 iaDainaWeb ✨

Recurs educatiu web interactiu estructurat per **estructura** (`index.html`, `css/`, `js/`) i **funcionalitat** (catàleg curricular, navegació en cascada, renderitzat de vistes i simuladors).

[![Versió](https://img.shields.io/github/v/release/evalvgal/iaDainaWeb?include_prereleases&label=versi%C3%B3)](https://github.com/evalvgal/iaDainaWeb/releases)

La versió de l'aplicació es defineix **només** a [`js/versio.js`](js/versio.js) (vegeu «Com canviar la versió» més avall); el peu de pàgina l'agafa d'allà automàticament. L'insígnia de dalt es genera sola a partir de l'última *release* de GitHub.

Autora: **Eva Valverde Galcerán**

## 🚀 Característiques principals

* **Navegació en cascada des de la barra superior:**

  1. **Etapa educativa:** Infantil (I3-I5), Primària, ESO i Batxillerat.

  2. **Matèria / Àmbit:** visible per a les etapes amb matèries. Si s'escull **Infantil (I3-I5)**, el selector de matèria s'amaga automàticament i es pot triar directament l'exercici.

  3. **Exercici / Activitat:** llista d'activitats associades a l'etapa o matèria escollida.

  4. **Operacions** *(condicional)*: apareix quan l'exercici seleccionat és **Operacions amb nombres** o **Operacions amb fraccions**, amb les opcions **Sumes**, **Restes**, **Multiplicacions** i **Divisions**.

  5. **Nivell / Grau / Operacions / Mètodes** *(condicional, ESO i Batxillerat)*: **Nivell** (Fàcil i Difícil) a l'Anàlisi sintàctica; **Grau** (1r i 2n) a les Equacions; **Operacions** (Sumes, Restes, Multiplicacions i Divisions) als Polinomis; **Mètodes** (Substitució, Igualació i Reducció) als Sistemes; **Nivell** (Fàcil, Intermig i Difícil) a Derivades i Integrals.

  6. **Denominador** *(condicional)*: apareix en **Operacions amb fraccions** quan l'operació és **Sumes** o **Restes**, amb les opcions **Igual** i **Diferent**.

  7. **Nombre de xifres** *(condicional)*: apareix en **Operacions amb nombres** quan l'operació és **Multiplicacions** o **Divisions**, amb les opcions **1 xifra**, **2 xifres** i **3 xifres**.

* **Activitat «Paraules» d'Infantil (I3-I5):** surt una imatge aleatòria i, a sota, tantes ratlles com lletres té la paraula; les lletres apareixen desordenades i cal tocar-les en l'ordre correcte perquè la paraula quedi bé. Tocar una lletra ja col·locada la torna al banc. La capçalera hi afegeix els botons **Paraula nova** (imatge i paraula noves) i **Comprovar paraula** (comprova si és correcta); també admet teclat (lletres, **Retrocés** per esborrar i **Intro** per comprovar).

* **Activitats pas a pas amb dreceres de teclat:** les activitats de nombres, fraccions, ESO i Batxillerat es mostren en un sol requadre (operació a l'esquerra, explicació a la dreta). **Intro** o **Espai** avança al pas següent i **N** genera un exercici nou.

* **Seleccionables en una sola línia i escalat progressiu:** els desplegables romanen en una fila horitzontal i redueixen mides a mesura que n'apareixen més.

* **Detecció automàtica de resolució i orientació:** adapta l'escala i la distribució segons l'amplada, l'alçada, la densitat de píxels (`devicePixelRatio`) i l'orientació del dispositiu.

* **Control de pantalla completa i reinici ràpid:** actualitza el botó de pantalla completa segons l'estat real i permet reiniciar la selecció en un clic.

* **Peu de pàgina fix (`footer`):** mantingut a la part inferior de la pantalla amb la versió i l'estat de pantalla detectat.

## 🗂️ Estructura del projecte

```text
iaDainaWeb/
├── index.html                   # Estructura semàntica, favicon (🎓), capçalera de controls i peu fix
├── .gitattributes               # Finals de línia LF a tot el projecte
├── .github/workflows/build.yml  # Genera la release (ZIP + resum de canvis) en pujar una etiqueta v*
├── css/
│   ├── base.css                 # Variables CSS, escalat fluid per perfil de pantalla, botons i footer fix
│   ├── navegacio.css            # Barra superior, desplegables en una línia i adaptació responsiva
│   ├── eines_comunes.css        # Botons «Següent pas / Nou exercici» i confeti compartits
│   ├── Infantil/                # Estils d'Infantil
│   │   ├── activitats.css       # Eines i fitxes d'Infantil (dibuix animat i lectoescriptura)
│   │   └── paraules.css         # Activitat «Paraules»: imatge, ratlles i lletres
│   ├── Primaria/                # Estils de Primària
│   │   ├── accentuacio.css      # Accentuació de paraules
│   │   ├── diacritics.css       # Accents diacrítics
│   │   ├── diftongs_hiats.css   # Diftongs i hiats
│   │   ├── duc.css              # Regla del DUC
│   │   ├── concepte_udc.css     # Concepte UDC
│   │   ├── factors_primers.css  # Descomposició en factors primers
│   │   ├── mcm_mcd.css          # m.c.m. i M.C.D.
│   │   ├── sumes_portades.css   # Sumes amb portades
│   │   ├── restes_portades.css  # Restes amb portades
│   │   └── operacions_nombres_fraccions.css # Multiplicacions, divisions i fraccions (graella d'operacions)
│   ├── ESO/                     # Estils d'ESO
│   │   ├── analisi_sintactica.css # Anàlisi sintàctica
│   │   ├── equacions.css        # Equacions de 1r i 2n grau
│   │   ├── polinomis.css        # Operacions amb polinomis
│   │   └── sistemes.css         # Sistemes d'equacions lineals
│   └── Batxillerat/             # Estils de Batxillerat
│       ├── derivades.css        # Derivades pas a pas
│       └── integrals.css        # Integrals pas a pas
└── js/
    ├── versio.js                # ÚNIC lloc on es defineix la versió (VERSIO) i l'autoria del peu de pàgina
    ├── app.js                   # Punt d'entrada, versió al peu, detecció de resolució i pantalla completa
    ├── catalegEducatiu.js       # Dades curriculars i resolució de quina activitat toca (`resoldreDemoTipus`)
    ├── gestorNavegacio.js       # Estat i dependències entre els desplegables (inclòs el flux d'Infantil)
    ├── renderitzador.js         # Registre `demoTipus → activitat` i muntatge de l'activitat triada
    ├── activitats.js            # Punt únic d'importació dels mòduls d'activitats (barrel per etapa)
    ├── utilitats_activitats.js  # Utilitats compartides: neteja de capçalera, botons, teclat, graella, confeti
    ├── Infantil/                # Activitats d'Infantil (I3-I5)
    │   ├── simuladors.js        # Pissarra tàctil amb Pointer Events
    │   ├── lectoescriptura.js   # Lectoescriptura
    │   ├── paraules.js          # Activitat «Paraules»: reconèixer imatges i ordenar lletres
    │   └── paraules_dades.js    # Banc de paraules amb il·lustracions SVG
    ├── Primaria/                # Activitats de Primària
    │   ├── accentuacio.js       # Accentuació de paraules
    │   ├── accentuacio_dades.js # Normes d'accentuació (dades compartides amb el selector de normes)
    │   ├── diacritics.js        # Accents diacrítics
    │   ├── diftongs_hiats.js    # Diftongs i hiats
    │   ├── duc.js               # Regla del DUC
    │   ├── concepteUDC.js       # Concepte UDC
    │   ├── factors_primers.js   # Descomposició en factors primers
    │   ├── mcm_mcd.js           # m.c.m. i M.C.D.
    │   ├── sumes_portades.js    # Sumes amb portades
    │   ├── restes_portades.js   # Restes amb portades
    │   ├── multiplicacions.js   # Multiplicacions amb portades, 1-3 xifres
    │   ├── divisions.js         # Divisions pas a pas amb prova, 1-3 xifres
    │   └── fraccions.js         # Suma, resta, multiplicació i divisió de fraccions
    ├── ESO/                     # Activitats d'ESO
    │   ├── eso_analisi_sintactica.js # Anàlisi sintàctica, nivells Fàcil i Difícil
    │   ├── eso_equacions.js     # Equacions de 1r i 2n grau
    │   ├── eso_polinomis.js     # Sumes, restes, multiplicacions i divisions de polinomis
    │   └── eso_sistemes.js      # Sistemes pels mètodes de substitució, igualació i reducció
    └── Batxillerat/             # Activitats de Batxillerat
        ├── batx_derivades.js    # Derivades pas a pas, tres nivells
        └── batx_integrals.js    # Integrals pas a pas, tres nivells
```

### 🧩 Separació per responsabilitats

* **Estructura (`index.html`):** defineix l'esquelet del document, els contenidors dels selectors, l'àrea principal (`#zona-principal`) i el `<footer>`. El text de la versió del peu s'omple des de JavaScript.

* **Presentació (`css/`):** organitzat per etapes. A l'arrel de la carpeta hi ha els estils globals: el `footer` i l'escalat (`base.css`), la barra de selecció superior (`navegacio.css`) i les eines compartides entre activitats (`eines_comunes.css`). Cada etapa té la seva subcarpeta (`Infantil/`, `Primaria/`, `ESO/` i `Batxillerat/`) amb un full d'estils propi per a cada activitat, mirant l'organització de `js/`. L'ordre dels `<link>` de l'`index.html` és el de la cascada original; convé no alterar-lo.

* **Funcionalitat (`js/`):**
  * **Dades:** `catalegEducatiu.js` (etapes, matèries, exercicis, opcions i la funció que decideix quina activitat toca).
  * **Navegació:** `gestorNavegacio.js` només gestiona els desplegables i construeix el *context* de la selecció; no coneix les activitats.
  * **Muntatge:** `renderitzador.js` té un registre únic `demoTipus → funció de muntatge` i, abans de muntar res, crida la neteja genèrica de la capçalera (`netejarEinesCapcalera`), de manera que les activitats no necessiten cap funció de neteja pròpia.
  * **Activitats:** un mòdul per activitat (model de càlcul i vista), organitzats per etapa (`Infantil/`, `Primaria/`, `ESO/` i `Batxillerat/`), amb les utilitats compartides a `utilitats_activitats.js`.
  * **Coordinació:** `app.js` (inici, peu de pàgina, pantalla completa) i `activitats.js` (punt únic d'importació).

## 💻 Execució en local

Com que s'utilitzen mòduls ES6 (`<script type="module" src="js/app.js">`), convé servir la carpeta amb un servidor HTTP local en lloc d'obrir `index.html` directament amb `file://`:

```text
python -m http.server 8000
```

Després obre `http://localhost:8000` al navegador.

## 🌐 Publicació a github Pages

1. Assegura't que l'`index.html` i les carpetes `css/` i `js/` estan pujats al repositori `iaDainaWeb`.

2. Dins del repositori a GitHub, entra a la pestanya **Settings** (a la barra superior del repositori).

3. Al menú lateral esquerre, dins de l'apartat **Code and automation**, fes clic a **Pages**.

4. A la secció **Build and deployment**, sota **Source**, deixa seleccionada l'opció **Deploy from a branch**.

5. A **Branch**, selecciona la branca principal del repositori (per exemple `master` o `main`) i la carpeta **`/ (root)`**.

6. Fes clic a **Save**.

7. Espera uns minuts mentre GitHub genera el desplegament i recarrega la pàgina de **Pages** per veure l'enllaç públic on quedarà publicada la web.

## 🏷️ Com canviar la versió

1. Edita **només** la constant `VERSIO` de [`js/versio.js`](js/versio.js) (per exemple, `"v1.1.0-Alpha.5"`). El peu de pàgina de l'`index.html` es completa sol.
2. Fes el *commit* i crea l'etiqueta de Git amb **el mateix text**: `git tag v1.1.0-Alpha.5 && git push origin v1.1.0-Alpha.5`.
3. El workflow `build.yml` genera la *release* i et **avisa** (sense bloquejar-la) si l'etiqueta no coincideix amb `VERSIO`. Les etiquetes que contenen `Alpha` o `Beta` es publiquen com a *pre-release*.

La insígnia de versió del principi d'aquest README es calcula sola a partir de l'última *release*; no cal tocar-la.

## ➕ Com afegir una activitat nova

1. Crea el mòdul a la subcarpeta de l'etapa (p. ex. `js/Primaria/la_meva_activitat.js`) amb una funció `muntarX(context, contenidor)`. Si necessita eines a la capçalera, fes servir `muntarEinesCapcalera()` de `utilitats_activitats.js`.
2. Exporta'l a `js/activitats.js`.
3. Afegeix l'exercici a `js/catalegEducatiu.js` amb el seu `demoTipus` (o `demoBase` + `opcio` si té desplegable d'opcions).
4. Registra el `demoTipus` al mapa `MUNTADORS` de `js/renderitzador.js`.
5. Afegeix un full d'estils a `css/` i enllaça'l a l'`index.html`.
