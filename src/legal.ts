/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Language } from "./i18n";
import { BUSINESS, type Page } from "./site";

export type LegalSection = { heading: string; body: string[] };
export type LegalDoc = {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const B = BUSINESS;
const UPDATED_ES = "Última actualización: 14 de diciembre de 2026";
const UPDATED_EN = "Last updated: December 14, 2026";
const TERMS_UPDATED_ES = "Última actualización: 23 de diciembre de 2026";
const TERMS_UPDATED_EN = "Last updated: December 23, 2026";

const operatorEs = `${B.brand} es un nombre comercial operado por ${B.operator}, persona física con residencia en ${B.city}`;
const operatorEn = `${B.brand} is a trade name operated by ${B.operator}, an individual (sole proprietor) based in ${B.city}`;
const contactEs = `correo ${B.email} o WhatsApp ${B.phoneDisplay}`;
const contactEn = `email ${B.email} or WhatsApp ${B.phoneDisplay}`;

const es: Record<Exclude<Page, "home">, LegalDoc> = {
  terms: {
    title: "Términos y Condiciones",
    description: `Términos y condiciones de uso de ${B.brand}: servicio, precios, pagos, entrega digital y responsabilidades.`,
    updated: TERMS_UPDATED_ES,
    intro: `Estos Términos y Condiciones regulan el uso del sitio ${B.site} y de la plataforma ${B.app} (en conjunto, el "Servicio"). ${operatorEs} (en adelante, "${B.brand}", "nosotros"). Al crear una cuenta o realizar un pago aceptas estos términos.`,
    sections: [
      {
        heading: "1. Quién presta el Servicio",
        body: [
          `${operatorEs}.`,
          `Contacto para dudas, soporte y aclaraciones: ${contactEs}.`,
        ],
      },
      {
        heading: "2. Descripción del Servicio",
        body: [
          `${B.brand} es una plataforma web para proyectos de construcción. El usuario sube planos CAD (DWG, DXF, PDF, etc.), fotos con descripción o dibujos a mano, y la plataforma genera documentos digitales: despiece de materiales, catálogo de conceptos, presupuesto paramétrico y calendario de obra.`,
          "La plataforma también ofrece herramientas para organizar evidencias de avance y para contactar a proveedores de materiales y contratistas independientes.",
        ],
      },
      {
        heading: "3. Cuenta de usuario",
        body: [
          "El registro es gratuito. Debes ser mayor de 18 años, proporcionar información veraz y mantener la confidencialidad de tu contraseña. Eres responsable de la actividad realizada desde tu cuenta.",
        ],
      },
      {
        heading: "4. Precios y pagos",
        body: [
          "Crear una cuenta y usar las funciones básicas no tiene costo. La generación de la documentación de un plano tiene un costo de $14,000 MXN con IVA (16%) incluido (pago único por plano), e incluye despiece, catálogo de conceptos, presupuesto y calendario de obra. No hay suscripciones ni cargos recurrentes.",
          "El monto se muestra antes de confirmar el pago, y solo se realiza el cargo si lo aceptas expresamente.",
          "Los pagos con tarjeta se procesan de forma segura a través de Stripe. " + B.brand + " no almacena los datos completos de tu tarjeta.",
          `Si necesitas un comprobante de pago o factura, escríbenos a ${B.email} indicando la fecha y el monto del cargo.`,
        ],
      },
      {
        heading: "5. Entrega del servicio",
        body: [
          "Todos los productos son digitales; no hay envíos físicos. Los documentos generados quedan disponibles para consulta y descarga dentro de tu cuenta en la plataforma, normalmente en pocos minutos después de confirmar el pago.",
          `Si un documento no aparece en tu cuenta después de 24 horas, contáctanos por ${contactEs}.`,
        ],
      },
      {
        heading: "6. Naturaleza de los resultados",
        body: [
          "Los despieces, presupuestos y calendarios se generan de forma automatizada a partir de la información que proporcionas y de precios de referencia. Son estimaciones de apoyo y su precisión depende de la calidad de los archivos y descripciones.",
          "Los documentos no sustituyen la revisión de un arquitecto, ingeniero u otro profesional, ni los permisos o licencias de construcción que exija la autoridad. El usuario es responsable de validarlos antes de tomar decisiones o ejecutar obra.",
        ],
      },
      {
        heading: "7. Proveedores y contratistas",
        body: [
          `Los proveedores y contratistas que aparecen en la plataforma son terceros independientes. ${B.brand} no es parte de los contratos que celebres con ellos y no garantiza la calidad, precio, plazos ni resultados de sus productos o servicios.`,
        ],
      },
      {
        heading: "8. Uso aceptable",
        body: [
          "No está permitido usar el Servicio para fines ilícitos, subir archivos sobre los que no tengas derechos, intentar vulnerar la seguridad de la plataforma ni interferir con su funcionamiento. Podemos suspender cuentas que incumplan estos términos.",
        ],
      },
      {
        heading: "9. Propiedad intelectual",
        body: [
          `Conservas todos los derechos sobre los archivos que subes. Nos otorgas una licencia limitada para almacenarlos y procesarlos con el único fin de prestarte el Servicio. El software, la marca y el diseño de ${B.brand} pertenecen a su operador.`,
        ],
      },
      {
        heading: "10. Limitación de responsabilidad",
        body: [
          `En la medida que lo permita la ley, la responsabilidad total de ${B.brand} frente al usuario se limita al monto que este haya pagado por el Servicio en los 12 meses anteriores al hecho que origine la reclamación. No somos responsables por daños indirectos derivados del uso de estimaciones sin la revisión profesional correspondiente.`,
        ],
      },
      {
        heading: "11. Reembolsos y cancelación",
        body: [
          "Las condiciones de reembolso se describen en nuestra Política de Reembolsos y Cancelación. Puedes solicitar la cancelación de tu cuenta en cualquier momento escribiéndonos.",
        ],
      },
      {
        heading: "12. Cambios a estos términos",
        body: [
          "Podemos actualizar estos términos. Publicaremos la versión vigente en esta página con su fecha de actualización. Los cambios no afectan pagos realizados previamente.",
        ],
      },
      {
        heading: "13. Ley aplicable",
        body: [
          "Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier controversia, las partes se someten a los tribunales competentes de Tijuana, Baja California, sin perjuicio de los derechos que la Ley Federal de Protección al Consumidor otorga al usuario, incluido acudir a la PROFECO.",
        ],
      },
    ],
  },
  privacy: {
    title: "Aviso de Privacidad",
    description: `Aviso de privacidad de ${B.brand}: qué datos personales recabamos, para qué los usamos y cómo ejercer tus derechos ARCO.`,
    updated: UPDATED_ES,
    intro: `En cumplimiento de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, ${B.operator}, quien opera el nombre comercial ${B.brand}, con residencia en ${B.city}, es el responsable del tratamiento de tus datos personales. Contacto: ${contactEs}.`,
    sections: [
      {
        heading: "1. Datos que recabamos",
        body: [
          "Datos de identificación y contacto: nombre, correo electrónico y, en su caso, teléfono.",
          "Información de tus proyectos: planos, fotos, dibujos, descripciones y documentos que subes o generas en la plataforma.",
          "Datos de uso técnico: dirección IP, tipo de navegador y registros de actividad necesarios para la seguridad y el funcionamiento del Servicio.",
          "Datos de pago: los procesa directamente Stripe. Nosotros solo recibimos información limitada como el nombre del titular, los últimos 4 dígitos de la tarjeta, el monto y el estado del pago.",
          "No recabamos datos personales sensibles.",
        ],
      },
      {
        heading: "2. Finalidades",
        body: [
          "Finalidades necesarias: crear y administrar tu cuenta; procesar tus archivos y generar los documentos solicitados; procesar pagos y emitir comprobantes; dar soporte y atender solicitudes; prevenir fraude y mantener la seguridad.",
          "Finalidades secundarias: enviarte novedades del Servicio y mejorar la plataforma. Puedes oponerte a estas en cualquier momento escribiendo a " + B.email + ", sin que eso afecte el Servicio.",
        ],
      },
      {
        heading: "3. Transferencias y encargados",
        body: [
          "Compartimos datos únicamente con proveedores que nos ayudan a prestar el Servicio (procesamiento de pagos con Stripe, alojamiento e infraestructura en la nube, envío de correo), quienes los tratan por nuestra cuenta.",
          "Si decides contactar a un proveedor o contratista desde la plataforma, compartiremos con él la información necesaria para esa solicitud.",
          "No vendemos tus datos personales. Solo los entregaremos a autoridades cuando la ley lo requiera.",
        ],
      },
      {
        heading: "4. Derechos ARCO y revocación del consentimiento",
        body: [
          `Puedes Acceder, Rectificar, Cancelar u Oponerte al tratamiento de tus datos, así como revocar tu consentimiento, enviando un correo a ${B.email} con tu nombre, el correo de tu cuenta, el derecho que deseas ejercer y una identificación. Responderemos en un plazo máximo de 20 días hábiles.`,
        ],
      },
      {
        heading: "5. Cookies",
        body: [
          "La plataforma utiliza cookies técnicas necesarias para mantener tu sesión iniciada. Puedes desactivarlas desde tu navegador, aunque algunas funciones podrían dejar de funcionar.",
        ],
      },
      {
        heading: "6. Conservación y seguridad",
        body: [
          "Conservamos tus datos mientras tu cuenta esté activa y por el tiempo que exijan las obligaciones legales y fiscales. Aplicamos medidas de seguridad administrativas y técnicas razonables, como conexiones cifradas (HTTPS).",
        ],
      },
      {
        heading: "7. Cambios a este aviso",
        body: [
          "Cualquier cambio a este aviso de privacidad se publicará en esta página con su fecha de actualización.",
        ],
      },
    ],
  },
  refunds: {
    title: "Política de Reembolsos y Cancelación",
    description: `Cómo funcionan los reembolsos y cancelaciones en ${B.brand}.`,
    updated: UPDATED_ES,
    intro: `Queremos que pagues solo por documentos que realmente te sirvan. Esta política aplica a todos los pagos realizados en ${B.brand}.`,
    sections: [
      {
        heading: "1. Registro y cancelación de cuenta",
        body: [
          "El registro es gratuito. No hay suscripciones ni cargos automáticos recurrentes, así que no hay nada que cancelar para evitar cobros futuros.",
          `Puedes solicitar la eliminación de tu cuenta en cualquier momento escribiendo a ${B.email}.`,
        ],
      },
      {
        heading: "2. Cuándo procede un reembolso",
        body: [
          "Reembolsamos el 100% del monto pagado si:",
          "• Se te cobró dos veces por el mismo documento (cargo duplicado).",
          "• Pagaste y el documento no se generó o no se entregó en tu cuenta.",
          "• El documento tiene un error técnico que lo hace inutilizable y no lo corregimos en un plazo de 5 días hábiles después de que nos lo reportes.",
          "La solicitud debe hacerse dentro de los 30 días naturales siguientes al cargo.",
        ],
      },
      {
        heading: "3. Cuándo no procede",
        body: [
          "Por tratarse de contenido digital que se entrega de inmediato, no se reembolsan documentos generados y entregados correctamente por cambio de opinión, ni diferencias derivadas de archivos o descripciones incompletas proporcionadas por el usuario. En esos casos te ayudaremos a corregir la información y, cuando sea posible, a regenerar el documento.",
        ],
      },
      {
        heading: "4. Cómo solicitarlo",
        body: [
          `Escribe a ${B.email} o por WhatsApp al ${B.phoneDisplay} con el correo de tu cuenta, la fecha y el monto del cargo, y el motivo de la solicitud.`,
          "Te responderemos en un máximo de 5 días hábiles. Si el reembolso procede, se hace al mismo método de pago a través de Stripe; según tu banco, puede tardar de 5 a 10 días hábiles en reflejarse.",
        ],
      },
      {
        heading: "5. Aclaraciones y contracargos",
        body: [
          "Si no reconoces un cargo, por favor contáctanos antes de iniciar una disputa con tu banco; normalmente podemos resolverlo más rápido.",
        ],
      },
    ],
  },
};

const en: Record<Exclude<Page, "home">, LegalDoc> = {
  terms: {
    title: "Terms of Service",
    description: `Terms of service for ${B.brand}: service, pricing, payments, digital delivery and responsibilities.`,
    updated: TERMS_UPDATED_EN,
    intro: `These Terms of Service govern the use of the website ${B.site} and the platform ${B.app} (together, the "Service"). ${operatorEn} ("${B.brand}", "we"). By creating an account or making a payment you accept these terms.`,
    sections: [
      {
        heading: "1. Who provides the Service",
        body: [`${operatorEn}.`, `Questions, support and billing inquiries: ${contactEn}.`],
      },
      {
        heading: "2. Description of the Service",
        body: [
          `${B.brand} is a web platform for construction projects. Users upload CAD blueprints (DWG, DXF, PDF, etc.), photos with a description, or hand-drawn sketches, and the platform generates digital documents: material takeoff, bill of quantities, parametric budget and construction schedule.`,
          "The platform also offers tools to organize progress evidence and to contact independent material suppliers and contractors.",
        ],
      },
      {
        heading: "3. User account",
        body: [
          "Sign-up is free. You must be at least 18 years old, provide accurate information and keep your password confidential. You are responsible for activity under your account.",
        ],
      },
      {
        heading: "4. Pricing and payments",
        body: [
          "Creating an account and using the basic features is free. Generating the documentation for a blueprint costs $14,000 MXN with 16% VAT included (one-time payment per blueprint), and includes the takeoff, bill of quantities, budget and construction schedule. There are no subscriptions or recurring charges.",
          "The amount is shown before you confirm payment, and you are only charged if you expressly accept it.",
          `Card payments are processed securely by Stripe. ${B.brand} does not store your full card details.`,
          `If you need a receipt or invoice, email ${B.email} with the date and amount of the charge.`,
        ],
      },
      {
        heading: "5. Delivery",
        body: [
          "All products are digital; nothing is shipped. Generated documents are available to view and download in your account on the platform, usually within a few minutes after payment is confirmed.",
          `If a document does not appear in your account within 24 hours, contact us via ${contactEn}.`,
        ],
      },
      {
        heading: "6. Nature of the results",
        body: [
          "Takeoffs, budgets and schedules are generated automatically from the information you provide and from reference prices. They are supporting estimates and their accuracy depends on the quality of the files and descriptions.",
          "Documents do not replace review by an architect, engineer or other professional, nor any building permits required by the authorities. Users are responsible for validating them before making decisions or starting work.",
        ],
      },
      {
        heading: "7. Suppliers and contractors",
        body: [
          `Suppliers and contractors listed on the platform are independent third parties. ${B.brand} is not a party to any agreement you make with them and does not guarantee the quality, price, timing or results of their products or services.`,
        ],
      },
      {
        heading: "8. Acceptable use",
        body: [
          "You may not use the Service for unlawful purposes, upload files you have no rights to, attempt to breach the platform's security or interfere with its operation. We may suspend accounts that violate these terms.",
        ],
      },
      {
        heading: "9. Intellectual property",
        body: [
          `You keep all rights to the files you upload. You grant us a limited license to store and process them solely to provide the Service. The ${B.brand} software, brand and design belong to its operator.`,
        ],
      },
      {
        heading: "10. Limitation of liability",
        body: [
          `To the extent permitted by law, ${B.brand}'s total liability to a user is limited to the amount the user paid for the Service in the 12 months before the event giving rise to the claim. We are not liable for indirect damages arising from using estimates without proper professional review.`,
        ],
      },
      {
        heading: "11. Refunds and cancellation",
        body: [
          "Refund terms are described in our Refund & Cancellation Policy. You may request cancellation of your account at any time by contacting us.",
        ],
      },
      {
        heading: "12. Changes to these terms",
        body: [
          "We may update these terms. The current version will be posted on this page with its update date. Changes do not affect payments already made.",
        ],
      },
      {
        heading: "13. Governing law",
        body: [
          "These terms are governed by the laws of Mexico. Any dispute will be submitted to the competent courts of Tijuana, Baja California, without prejudice to the rights granted to consumers by the Mexican Federal Consumer Protection Law, including filing a complaint with PROFECO.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Notice",
    description: `${B.brand} privacy notice: what personal data we collect, how we use it and how to exercise your rights.`,
    updated: UPDATED_EN,
    intro: `In accordance with Mexico's Federal Law on the Protection of Personal Data Held by Private Parties, ${B.operator}, who operates the trade name ${B.brand}, based in ${B.city}, is responsible for processing your personal data. Contact: ${contactEn}.`,
    sections: [
      {
        heading: "1. Data we collect",
        body: [
          "Identification and contact data: name, email address and, where applicable, phone number.",
          "Project information: blueprints, photos, sketches, descriptions and documents you upload or generate on the platform.",
          "Technical usage data: IP address, browser type and activity logs needed for security and operation of the Service.",
          "Payment data: processed directly by Stripe. We only receive limited information such as the cardholder name, last 4 digits of the card, amount and payment status.",
          "We do not collect sensitive personal data.",
        ],
      },
      {
        heading: "2. Purposes",
        body: [
          "Necessary purposes: create and manage your account; process your files and generate the requested documents; process payments and issue receipts; provide support; prevent fraud and maintain security.",
          `Secondary purposes: send you Service updates and improve the platform. You can opt out at any time by emailing ${B.email}, without affecting the Service.`,
        ],
      },
      {
        heading: "3. Transfers and processors",
        body: [
          "We share data only with providers that help us deliver the Service (payment processing by Stripe, cloud hosting and infrastructure, email delivery), who process it on our behalf.",
          "If you choose to contact a supplier or contractor through the platform, we will share the information needed for that request.",
          "We do not sell your personal data. We will only disclose it to authorities when required by law.",
        ],
      },
      {
        heading: "4. Your rights (ARCO) and withdrawal of consent",
        body: [
          `You can Access, Rectify, Cancel or Oppose the processing of your data, and withdraw your consent, by emailing ${B.email} with your name, account email, the right you wish to exercise and a form of ID. We will respond within 20 business days.`,
        ],
      },
      {
        heading: "5. Cookies",
        body: [
          "The platform uses technical cookies needed to keep you signed in. You can disable them in your browser, although some features may stop working.",
        ],
      },
      {
        heading: "6. Retention and security",
        body: [
          "We keep your data while your account is active and for as long as legal and tax obligations require. We apply reasonable administrative and technical safeguards, such as encrypted connections (HTTPS).",
        ],
      },
      {
        heading: "7. Changes to this notice",
        body: ["Any changes to this privacy notice will be posted on this page with its update date."],
      },
    ],
  },
  refunds: {
    title: "Refund & Cancellation Policy",
    description: `How refunds and cancellations work at ${B.brand}.`,
    updated: UPDATED_EN,
    intro: `We want you to pay only for documents that are actually useful to you. This policy applies to all payments made on ${B.brand}.`,
    sections: [
      {
        heading: "1. Sign-up and account cancellation",
        body: [
          "Sign-up is free. There are no subscriptions or automatic recurring charges, so there is nothing to cancel to avoid future charges.",
          `You can request deletion of your account at any time by emailing ${B.email}.`,
        ],
      },
      {
        heading: "2. When you are entitled to a refund",
        body: [
          "We refund 100% of the amount paid if:",
          "• You were charged twice for the same document (duplicate charge).",
          "• You paid and the document was not generated or not delivered to your account.",
          "• The document has a technical error that makes it unusable and we do not fix it within 5 business days after you report it.",
          "Requests must be made within 30 calendar days of the charge.",
        ],
      },
      {
        heading: "3. When refunds do not apply",
        body: [
          "Because these are digital goods delivered immediately, documents that were correctly generated and delivered are not refundable for change of mind, nor for differences caused by incomplete files or descriptions provided by the user. In those cases we will help you correct the information and, where possible, regenerate the document.",
        ],
      },
      {
        heading: "4. How to request one",
        body: [
          `Email ${B.email} or WhatsApp ${B.phoneDisplay} with your account email, the date and amount of the charge, and the reason for your request.`,
          "We will reply within 5 business days. Approved refunds are issued to the original payment method through Stripe; depending on your bank, they may take 5 to 10 business days to appear.",
        ],
      },
      {
        heading: "5. Billing questions and chargebacks",
        body: [
          "If you don't recognize a charge, please contact us before opening a dispute with your bank; we can usually resolve it faster.",
        ],
      },
    ],
  },
};

export const legalDocs: Record<Language, Record<Exclude<Page, "home">, LegalDoc>> = { es, en };
