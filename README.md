# 🎓 iaDainaWeb ✨

Recurs educatiu web interactiu estructurat per **estructura** (`index.html`, `css/`, `js/`) i **funcionalitat** (catàleg curricular, navegació en cascada, renderitzat de vistes i simuladors).

Versió actual: **`v0.1.0-Alpha.1`**

Autora: **Eva Valverde Galcerán**

## 🚀 Característiques principals

* **Navegació en cascada des de la barra superior:**

  1. **Etapa educativa:** Infantil (I3-I5), Primària, ESO i Batxillerat.

  2. **Matèria / Àmbit:** visible per a les etapes amb matèries. Si s'escull **Infantil (I3-I5)**, el selector de matèria s'amaga automàticament i es pot triar directament l'exercici.

  3. **Exercici / Activitat:** llista d'activitats associades a l'etapa o matèria escollida.

  4. **Operacions** *(condicional)*: apareix quan l'exercici seleccionat és **Operacions amb nombres** o **Operacions amb fraccions**, amb les opcions **Sumes**, **Restes**, **Multiplicacions** i **Divisions**.

  4. **Nivell / Grau / Operacions / Mètodes** *(condicional, ESO i Batxillerat)*: **Nivell** (Fàcil i Difícil) a l'Anàlisi sintàctica; **Grau** (1r i 2n) a les Equacions; **Operacions** (Sumes, Restes, Multiplicacions i Divisions) als Polinomis; **Mètodes** (Substitució, Igualació i Reducció) als Sistemes; **Nivell** (Fàcil, Intermig i Difícil) a Derivades i Integrals.

  5. **Denominador** *(condicional)*: apareix en **Operacions amb fraccions** quan l'operació és **Sumes** o **Restes**, amb les opcions **Igual** i **Diferent**.

  5. **Nombre de xifres** *(condicional)*: apareix en **Operacions amb nombres** quan l'operació és **Multiplicacions** o **Divisions**, amb les opcions **1 xifra**, **2 xifres** i **3 xifres**.

* **Activitats pas a pas amb dreceres de teclat:** les activitats de nombres, fraccions, ESO i Batxillerat es mostren en un sol requadre (operació a l'esquerra, explicació a la dreta). **Intro** o **Espai** avança al pas següent i **N** genera un exercici nou.

* **Seleccionables en una sola línia i escalat progressiu:** els desplegables romanen en una fila horitzontal i redueixen mides a mesura que n'apareixen més.

* **Detecció automàtica de resolució i orientació:** adapta l'escala i la distribució segons l'amplada, l'alçada, la densitat de píxels (`devicePixelRatio`) i l'orientació del dispositiu.

* **Control de pantalla completa i reinici ràpid:** actualitza el botó de pantalla completa segons l'estat real i permet reiniciar la selecció en un clic.

* **Peu de pàgina fix (`footer`):** mantingut a la part inferior de la pantalla amb la versió i l'estat de pantalla detectat.

## 🗂️ Estructura del projecte

```text
iaDainaWeb/
├── index.html                   # Estructura semàntica, favicon (🎓), capçalera de controls i peu fix
├── css/
│   ├── base.css                 # Variables CSS, escalat fluid per perfil de pantalla, botons i footer fix
│   ├── navegacio.css            # Barra superior, desplegables en una línia i adaptació responsiva
│   ├── activitats.css           # Targetes d'activitat, simuladors, operacions amb nombres i fraccions
│   ├── analisi_sintactica.css   # Estils de l'Anàlisi sintàctica (ESO)
│   ├── equacions.css            # Estils d'Equacions de 1r i 2n grau (ESO)
│   ├── polinomis.css            # Estils d'Operacions amb polinomis (ESO)
│   ├── sistemes.css             # Estils de Sistemes d'equacions lineals (ESO)
│   ├── derivades.css            # Estils de Derivades pas a pas (Batxillerat)
│   └── integrals.css            # Estils d'Integrals pas a pas (Batxillerat)
└── js/
    ├── app.js                   # Punt d'entrada, detecció de resolució i control de pantalla completa
    ├── catalegEducatiu.js       # Dades curriculars, operacions, xifres, denominadors i opcions de nivell/grau/mètode
    ├── gestorNavegacio.js       # Estat i dependències entre els desplegables (inclòs el flux d'Infantil)
    ├── renderitzador.js         # Selecció i muntatge de l'activitat segons el context triat
    ├── simuladors.js            # Pissarra tàctil amb Pointer Events (Infantil)
    ├── lectoescriptura.js       # Lectoescriptura (Infantil)
    ├── lectoescriptura_2.js     # Suport de lectoescriptura
    ├── accentuacio.js           # Accentuació de paraules (Primària)
    ├── diacritics.js            # Accents diacrítics (Primària)
    ├── diftongs_hiats.js        # Diftongs i hiats (Primària)
    ├── duc.js                   # Regla del DUC (Primària)
    ├── concepteUDC.js           # Concepte UDC (Primària)
    ├── factors_primers.js       # Descomposició en factors primers (Primària)
    ├── mcm_mcd.js               # m.c.m. i M.C.D. (Primària)
    ├── sumes_portades.js        # Sumes amb portades (Primària)
    ├── restes_portades.js       # Restes amb portades (Primària)
    ├── multiplicacions.js       # Multiplicacions amb portades, 1-3 xifres (Primària)
    ├── divisions.js             # Divisions pas a pas amb prova, 1-3 xifres (Primària)
    ├── fraccions.js             # Suma, resta, multiplicació i divisió de fraccions (Primària)
    ├── operacions_comu.js       # Utilitats compartides: botons de capçalera, dreceres de teclat, graella vertical
    ├── eso_analisi_sintactica.js # Anàlisi sintàctica, nivells Fàcil i Difícil (ESO)
    ├── eso_equacions.js         # Equacions de 1r i 2n grau (ESO)
    ├── eso_polinomis.js         # Sumes, restes, multiplicacions i divisions de polinomis (ESO)
    ├── eso_sistemes.js          # Sistemes pels mètodes de substitució, igualació i reducció (ESO)
    ├── batx_derivades.js        # Derivades pas a pas, tres nivells (Batxillerat)
    └── batx_integrals.js        # Integrals pas a pas, tres nivells (Batxillerat)
```

### 🧩 Separació per responsabilitats

* **Estructura (`index.html`):** defineix l'esquelet del document, els contenidors dels selectors, l'àrea principal (`#zona-principal`) i el `<footer>`.

* **Presentació (`css/`):** separa els estils globals i el `footer` (`base.css`), la barra de selecció superior (`navegacio.css`), el contingut de les activitats comunes (`activitats.css`) i un full d'estils propi per a cada activitat d'ESO i Batxillerat.

* **Funcionalitat (`js/`):** aïlla les dades (`catalegEducatiu.js`), la lògica dels desplegables (`gestorNavegacio.js`), el muntatge de l'activitat triada (`renderitzador.js`), un mòdul per activitat (model de càlcul i vista) i les utilitats compartides (`operacions_comu.js`), amb la coordinació general a `app.js`.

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
