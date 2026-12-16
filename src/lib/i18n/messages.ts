import type { Locale } from "./types";

const en = {
  nav: {
    path: "Path",
    dive: "Dive video",
    bleaching: "Bleaching severity",
    utility: "TFM utility",
    ahead: "Ahead",
  },
  hero: {
    hookTitle: "From bleaching data to living reefs",
    role: "Marine biologist · Reef data & field science",
    summary:
      "I move between lab, port fish market and open water: marine sciences at UVigo, fisheries management at ULPGC, a freshly finished Data Science MSc, and coral-bleaching work grounded in Ocean Data Platform + QGIS. As a PADI Rescue Diver I am comfortable with guests in the sea. In May I join IMR Dauin as Divemaster and coral research assistant — building toward restoration, field monitoring and clear ocean storytelling.",
    badges: [
      "PADI Rescue Diver",
      "MSc Data Science · completed",
      "IMR Dauin · accepted May",
    ],
    ctaBleaching: "Bleaching severity",
    ctaDive: "Dive video",
    ctaContact: "Contact me",
  },
  trajectory: {
    label: "Path",
    title: "Education & experience",
    subtitle:
      "Port fish market (current), ODP Academy + QGIS, IEO-CSIC, completed Data Science MSc, and PADI Rescue Diver.",
    items: {
      lonja: {
        title: "Marine biologist & technical assistant",
        period: "Current",
        institution: "San Juan port fish market · Redondela",
        highlight:
          "Day-to-day fisheries operations: biological support, technical assistance and contact with the sector — pace, responsibility and applied marine science.",
      },
      "imr-dauin": {
        title: "Research Assistant + Divemaster",
        period: "Accepted · May",
        highlight:
          "Confirmed place: PADI Divemaster pathway and coral research assistant training — reef surveys, impact protocols and underwater field work.",
      },
      odp: {
        title: "Ocean Data Platform Academy",
        period: "Recent",
        highlight:
          "Python + ODP API and QGIS: coral reef layers (UNEP-WCMC), seagrass, ProtectedSeas; GeoJSON workflows for Negros / Dauin–Apo and Galicia (Cíes).",
      },
      "master-ds": {
        title: "MSc Data Science & Business Analytics",
        period: "Completed recently",
        highlight:
          "Thesis track on coral bleaching severity classification (NOAA CRW) with spatially honest validation — flagship project on this page.",
      },
      "csic-ieo": {
        title: "Research Fisheries Data Specialist",
        period: "May – Sep 2025",
        highlight:
          "PELACUS campaigns (1992–2024): SST impact on mackerel, R & Python workflows, regularised regression and reproducible fisheries reporting.",
      },
      "master-pesquerias": {
        title: "MSc Sustainable Management of Fishery Resources",
        period: "9.4/10 · 2024–2025",
        highlight:
          "Thesis: temperature and parental attributes of Iberian mackerel. Fisheries science, biological modelling in R, MPA plans & stakeholders.",
      },
      "grado-mar": {
        title: "BSc Marine Sciences",
        period: "2019–2024",
        highlight:
          "Thesis: beach-width variability, artisanal fishing and shellfish gathering — satellite imagery and in situ observations.",
      },
    },
  },
  skills: {
    label: "Fit",
    title: "What I bring to a reef team",
    subtitle:
      "Field comfort, coral-relevant data skills, and operational experience — aimed at restoration, guest education and monitoring.",
    pillars: [
      {
        title: "Reef & field",
        items: [
          "Coral bleaching severity classification (NOAA CRW / DHW)",
          "PADI Rescue Diver · snorkel & dive sites across Spain",
          "Comfortable with companions in the water — Rescue Diver ease",
        ],
      },
      {
        title: "Data & monitoring",
        items: [
          "Ocean Data Platform (ODP Academy) + QGIS — coral / MPA layers",
          "R, Python, spatial validation, SHAP explainability",
          "TFM utility — human-in-the-loop decision support for reef alerts",
        ],
      },
      {
        title: "People & operations",
        items: [
          "Guest-ready English + Spanish",
          "Marine biologist & technical assistant — San Juan port fish market (Redondela)",
          "Reports, talks and visual storytelling for non-specialists",
        ],
      },
    ],
  },
  dive: {
    label: "Dive video",
    title: "Snorkel & diving across Spain",
    subtitle:
      "Here’s a little piece of my heart — and how I am in the water.",
    comingSoon: "Video slot · coming soon",
    comingBody:
      "Short talk on snorkel and dive outings across Spain — comfort in the water, sites that shaped me, and why I want reef work with guests.",
  },
  tfm2: {
    label: "MSc Data Science thesis",
    title: "Classifying coral bleaching severity",
    subtitle:
      "Global Bleaching & Environmental Data · NOAA CRW · 34,515 obs. · 11,068 sites. ML pipeline with spatially honest validation, Coral Reef Watch baseline and SHAP explainability — the scientific base for prioritising reef monitoring.",
    readPdf: "Read full thesis (PDF)",
    findings: [
      {
        title: "Site-level validation",
        text: "Depth-capped Random Forest (max_depth=8) + DHW keeps operational value on monitored networks.",
      },
      {
        title: "Method honesty",
        text: "Grouping by Site_ID yields a bounded drop versus collapse of an unregularised forest.",
      },
      {
        title: "NOAA competitor",
        text: "CRW DHW≥4 sets the bar; added value is prioritisation and local calibration.",
      },
      {
        title: "Geographic transfer",
        text: "Leave-one-ocean-out: limited generalisation; the model needs an explicit applicability area.",
      },
    ],
  },
  utility: {
    label: "From thesis → tool · TFM utility",
    title: "How a reef alert becomes a decision",
    subtitle:
      "Mini demo of a practical utility from the coral TFM: data and rules surface an alert, evidence stays visible, and a human chooses the action. Critical path stays auditable — AI assists, it does not decide.",
    steps: ["1 · Alert", "2 · Evidence", "3 · Options", "4 · Human"],
    openEvidence: "Open evidence package",
    assemble: "Assemble DSS options",
    replay: "Replay demo",
    decided: "Decision recorded",
    decidedBody:
      "Snapshot locked: alert + evidence refs + rule/indicator versions + actor + timestamp. This is the TFM utility idea — support restoration teams without black-box automation.",
    alertBadge: "Candidate alert · Moderate bleaching risk",
    alertTitle: "Spot · North lagoon frame cluster",
    alertBody:
      "DHW rising · model severity band Moderate · CRW watch level elevated. Rule version v3.2 triggered on indicator package “thermal_stress_7d”.",
    scope: "Scope",
    scopeItems: [
      "Site network: resort house reef",
      "Uncertainty: medium (local calibration pending)",
      "Epistemic label: rule-supported, model-assisted",
      "Human review required before action",
    ],
    evidenceTitle: "Evidence package",
    evidenceCards: [
      { t: "Observation", d: "SST anomaly +0.9 °C · last 7 days" },
      { t: "Indicator", d: "DHW 4.2 · CRW Alert Level 1" },
      { t: "Model note", d: "P(severe) 0.31 · SHAP: DHW, SST, depth" },
    ],
    optionsTitle: "Action options (human decides)",
    options: [
      {
        id: "inspect",
        title: "Prioritise inspection",
        text: "Schedule snorkel/dive check of frames this week.",
      },
      {
        id: "monitor",
        title: "Increase photo monitoring",
        text: "Daily photos + briefings if stress persists.",
      },
      {
        id: "hold",
        title: "Hold · watch only",
        text: "Keep thermal watch; no field surge unless DHW rises.",
      },
    ],
  },
  goals: {
    label: "Path ahead",
    title: "Where this is headed",
    subtitle:
      "I want to dedicate my work to caring for the planet. Coral reefs are living engines of the ocean — I know how much they matter, and I want to help keep them alive.",
    cards: [
      {
        title: "Coral restoration field work",
        description:
          "Support fragment collection, transplanting, frame maintenance and photo monitoring — the daily craft of keeping reefs alive.",
      },
      {
        title: "Ocean education & time in the water",
        description:
          "Guided snorkels, marine-life talks and clear storytelling — turning science into care for the sea.",
      },
      {
        title: "From data to decisions",
        description:
          "Reports, evidence packages and decision-support flows from the TFM so monitoring feeds real choices on the reef.",
      },
    ],
  },
  fisheries: {
    label: "MSc Thesis · ULPGC 2024/2025",
    readPdf: "Read full thesis (PDF)",
  },
  footer: {
    line1: "Marine biologist · Rescue Diver · 2026",
    socialAria: "Social profiles",
  },
  lang: {
    en: "EN",
    es: "ES",
    aria: "Switch language",
  },
} as const;

const es = {
  nav: {
    path: "Trayectoria",
    dive: "Video buceo",
    bleaching: "Severidad blanqueo",
    utility: "Utilidad TFM",
    ahead: "Rumbo",
  },
  hero: {
    hookTitle: "De datos de blanqueamiento a arrecifes vivos",
    role: "Biólogo marino · Datos de arrecife y trabajo de campo",
    summary:
      "Me muevo entre laboratorio, lonja y mar abierto: ciencias del mar en la UVigo, gestión pesquera en la ULPGC, un máster en Data Science recién terminado y trabajo de blanqueo coralino con Ocean Data Platform + QGIS. Como PADI Rescue Diver estoy cómodo con guests en el agua. En mayo me incorporo a IMR Dauin como Divemaster y coral research assistant — hacia restauración, monitorización de campo y storytelling oceánico claro.",
    badges: [
      "PADI Rescue Diver",
      "MSc Data Science · finalizado",
      "IMR Dauin · aceptado mayo",
    ],
    ctaBleaching: "Severidad blanqueo",
    ctaDive: "Video buceando",
    ctaContact: "Contacta conmigo",
  },
  trajectory: {
    label: "Trayectoria",
    title: "Formación y experiencia",
    subtitle:
      "Lonja (actual), ODP Academy + QGIS, IEO-CSIC, máster Data Science finalizado y PADI Rescue Diver.",
    items: {
      lonja: {
        title: "Biólogo marino y asistente técnico",
        period: "Actualidad",
        institution: "Lonja de San Juan · Redondela",
        highlight:
          "Operativa diaria en lonja: apoyo biológico, asistencia técnica y contacto con el sector — ritmo, responsabilidad y ciencia marina aplicada.",
      },
      "imr-dauin": {
        title: "Research Assistant + Divemaster",
        period: "Aceptado · Mayo",
        highlight:
          "Plaza confirmada: vía PADI Divemaster y formación como coral research assistant — censos de arrecife, protocolos de impacto y trabajo submarino.",
      },
      odp: {
        title: "Ocean Data Platform Academy",
        period: "Reciente",
        highlight:
          "Python + API ODP y QGIS: capas de coral (UNEP-WCMC), praderas, ProtectedSeas; flujos GeoJSON en Negros / Dauin–Apo y Galicia (Cíes).",
      },
      "master-ds": {
        title: "MSc Data Science & Business Analytics",
        period: "Finalizado recientemente",
        highlight:
          "Línea de TFM sobre clasificación de severidad del blanqueo coralino (NOAA CRW) con validación espacial honesta — proyecto estrella de esta página.",
      },
      "csic-ieo": {
        title: "Especialista en datos pesqueros de investigación",
        period: "May – Sep 2025",
        highlight:
          "Campañas PELACUS (1992–2024): impacto de la SST en caballa, flujos R y Python, regresión regularizada e informes pesqueros reproducibles.",
      },
      "master-pesquerias": {
        title: "Máster en Gestión Sostenible de Recursos Pesqueros",
        period: "9,4/10 · 2024–2025",
        highlight:
          "TFM: temperatura y atributos parentales de la caballa ibérica. Ciencia pesquera, modelización biológica en R, planes de AMP y stakeholders.",
      },
      "grado-mar": {
        title: "Grado en Ciencias del Mar",
        period: "2019–2024",
        highlight:
          "TFG: variabilidad del ancho de playa, pesca artesanal y marisqueo — imágenes de satélite y observaciones in situ.",
      },
    },
  },
  skills: {
    label: "Perfil",
    title: "Qué aporto a un equipo de arrecife",
    subtitle:
      "Soltura en el campo, datos relevantes para coral y experiencia operativa — orientado a restauración, educación a clientes y monitorización.",
    pillars: [
      {
        title: "Arrecife y campo",
        items: [
          "Clasificación de severidad del blanqueo coralino (NOAA CRW / DHW)",
          "PADI Rescue Diver · snorkel y buceo por España",
          "Cómodo con compañeros en el agua — soltura Rescue Diver",
        ],
      },
      {
        title: "Datos y monitorización",
        items: [
          "Ocean Data Platform (ODP Academy) + QGIS — capas coral / AMP",
          "R, Python, validación espacial, explicabilidad SHAP",
          "Utilidad TFM — apoyo a decisiones human-in-the-loop para alertas",
        ],
      },
      {
        title: "Personas y operativa",
        items: [
          "Inglés y español listos para guests",
          "Biólogo marino y asistente técnico — Lonja San Juan (Redondela)",
          "Informes, charlas y storytelling visual para no especialistas",
        ],
      },
    ],
  },
  dive: {
    label: "Video buceo",
    title: "Snorkel y buceo por España",
    subtitle:
      "Os dejo aquí un cachito de mi corazón y de cómo me comporto en el agua.",
    comingSoon: "Hueco de vídeo · próximamente",
    comingBody:
      "Charla breve sobre salidas de snorkel y buceo por España — soltura en el agua, sitios que me marcaron y por qué quiero trabajo de arrecife con guests.",
  },
  tfm2: {
    label: "TFM · Data Science",
    title: "Clasificación de la severidad del blanqueo coralino",
    subtitle:
      "Global Bleaching & Environmental Data · NOAA CRW · 34.515 obs. · 11.068 emplazamientos. Pipeline ML con validación espacial honesta, baseline Coral Reef Watch y explicabilidad SHAP — la base científica para priorizar la monitorización de arrecifes.",
    readPdf: "Leer memoria completa (PDF)",
    findings: [
      {
        title: "Validación por sitio",
        text: "Random Forest acotado (max_depth=8) + DHW mantiene utilidad operativa en redes ya monitorizadas.",
      },
      {
        title: "Honestidad metodológica",
        text: "Al agrupar por Site_ID la caída es acotada frente al colapso de un bosque sin regularizar.",
      },
      {
        title: "Competidor NOAA",
        text: "La regla CRW DHW≥4 marca el listón; el valor añadido está en priorización y calibración local.",
      },
      {
        title: "Transferencia geográfica",
        text: "Leave-one-ocean-out: generalización limitada; el modelo exige un área de aplicabilidad explícita.",
      },
    ],
  },
  utility: {
    label: "De la tesis → herramienta · Utilidad TFM",
    title: "Cómo una alerta de arrecife se convierte en decisión",
    subtitle:
      "Mini demo de una utilidad práctica del TFM de corales: datos y reglas generan una alerta, la evidencia se mantiene visible y una persona elige la acción. La ruta crítica queda auditable — la IA asiste, no decide.",
    steps: ["1 · Alerta", "2 · Evidencia", "3 · Opciones", "4 · Humano"],
    openEvidence: "Abrir paquete de evidencia",
    assemble: "Montar opciones DSS",
    replay: "Repetir demo",
    decided: "Decisión registrada",
    decidedBody:
      "Snapshot bloqueado: alerta + refs de evidencia + versiones de reglas/indicadores + actor + marca temporal. Esta es la idea de utilidad del TFM — apoyar equipos de restauración sin automatización de caja negra.",
    alertBadge: "Alerta candidata · Riesgo de blanqueo moderado",
    alertTitle: "Punto · Cluster de frames — lagoon norte",
    alertBody:
      "DHW en aumento · banda de severidad del modelo Moderada · nivel de vigilancia CRW elevado. Regla v3.2 disparada sobre el paquete de indicadores “thermal_stress_7d”.",
    scope: "Alcance",
    scopeItems: [
      "Red de sitios: arrecife de house reef",
      "Incertidumbre: media (calibración local pendiente)",
      "Etiqueta epistémica: apoyada en reglas, asistida por modelo",
      "Revisión humana obligatoria antes de actuar",
    ],
    evidenceTitle: "Paquete de evidencia",
    evidenceCards: [
      { t: "Observación", d: "Anomalía SST +0,9 °C · últimos 7 días" },
      { t: "Indicador", d: "DHW 4,2 · CRW Alert Level 1" },
      { t: "Nota del modelo", d: "P(severo) 0,31 · SHAP: DHW, SST, profundidad" },
    ],
    optionsTitle: "Opciones de acción (decide una persona)",
    options: [
      {
        id: "inspect",
        title: "Priorizar inspección",
        text: "Programar revisión snorkel/buceo de frames esta semana.",
      },
      {
        id: "monitor",
        title: "Aumentar foto-monitorización",
        text: "Fotos diarias + avisos si el estrés continúa.",
      },
      {
        id: "hold",
        title: "Esperar · solo vigilancia",
        text: "Mantener vigilancia térmica; sin refuerzo de campo salvo que suba el DHW.",
      },
    ],
  },
  goals: {
    label: "Rumbo",
    title: "Hacia dónde voy",
    subtitle:
      "Quiero dedicarme a la conservación del planeta. Los arrecifes de coral son motores vivos del océano: soy consciente de lo importantes que son y quiero ayudar a mantenerlos con vida.",
    cards: [
      {
        title: "Trabajo de campo en restauración",
        description:
          "Apoyar recogida de fragmentos, trasplante, mantenimiento de frames y foto-monitorización — el día a día de cuidar el arrecife.",
      },
      {
        title: "Educación oceánica y tiempo en el mar",
        description:
          "Snorkels guiados, charlas de vida marina y storytelling claro — convertir ciencia en cuidado del mar.",
      },
      {
        title: "De los datos a las decisiones",
        description:
          "Informes, paquetes de evidencia y flujos de apoyo a la decisión desde el TFM para que la monitorización alimente elecciones reales en el arrecife.",
      },
    ],
  },
  fisheries: {
    label: "TFM · ULPGC 2024/2025",
    readPdf: "Leer memoria completa (PDF)",
  },
  footer: {
    line1: "Biólogo marino · Rescue Diver · 2026",
    socialAria: "Perfiles en redes",
  },
  lang: {
    en: "EN",
    es: "ES",
    aria: "Cambiar idioma",
  },
};

export const messages: Record<Locale, typeof en> = {
  en,
  es: es as unknown as typeof en,
};

export type Messages = typeof en;
