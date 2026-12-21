// activitats.js — Punt únic d'importació dels mòduls d'activitats per etapa.
// El renderitzador importa d'aquí les funcions de muntatge, sense haver de conèixer
// la subcarpeta de cada etapa. La neteja de la capçalera és genèrica
// (`netejarEinesCapcalera` a utilitats_activitats.js): cap activitat no en necessita una pròpia.
export { muntarSimulador } from "./Infantil/simuladors.js";
export { muntarLectoescriptura } from "./Infantil/lectoescriptura.js";
export { muntarParaules } from "./Infantil/paraules.js";
export { muntarNombres } from "./Infantil/nombres.js";
export { muntarAccentuacio } from "./Primaria/accentuacio.js";
export { muntarDiacritics } from "./Primaria/diacritics.js";
export { muntarDiftongsHiat } from "./Primaria/diftongs_hiats.js";
export { muntarDUC } from "./Primaria/duc.js";
export { muntarConcepteUDC } from "./Primaria/concepteUDC.js";
export { muntarFactorsPrimers } from "./Primaria/factors_primers.js";
export { muntarMcmMcd } from "./Primaria/mcm_mcd.js";
export { muntarSumesPortades } from "./Primaria/sumes_portades.js";
export { muntarRestesPortades } from "./Primaria/restes_portades.js";
export { muntarMultiplicacions } from "./Primaria/multiplicacions.js";
export { muntarDivisions } from "./Primaria/divisions.js";
export { muntarFraccions } from "./Primaria/fraccions.js";
export { muntarAnalisiSintactica } from "./ESO/eso_analisi_sintactica.js";
export { muntarEquacions } from "./ESO/eso_equacions.js";
export { muntarPolinomis } from "./ESO/eso_polinomis.js";
export { muntarSistemes } from "./ESO/eso_sistemes.js";
export { muntarDerivades } from "./Batxillerat/batx_derivades.js";
export { muntarIntegrals } from "./Batxillerat/batx_integrals.js";
