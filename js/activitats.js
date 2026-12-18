// activitats.js — Punt únic d'importació dels mòduls d'activitats per etapa.
// Qualsevol mòdul que necessiti una funció de muntatge o de neteja de capçalera
// la importa d'aquí, sense haver de conèixer la subcarpeta de cada etapa.
export { muntarSimulador, netejarEinesDibuixCapcalera } from "./Infantil/simuladors.js";
export { muntarLectoescriptura, netejarEinesLectoescripturaCapcalera } from "./Infantil/lectoescriptura.js";
export { muntarAccentuacio, netejarEinesAccentuacioCapcalera, NORMES_ACCENTUACIO } from "./Primaria/accentuacio.js";
export { muntarDiacritics, netejarEinesDiacriticsCapcalera } from "./Primaria/diacritics.js";
export { muntarDiftongsHiat, netejarEinesDiftongsCapcalera } from "./Primaria/diftongs_hiats.js";
export { muntarDUC, netejarEinesDUCCapcalera } from "./Primaria/duc.js";
export { muntarConcepteUDC, netejarEinesConcepteUDCCapcalera } from "./Primaria/concepteUDC.js";
export { muntarFactorsPrimers, netejarEinesFactorsPrimersCapcalera } from "./Primaria/factors_primers.js";
export { muntarMcmMcd, netejarEinesMcmMcdCapcalera } from "./Primaria/mcm_mcd.js";
export { muntarSumesPortades, netejarEinesSumesPortadesCapcalera } from "./Primaria/sumes_portades.js";
export { muntarRestesPortades, netejarEinesRestesPortadesCapcalera } from "./Primaria/restes_portades.js";
export { muntarMultiplicacions, netejarEinesMultiplicacionsCapcalera } from "./Primaria/multiplicacions.js";
export { muntarDivisions } from "./Primaria/divisions.js";
export { muntarFraccions } from "./Primaria/fraccions.js";
export { muntarAnalisiSintactica } from "./ESO/eso_analisi_sintactica.js";
export { muntarEquacions } from "./ESO/eso_equacions.js";
export { muntarPolinomis } from "./ESO/eso_polinomis.js";
export { muntarSistemes } from "./ESO/eso_sistemes.js";
export { muntarDerivades } from "./Batxillerat/batx_derivades.js";
export { muntarIntegrals } from "./Batxillerat/batx_integrals.js";
