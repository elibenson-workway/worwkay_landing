/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";

export type Language = "es" | "en";

export const LANGUAGES: { code: Language; label: string; href: string }[] = [
  { code: "es", label: "ES", href: "/" },
  { code: "en", label: "EN", href: "/en/" },
];

const es = {
  nav: {
    features: "Funciones",
    howItWorks: "Cómo funciona",
    suppliers: "Proveedores",
    pricing: "Precios",
    contact: "Contacto",
    signIn: "Iniciar Sesión",
    signUp: "Registro Gratis",
  },
  hero: {
    badge: "Revolución en la Construcción",
    titlePre: "De tu plano a ",
    titleHighlight: "obra ejecutada",
    titlePost: " en un clic.",
    subtitle:
      "Sube tus planos CAD, o simplemente una foto o dibujo a mano con una descripción, y deja que nuestra línea de procesamiento genere el despiece, catálogo de conceptos, presupuesto y calendario. Conecta con proveedores de materiales para tu obra.",
    uploadBtn: "Subir mi Plano",
    formatsLabel: "Aceptamos:",
    formats: ["Cualquier CAD de construcción (DWG, DXF, PDF…)", "Fotos con descripción", "Dibujos a mano"],
    exampleBtn: "Ver Ejemplo",
    freeNote: "Registro gratuito. Paga solo cuando generes la documentación de tu plano.",
    card: {
      title: "Presupuesto Generado",
      project: "Proyecto: Residencia Arcos",
      save: "Guardar Proyecto",
      items: [
        { label: "Cimentación", value: "$45,200.00", progress: 100 },
        { label: "Estructura", value: "$128,500.00", progress: 65 },
        { label: "Instalaciones", value: "$82,100.00", progress: 20 },
      ],
    },
  },
  features: {
    heading: "Control total de tu obra",
    subtitle:
      "Desde el primer trazo en el plano hasta la entrega de llaves. WorkwayTech automatiza lo tedioso para que te enfoques en construir.",
    items: [
      {
        title: "Despiece Automático",
        description:
          "Analizamos tus planos CAD, fotos o dibujos a mano y generamos el listado detallado de materiales y componentes al instante.",
      },
      {
        title: "Presupuesto y Conceptos",
        description:
          "Generación automática de catálogos de conceptos y presupuestos basados en precios de mercado reales.",
      },
      {
        title: "Calendario de Obra",
        description:
          "Cronograma inteligente que organiza cada fase del proyecto para que nunca pierdas un plazo.",
      },
      {
        title: "Conexión con Proveedores",
        description:
          "Cotiza directamente con proveedores de materiales y obtén los mejores precios para tu proyecto.",
      },
      {
        title: "Red de Contratistas",
        description:
          "Accede a profesionales verificados para ejecutar cada fase de tu obra.",
      },
      {
        title: "Evidencias de Avance",
        description:
          "Adjunta fotos y documentos del desarrollo para llevar el registro de cada fase de tu obra.",
      },
    ],
  },
  suppliers: {
    heading: "Proveedores aliados",
    subtitle:
      "Trabajamos con proveedores de materiales y servicios de construcción para que cotices y compres directo desde tu proyecto.",
  },
  how: {
    heading: "Flujo de trabajo inteligente",
    steps: [
      {
        step: "01",
        title: "Sube tu Plano",
        text: "Carga cualquier archivo CAD, o una foto o dibujo a mano con su descripción. Nuestra línea de procesamiento detecta muros, vanos, materiales y dimensiones automáticamente.",
      },
      {
        step: "02",
        title: "Genera Documentación",
        text: "Obtén el despiece, catálogo de conceptos y presupuesto base en segundos. Paga solo por lo que generas.",
      },
      {
        step: "03",
        title: "Conecta y Ejecuta",
        text: "Compra materiales con proveedores locales y asigna tareas a contratistas de nuestra red.",
      },
      {
        step: "04",
        title: "Seguimiento de Avance",
        text: "Registra el progreso con evidencias fotográficas y mantén el control de cada fase.",
      },
    ],
    evidence: {
      title: "Evidencia de Avance",
      phase: "Fase: Cimentación - 100%",
      release: "Validar Avance",
    },
  },
  pricing: {
    heading: "Precios transparentes",
    subtitle:
      "Regístrate gratis y explora la plataforma. Solo pagas cuando necesitas generar documentos oficiales para tu obra.",
    free: {
      name: "Registro",
      price: "$0",
      features: [
        "Acceso a la red de contratistas",
        "Visualización de planos",
        "Gestión de evidencias",
        "Seguimiento de avance de obra",
      ],
      cta: "Crear Cuenta Gratis",
    },
    gen: {
      badge: "Pay-per-use",
      name: "Generación",
      pricePre: "",
      priceHighlight: "$14,000",
      pricePost: " MXN",
      unit: "+ IVA · Pago único por plano",
      features: [
        "Despiece detallado",
        "Catálogo de conceptos",
        "Presupuesto paramétrico",
        "Calendario de obra inteligente",
      ],
      cta: "Empezar a Generar",
    },
    note: "El pago de $14,000 MXN + IVA (16%) por plano, $16,240 MXN en total, incluye el despiece, catálogo de conceptos, presupuesto y calendario de obra. Sin suscripciones ni cargos recurrentes. Pagos seguros con tarjeta procesados por Stripe.",
  },
  calculator: {
    titlePre: "¿Cuánto cuesta ",
    titleHighlight: "esperar",
    titlePost: " el despiece?",
    subtitle:
      "Compara el costo de armar a mano el despiece, el catálogo de conceptos, el presupuesto y el calendario contra generar ese paquete con WorkwayTech. Mete tus números y haz la cuenta en segundos.",
    price: {
      main: (base: string) => `${base} MXN + IVA`,
      detail: (total: string) => `por plano · ${total} MXN en total · pago único, sin suscripción`,
    },
    inputsHeading: "Tus números",
    inputsSubtitle: "Usa el costo real de tu equipo. Si no lo sabes exacto, empieza con un ejemplo y ajústalo.",
    dailyCost: {
      label: "Costo diario de quien lo hace",
      help: "Sueldo y cargas de la persona o equipo que arma el paquete, por día de trabajo.",
    },
    perDay: (amount: string) => `${amount} / día`,
    days: {
      label: "Días que tarda el paquete completo",
      help: "No solo el despiece: despiece + catálogo + presupuesto + calendario, hasta dejarlo listo para revisar.",
      unit: "días",
    },
    daysValue: (days: number) => `${days.toLocaleString("en-US")} ${days === 1 ? "día" : "días"}`,
    plans: {
      label: "Planos que procesas al mes",
      help: "Para ver el efecto en un año. Con un solo plano también funciona.",
      unit: "/ mes",
    },
    resultHeading: "La cuenta",
    resultSubtitle: "Costo de hacerlo a mano = costo diario × días que tarda.",
    verdict: {
      saves: {
        title: "Esperar ya cuesta más que el plano",
        text: (manual: string, diff: string) =>
          `Con tus números, armar el paquete a mano cuesta ${manual} por plano: ${diff} más que generarlo con WorkwayTech.`,
      },
      even: {
        title: "Cuesta lo mismo",
        text: (manual: string, _diff: string) =>
          `Con tus números, armar el paquete a mano cuesta ${manual} por plano, igual que generarlo con WorkwayTech.`,
      },
      costs: {
        title: "A mano te sale más barato",
        text: (manual: string, diff: string) =>
          `Con tus números, armar el paquete a mano cuesta ${manual} por plano: ${diff} menos que generarlo con WorkwayTech. Lo que ganarías es tiempo.`,
      },
    },
    manualBar: "Hacerlo a mano, por plano",
    workwayBar: "WorkwayTech, por plano",
    stats: {
      saving: "Ahorro por plano",
      savingNote: (total: string) => `Contra los ${total} MXN por plano, IVA incluido.`,
      breakEven: "Punto de equilibrio",
      breakEvenNote: "Si tu equipo tarda más que esto, ya pagaste más que el plano.",
      yearly: "Ahorro en un año",
      yearlyNote: (monthly: number, yearly: number) =>
        `Con ${monthly} ${monthly === 1 ? "plano" : "planos"} al mes (${yearly} al año).`,
      yearlyDays: "Días en armar paquetes al año",
      yearlyDaysNote: "Días de trabajo de tu equipo que hoy se van en armarlos a mano.",
    },
    cta: "Probar con un plano",
    copy: { idle: "Copiar esta cuenta", copied: "Cuenta copiada", failed: "No se pudo copiar" },
    copySummary: {
      title: "¿Cuánto cuesta esperar el despiece? (montos en MXN)",
      taxIncluded: "IVA incluido",
      reviewNote: "No incluye el tiempo de revisar el resultado.",
    },
    steps: [
      {
        label: "Subes el plano",
        title: "CAD, foto o dibujo a mano",
        text: "No necesitas un PDF perfecto: también puedes subir una foto o un dibujo a mano con su descripción.",
      },
      {
        label: "Se genera el paquete",
        title: "Despiece, catálogo, presupuesto y calendario",
        text: "WorkwayTech genera el paquete completo a partir del plano, en lugar de armarlo concepto por concepto.",
      },
      {
        label: "Tu equipo revisa",
        title: "Control sin trabajo repetitivo",
        text: "Tu equipo revisa y ajusta el resultado. La cuenta de arriba no incluye ese tiempo de revisión: réstalo de tu ahorro.",
      },
    ],
    disclaimer: (base: string, total: string) =>
      `Precio: ${base} MXN + IVA por plano (${total} MXN en total), pago único. Los costos diarios de ejemplo son solo un punto de partida para hacer la cuenta; usa los de tu equipo. El resultado es una estimación, no una garantía de ahorro.`,
  },
  ctaFinal: {
    titleLine1: "La obra de tus sueños,",
    titleLine2: "bajo control.",
    subtitle:
      "Únete a la nueva era de la construcción digital. Más eficiente, más transparente, más WorkwayTech.",
    signUp: "Registrarme Ahora",
    talk: "Hablar con un Experto",
  },
  contact: {
    heading: "Contacto",
    subtitle: "¿Dudas sobre la plataforma, un pago o un reembolso? Escríbenos y te respondemos.",
    emailLabel: "Correo",
    whatsappLabel: "WhatsApp",
    locationLabel: "Ubicación",
    operatorLabel: "Responsable",
    whatsappMessage: "Hola, me interesa WorkwayTech.",
  },
  footer: {
    description:
      "Plataforma integral para la gestión, presupuestación y ejecución de proyectos de construcción mediante nuestra línea de procesamiento.",
    toolsHeading: "Herramientas",
    tools: [
      "Generador de Despiece",
      "Catálogo de Conceptos",
      "Presupuestador",
      "Calendario de Obra",
    ],
    legalHeading: "Legal",
    legal: { terms: "Términos y Condiciones", privacy: "Aviso de Privacidad", refunds: "Reembolsos y Cancelación" },
    contactHeading: "Contacto",
    operatedBy: "WorkwayTech es un nombre comercial operado por Eli Benson Vasquez Hernandez (persona física).",
    rights: "Todos los derechos reservados.",
  },
  a11y: {
    toggleMenu: "Abrir menú",
    switchLanguage: "Cambiar idioma",
  },
  legalPage: {
    backHome: "Volver al inicio",
    questions: "¿Tienes dudas sobre este documento? Contáctanos:",
  },
  seo: {
    title: "WorkwayTech — De plano CAD, foto o dibujo a obra ejecutada con nuestra línea de procesamiento",
    description:
      "Convierte tus planos CAD, fotos o dibujos a mano en despieces, presupuestos y calendarios de obra con nuestra línea de procesamiento. Conecta con proveedores de materiales.",
    ogLocale: "es_MX",
    ogImageAlt: "WorkwayTech — plataforma de construcción con línea de procesamiento",
  },
};

export type Translation = typeof es;

const en: Translation = {
  nav: {
    features: "Features",
    howItWorks: "How it Works",
    suppliers: "Suppliers",
    pricing: "Pricing",
    contact: "Contact",
    signIn: "Sign In",
    signUp: "Free Sign Up",
  },
  hero: {
    badge: "Construction Revolution",
    titlePre: "From your blueprint to ",
    titleHighlight: "executed project",
    titlePost: " in one click.",
    subtitle:
      "Upload your CAD blueprints, or just a photo or hand-drawn sketch with a description, and let our processing pipeline generate the material takeoff, bill of quantities, budget and schedule. Connect with material suppliers for your project.",
    uploadBtn: "Upload my Blueprint",
    formatsLabel: "We accept:",
    formats: ["Any construction CAD (DWG, DXF, PDF…)", "Photos with a description", "Hand-drawn sketches"],
    exampleBtn: "See Example",
    freeNote: "Free sign up. Pay only when you generate your blueprint documentation.",
    card: {
      title: "Budget Generated",
      project: "Project: Arcos Residence",
      save: "Save Project",
      items: [
        { label: "Foundation", value: "$45,200.00", progress: 100 },
        { label: "Structure", value: "$128,500.00", progress: 65 },
        { label: "Installations", value: "$82,100.00", progress: 20 },
      ],
    },
  },
  features: {
    heading: "Total control of your project",
    subtitle:
      "From the first line on the blueprint to handing over the keys. WorkwayTech automates the tedious so you can focus on building.",
    items: [
      {
        title: "Automatic Takeoff",
        description:
          "We analyze your CAD blueprints, photos or hand-drawn sketches and instantly generate a detailed list of materials and components.",
      },
      {
        title: "Budget & Line Items",
        description:
          "Automatic generation of bills of quantities and budgets based on real market prices.",
      },
      {
        title: "Construction Schedule",
        description:
          "A smart schedule that organizes every phase of the project so you never miss a deadline.",
      },
      {
        title: "Supplier Connection",
        description:
          "Quote directly with material suppliers and get the best prices for your project.",
      },
      {
        title: "Contractor Network",
        description:
          "Access verified professionals to execute each phase of your project.",
      },
      {
        title: "Progress Evidence",
        description:
          "Attach photos and documents of the work to keep a record of every phase of your project.",
      },
    ],
  },
  suppliers: {
    heading: "Partner Suppliers",
    subtitle:
      "We work with material and construction-service suppliers so you can quote and buy directly from your project.",
  },
  how: {
    heading: "Smart workflow",
    steps: [
      {
        step: "01",
        title: "Upload your Blueprint",
        text: "Upload any CAD file, or a photo or hand-drawn sketch with a description. Our processing pipeline automatically detects walls, openings, materials and dimensions.",
      },
      {
        step: "02",
        title: "Generate Documentation",
        text: "Get the takeoff, bill of quantities and base budget in seconds. Pay only for what you generate.",
      },
      {
        step: "03",
        title: "Connect & Execute",
        text: "Buy materials from local suppliers and assign tasks to contractors in our network.",
      },
      {
        step: "04",
        title: "Progress Tracking",
        text: "Record progress with photographic evidence and stay in control of every phase.",
      },
    ],
    evidence: {
      title: "Progress Evidence",
      phase: "Phase: Foundation - 100%",
      release: "Validate Progress",
    },
  },
  pricing: {
    heading: "Transparent pricing",
    subtitle:
      "Sign up for free and explore the platform. You only pay when you need to generate official documents for your project.",
    free: {
      name: "Sign Up",
      price: "$0",
      features: [
        "Access to the contractor network",
        "Blueprint visualization",
        "Evidence management",
        "Construction progress tracking",
      ],
      cta: "Create Free Account",
    },
    gen: {
      badge: "Pay-per-use",
      name: "Generation",
      pricePre: "",
      priceHighlight: "$14,000",
      pricePost: " MXN",
      unit: "+ VAT · One-time payment per blueprint",
      features: [
        "Detailed takeoff",
        "Bill of quantities",
        "Parametric budget",
        "Smart construction schedule",
      ],
      cta: "Start Generating",
    },
    note: "The $14,000 MXN + VAT (16%) payment per blueprint, $16,240 MXN in total, includes the takeoff, bill of quantities, budget and construction schedule. No subscriptions or recurring charges. Secure card payments processed by Stripe.",
  },
  calculator: {
    titlePre: "What does ",
    titleHighlight: "waiting",
    titlePost: " for the takeoff cost?",
    subtitle:
      "Compare the cost of putting together the takeoff, bill of quantities, budget and schedule by hand with generating that package in WorkwayTech. Enter your numbers and get the answer in seconds.",
    price: {
      main: (base) => `${base} MXN + VAT`,
      detail: (total) => `per blueprint · ${total} MXN in total · one-time payment, no subscription`,
    },
    inputsHeading: "Your numbers",
    inputsSubtitle: "Use your team's real cost. If you don't know it exactly, start with an example and adjust it.",
    dailyCost: {
      label: "Daily cost of whoever does it",
      help: "Salary and payroll costs, in MXN, of the person or team preparing the package, per working day.",
    },
    perDay: (amount) => `${amount} / day`,
    days: {
      label: "Days the full package takes",
      help: "Not just the takeoff: takeoff + bill of quantities + budget + schedule, until it is ready to review.",
      unit: "days",
    },
    daysValue: (days) => `${days.toLocaleString("en-US")} ${days === 1 ? "day" : "days"}`,
    plans: {
      label: "Blueprints you process per month",
      help: "To see the effect over a year. It works with a single blueprint too.",
      unit: "/ month",
    },
    resultHeading: "The result",
    resultSubtitle: "Cost of doing it by hand = daily cost × days it takes.",
    verdict: {
      saves: {
        title: "Waiting already costs more than the blueprint fee",
        text: (manual, diff) =>
          `With your numbers, preparing the package by hand costs ${manual} per blueprint: ${diff} more than generating it with WorkwayTech.`,
      },
      even: {
        title: "It costs the same",
        text: (manual) =>
          `With your numbers, preparing the package by hand costs ${manual} per blueprint, the same as generating it with WorkwayTech.`,
      },
      costs: {
        title: "Doing it by hand is cheaper for you",
        text: (manual, diff) =>
          `With your numbers, preparing the package by hand costs ${manual} per blueprint: ${diff} less than generating it with WorkwayTech. What you would gain is time.`,
      },
    },
    manualBar: "By hand, per blueprint",
    workwayBar: "WorkwayTech, per blueprint",
    stats: {
      saving: "Savings per blueprint",
      savingNote: (total) => `Against ${total} MXN per blueprint, VAT included.`,
      breakEven: "Break-even point",
      breakEvenNote: "If your team takes longer than this, you have already paid more than the blueprint fee.",
      yearly: "Savings in a year",
      yearlyNote: (monthly, yearly) =>
        `With ${monthly} ${monthly === 1 ? "blueprint" : "blueprints"} per month (${yearly} per year).`,
      yearlyDays: "Days spent on packages per year",
      yearlyDaysNote: "Working days your team now spends preparing them by hand.",
    },
    cta: "Try it with a blueprint",
    copy: { idle: "Copy this result", copied: "Result copied", failed: "Could not copy" },
    copySummary: {
      title: "What does waiting for the takeoff cost? (amounts in MXN)",
      taxIncluded: "VAT included",
      reviewNote: "Does not include the time spent reviewing the result.",
    },
    steps: [
      {
        label: "You upload the blueprint",
        title: "CAD, photo or hand-drawn sketch",
        text: "You don't need a perfect PDF: you can also upload a photo or a hand-drawn sketch with a description.",
      },
      {
        label: "The package is generated",
        title: "Takeoff, bill of quantities, budget and schedule",
        text: "WorkwayTech generates the full package from the blueprint, instead of you building it item by item.",
      },
      {
        label: "Your team reviews",
        title: "Control without repetitive work",
        text: "Your team reviews and adjusts the result. The figures above do not include that review time: subtract it from your savings.",
      },
    ],
    disclaimer: (base, total) =>
      `Price: ${base} MXN + VAT per blueprint (${total} MXN in total), one-time payment. The example daily costs are only a starting point; use your own team's. The result is an estimate, not a guarantee of savings.`,
  },
  ctaFinal: {
    titleLine1: "Your dream project,",
    titleLine2: "under control.",
    subtitle:
      "Join the new era of digital construction. More efficient, more transparent, more WorkwayTech.",
    signUp: "Sign Up Now",
    talk: "Talk to an Expert",
  },
  contact: {
    heading: "Contact",
    subtitle: "Questions about the platform, a payment or a refund? Write to us and we'll get back to you.",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    locationLabel: "Location",
    operatorLabel: "Operated by",
    whatsappMessage: "Hi, I'm interested in WorkwayTech.",
  },
  footer: {
    description:
      "A comprehensive platform for managing, budgeting and executing construction projects with our processing pipeline.",
    toolsHeading: "Tools",
    tools: [
      "Takeoff Generator",
      "Bill of Quantities",
      "Budgeter",
      "Construction Schedule",
    ],
    legalHeading: "Legal",
    legal: { terms: "Terms of Service", privacy: "Privacy Notice", refunds: "Refunds & Cancellation" },
    contactHeading: "Contact",
    operatedBy: "WorkwayTech is a trade name operated by Eli Benson Vasquez Hernandez (individual / sole proprietor).",
    rights: "All rights reserved.",
  },
  a11y: {
    toggleMenu: "Open menu",
    switchLanguage: "Change language",
  },
  legalPage: {
    backHome: "Back to home",
    questions: "Questions about this document? Contact us:",
  },
  seo: {
    title: "WorkwayTech — From CAD, photo or sketch to a built project with our processing pipeline",
    description:
      "Turn your CAD blueprints, photos or hand-drawn sketches into takeoffs, budgets and construction schedules with our processing pipeline. Connect with material suppliers.",
    ogLocale: "en_US",
    ogImageAlt: "WorkwayTech — construction platform with a processing pipeline",
  },
};

export const translations: Record<Language, Translation> = { es, en };

// Language is derived from the URL path so each prerendered page
// (/ for Spanish, /en/ for English) hydrates with a matching initial state.
function detectInitialLanguage(): Language {
  if (typeof window === "undefined") return "es";
  return window.location.pathname.startsWith("/en") ? "en" : "es";
}

export function useLanguage(forced?: Language) {
  const [lang] = useState<Language>(() => forced ?? detectInitialLanguage());

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  return { lang, t: translations[lang] };
}
