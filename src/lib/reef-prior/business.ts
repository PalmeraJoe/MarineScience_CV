/** Business pitch content — derived from TFM2 viability analysis. */

export const PRODUCT_NAME = "ReefInspect Prior";
export const PRODUCT_TAGLINE =
  "Con el presupuesto disponible, te indicamos qué arrecifes inspeccionar primero, con qué nivel de confianza y por qué.";

export const HERO_STATS = [
  { value: "34.515", label: "observaciones" },
  { value: "11.068", label: "emplazamientos" },
  { value: "0,514", label: "PR-AUC Severo (CV por sitio)" },
] as const;

export const PROBLEM_POINTS = [
  "Las campañas submarinas son costosas y tienen capacidad limitada.",
  "Los gestores deben decidir qué emplazamientos inspeccionar con presupuesto finito.",
  "Una métrica térmica gratuita no resuelve la priorización presupuestaria ni la calibración local.",
];

export const VALUE_PROPOSITION = {
  sell: "Priorización operativa de inspecciones con trazabilidad científica.",
  notSell:
    "No vendemos «un Random Forest que predice blanqueamiento» ni alerta global autónoma.",
};

export const PLATFORM_FEATURES = [
  "Condiciones térmicas y DHW actuales por estación",
  "Nivel Coral Reef Watch y probabilidad estimada de severidad",
  "Clasificación Bajo / Moderado / Severo",
  "Indicador de área de aplicabilidad del modelo",
  "Nivel de incertidumbre y factores principales (SHAP)",
  "Ranking de sitios a inspeccionar según umbral operativo",
  "Umbral configurable según coste de falsa alarma vs. evento omitido",
] as const;

export const PRICING_TIERS = [
  {
    name: "Piloto local",
    description:
      "Integración de históricos, validación en una AMP y configuración de umbrales.",
    items: ["Datos locales", "Validación espacial", "Informe de aplicabilidad"],
  },
  {
    name: "Servicio recurrente",
    description:
      "Actualización de mapas, ranking de sitios, alertas e informes periódicos.",
    items: ["Ranking mensual", "Alertas operativas", "Informes para financiadores"],
  },
  {
    name: "Servicios profesionales",
    description:
      "Recalibración, armonización de protocolos y soporte científico.",
    items: ["Nuevas regiones", "Recalibración", "Acompañamiento técnico"],
  },
] as const;

export const BUYER_SEGMENTS = [
  "Gestores de Áreas Marinas Protegidas y parques marinos",
  "Agencias públicas ambientales y autoridades costeras",
  "ONG y programas de restauración coralina",
  "Consultoras de medio ambiente marino",
  "Redes de monitorización que necesitan infraestructura analítica",
] as const;

export const OPERATIONAL_SCENARIOS = [
  {
    title: "Sitio conocido",
    question: "¿Priorizar inspecciones en una red ya monitorizada?",
    metric: "PR-AUC Severo 0,514 · Brier 0,099",
    note: "Random Forest acotado (max_depth=8) con potencial utilidad operativa.",
  },
  {
    title: "Cuenca nueva",
    question: "¿Funciona en una región no vista?",
    metric: "F1 0,456 · recall 0,612 (leave-one-ocean-out)",
    note: "Solo el 36 % de puntos dentro del área de aplicabilidad; Atlántico 0 %.",
  },
  {
    title: "Temporada futura",
    question: "¿Supera la regla NOAA en alerta anticipada?",
    metric: "CRW DHW≥4 iguala logística en F1 severo (0,422)",
    note: "Alerta a 1–3 meses exige pronóstico térmico, no otro algoritmo.",
  },
] as const;

export const HONEST_LIMITS = [
  {
    title: "No predice el futuro todavía",
    body: "Clasifica severidad bajo condiciones actuales. Para alerta anticipada hace falta acoplar DHW pronosticado y validarlo.",
  },
  {
    title: "NOAA ya compite gratis",
    body: "El cliente no pagará solo por «DHW superó 4 °C-semana». Paga por adaptación local, priorización y trazabilidad.",
  },
  {
    title: "Generalización geográfica limitada",
    body: "No vendemos cobertura mundial genérica: vendemos implementaciones territoriales (AMP, archipiélago, cuenca).",
  },
  {
    title: "Falta validación externa en campo",
    body: "El hito comercial es un piloto que demuestre ahorro de campañas y mejor detección de eventos severos.",
  },
] as const;

export const MOAT_ITEMS = [
  "Datos locales longitudinales exclusivos",
  "Modelos calibrados por red de estaciones",
  "Cálculo riguroso del área de aplicabilidad",
  "Integración con protocolos de inspección",
  "Historial operativo y confianza institucional",
  "Conocimiento ecológico y acompañamiento científico",
] as const;

export const VIABILITY_MATRIX = [
  { dimension: "Problema con valor de pago", rating: "Alta" },
  { dimension: "Calidad científica y honestidad", rating: "Alta" },
  { dimension: "Producto listo para uso inmediato", rating: "Baja–media" },
  { dimension: "Pilotos y consultoría", rating: "Alta" },
  { dimension: "SaaS global autónomo hoy", rating: "Baja" },
  { dimension: "Ingresos recurrentes tras piloto", rating: "Medio–alto" },
  { dimension: "Diferenciación del algoritmo aislado", rating: "Baja" },
  { dimension: "Diferenciación datos + operación local", rating: "Alta potencial" },
] as const;

export const KEY_METRICS = [
  {
    label: "PR-AUC Severo (CV Site_ID, RF d=8 + DHW)",
    value: "0,514",
    context: "vs. prevalencia base 0,124",
  },
  {
    label: "Caída F1 al validar por sitio",
    value: "−4,4 %",
    context: "RF acotado vs. −20 % bosque sin tope",
  },
  {
    label: "Recall CRW DHW≥4",
    value: "33,8 %",
    context: "precisión 0,43 · sin entrenamiento",
  },
  {
    label: "Área de aplicabilidad (cuenca nueva)",
    value: "36 %",
    context: "Atlántico 0 %",
  },
] as const;
