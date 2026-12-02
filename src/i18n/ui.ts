export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export const defaultLang = 'es';
export type Lang = keyof typeof languages;

type Service = { n: string; title: string; desc: string };
type Step = { title: string; desc: string };
type Principle = { title: string; desc: string };
type Member = { name: string; role: string; initials: string };
type Stat = { num: string; label: string };

export interface Dict {
  htmlLang: string;
  meta: { title: string; description: string };
  brand: { org: string; tagline: string };
  nav: { inicio: string; servicios: string; proyectos: string; nosotros: string; blogs: string; contacto: string };
  pager: { prev: string; next: string };
  inicio: {
    eyebrow: string; h1: string; lede: string;
    ctaPrimary: string; ctaSecondary: string;
    stats: Stat[]; photoCaption: string; photoAlt: string;
  };
  servicios: { eyebrow: string; h2: string; items: Service[]; steps: Step[] };
  proyectos: {
    eyebrow: string; h2: string; lede: string; cta: string; videoCaption: string;
    facts: { label: string; value: string }[]; scopeTitle: string; scope: string[];
  };
  nosotros: {
    eyebrow: string; h2: string; paragraphs: string[];
    principles: Principle[]; teamTitle: string; team: Member[];
  };
  blogs: { eyebrow: string; h2: string; empty: string; imagePlaceholder: string; back: string; by: string };
  contacto: {
    eyebrow: string; h2: string;
    info: { label: string; value: string }[];
    labels: { name: string; email: string; area: string; message: string };
    placeholders: { name: string; email: string; message: string };
    areaOptions: string[];
    submit: string; sending: string; sent: string; error: string;
  };
}

export const ui: Record<Lang, Dict> = {
  es: {
    htmlLang: 'es',
    meta: {
      title: 'SigmaPro S.A.S. — Ingeniería de sistemas de fluidos',
      description:
        'Firma de ingeniería especializada en optimizar sistemas de fluidos industriales: gas, combustibles líquidos, vapor, agua y aire, desde el suministro hasta el quemador.',
    },
    brand: { org: 'SigmaPro S.A.S.', tagline: 'Ingeniería de fluidos · Colombia' },
    nav: {
      inicio: 'Inicio', servicios: 'Servicios', proyectos: 'Proyectos',
      nosotros: 'Nosotros', blogs: 'Blogs', contacto: 'Contacto',
    },
    pager: { prev: 'Anterior', next: 'Siguiente' },
    inicio: {
      eyebrow: 'Ingeniería de sistemas de fluidos',
      h1: 'Optimizamos los sistemas de fluidos de su proceso',
      lede: 'Diagnóstico, diseño y optimización de redes de gas, combustibles líquidos, vapor, agua y aire. Desde el tanque o la acometida hasta el punto de consumo, incluidos quemadores y equipos térmicos.',
      ctaPrimary: 'Solicitar diagnóstico',
      ctaSecondary: 'Ver servicios',
      stats: [
        { num: 'M.Sc.', label: 'Formación de la mayoría del equipo' },
        { num: 'PhD', label: 'Ingeniero doctoral en el equipo' },
        { num: 'Campo', label: 'Supervisión en sitio, no remota' },
      ],
      photoCaption: 'Punto de consumo · Trabajo en campo',
      photoAlt: 'Llama de quemador industrial en operación',
    },
    servicios: {
      eyebrow: 'Servicios',
      h2: 'Del suministro al punto de uso: fluidos bajo control',
      items: [
        { n: '01', title: 'Sistemas de fluidos', desc: 'Evaluación y diseño de redes de tuberías, bombeo y distribución: caudales, presiones, pérdidas y dimensionamiento.' },
        { n: '02', title: 'Gas y combustibles', desc: 'Líneas de gas natural, GLP, diésel, fuel oil y gasolina: presión, temperatura, filtrado, regulación y medición de consumo.' },
        { n: '03', title: 'Combustión y quemadores', desc: 'Ajuste de quemadores y de la relación aire-combustible para que el combustible que llega se convierta en energía útil.' },
        { n: '04', title: 'Eficiencia energética', desc: 'Reducción de pérdidas en el transporte y uso de fluidos, con mediciones antes y después de cada intervención.' },
      ],
      steps: [
        { title: 'Evaluación', desc: 'Medición de caudales, presiones y temperaturas del sistema actual.' },
        { title: 'Diseño', desc: 'Propuesta técnica de tuberías, equipos e instrumentación basada en análisis de ingeniería.' },
        { title: 'Optimización', desc: 'Menos pérdidas, consumo estable y menores costos energéticos.' },
        { title: 'Supervisión', desc: 'Ingenieros en campo, verificando el sistema en operación.' },
      ],
    },
    proyectos: {
      eyebrow: 'Proyectos',
      h2: 'Trabajo en campo',
      lede: 'Diagnóstico del sistema de suministro de fuel oil y recuperación operativa del secador de arena de Mincivil S.A. El video es un registro del proceso en operación, tomado por nuestro equipo en campo.',
      cta: 'Solicitar diagnóstico',
      videoCaption: 'Video · Secador de arena · Mincivil',
      facts: [
        { label: 'Cliente', value: 'Mincivil S.A.' },
        { label: 'Ubicación', value: 'Planta de triturados · Girardota, Antioquia' },
        { label: 'Equipo', value: 'Secador de arena con quemador de fuel oil' },
      ],
      scopeTitle: 'Alcance del servicio',
      scope: [
        'Sistema de suministro de fuel oil: presión, temperatura, atomización y consumo.',
        'Verificación del aire de combustión y medición de gases.',
        'Caracterización de la llama: longitud, geometría, oscilaciones y estabilidad.',
        'Diagnóstico térmico del secador, en vacío y con arena.',
        'Ajustes operativos y pruebas progresivas a carga parcial.',
      ],
    },
    nosotros: {
      eyebrow: 'Quiénes somos',
      h2: 'Ingeniería orientada a resultados reales',
      paragraphs: [
        'SigmaPro S.A.S. es una firma de ingeniería especializada en optimizar sistemas de fluidos industriales: gas, combustibles líquidos como diésel, fuel oil y gasolina, vapor, agua y aire. Trabajamos sobre toda la cadena, desde el almacenamiento y el transporte hasta el punto de consumo, donde el fluido se convierte en energía útil en quemadores y equipos térmicos.',
        'Acompañamos a nuestros clientes en la evaluación, diseño, optimización y supervisión de estos sistemas, para que operen de forma estable, consuman menos energía y sus decisiones técnicas se basen en mediciones y análisis de ingeniería.',
      ],
      principles: [
        { title: 'Rigor técnico', desc: 'Aplicamos metodologías normadas y verificables. Cada diagnóstico y cada informe tiene respaldo técnico documentado.' },
        { title: 'Presencia en campo', desc: 'No supervisamos desde la oficina. Nuestros ingenieros están donde fluyen los procesos para detectar desviaciones en tiempo real.' },
        { title: 'Equipo de alta formación', desc: 'La mayoría de nuestros profesionales cuentan con maestría en ingeniería. El equipo incluye un doctor en ingeniería.' },
      ],
      teamTitle: 'El equipo',
      team: [
        { name: 'Oscar Torres', role: 'PhD (c) Combustión de Hidrógeno · UdeA — ISAE-ENSMA (Francia)', initials: 'OT' },
        { name: 'Edwar', role: 'Ingeniería y desarrollo', initials: 'E' },
      ],
    },
    blogs: {
      eyebrow: 'Blogs',
      h2: 'Artículos técnicos de SigmaPro',
      empty: 'Pronto publicaremos nuestros primeros artículos.',
      imagePlaceholder: 'Imagen del blog',
      back: 'Volver al inicio',
      by: 'Por',
    },
    contacto: {
      eyebrow: 'Contacto',
      h2: 'Solicitar un diagnóstico técnico',
      info: [
        { label: 'Respuesta', value: 'Un ingeniero le contacta en 48 horas' },
        { label: 'Áreas', value: 'Fluidos · Gas y combustibles · Quemadores · Eficiencia' },
      ],
      labels: { name: 'Nombre', email: 'Correo corporativo', area: 'Área de interés', message: 'Mensaje' },
      placeholders: { name: 'Nombre completo', email: 'nombre@empresa.com', message: 'Cuéntenos qué fluido maneja y qué problema tiene en su proceso' },
      areaOptions: ['Sistemas de fluidos', 'Gas y combustibles', 'Combustión y quemadores', 'Eficiencia energética', 'Otro'],
      submit: 'Enviar solicitud',
      sending: 'Enviando…',
      sent: 'Gracias. Un ingeniero se pondrá en contacto en las próximas 48 horas.',
      error: 'No se pudo enviar la solicitud. Inténtelo de nuevo o escríbanos a proyectos@sigmaprosas.com.',
    },
  },

  en: {
    htmlLang: 'en',
    meta: {
      title: 'SigmaPro S.A.S. — Fluid systems engineering',
      description:
        'Engineering firm specialized in optimizing industrial fluid systems: gas, liquid fuels, steam, water, and air, from supply to burner.',
    },
    brand: { org: 'SigmaPro S.A.S.', tagline: 'Fluid engineering · Colombia' },
    nav: {
      inicio: 'Home', servicios: 'Services', proyectos: 'Projects',
      nosotros: 'About', blogs: 'Blog', contacto: 'Contact',
    },
    pager: { prev: 'Previous', next: 'Next' },
    inicio: {
      eyebrow: 'Fluid systems engineering',
      h1: 'We optimize the fluid systems in your process',
      lede: 'Diagnosis, design, and optimization of gas, liquid fuel, steam, water, and air networks. From the tank or supply line to the point of use, including burners and thermal equipment.',
      ctaPrimary: 'Request a diagnosis',
      ctaSecondary: 'View services',
      stats: [
        { num: 'M.Sc.', label: 'Most of the team holds a master’s' },
        { num: 'PhD', label: 'Doctoral engineer on the team' },
        { num: 'On site', label: 'Field supervision, not remote' },
      ],
      photoCaption: 'Point of use · Field work',
      photoAlt: 'Industrial burner flame in operation',
    },
    servicios: {
      eyebrow: 'Services',
      h2: 'From supply to point of use: fluids under control',
      items: [
        { n: '01', title: 'Fluid systems', desc: 'Assessment and design of piping, pumping, and distribution networks: flow rates, pressures, losses, and sizing.' },
        { n: '02', title: 'Gas and fuels', desc: 'Natural gas, LPG, diesel, fuel oil, and gasoline lines: pressure, temperature, filtration, regulation, and consumption metering.' },
        { n: '03', title: 'Combustion and burners', desc: 'Burner tuning and air-fuel ratio adjustment so the fuel delivered becomes useful energy.' },
        { n: '04', title: 'Energy efficiency', desc: 'Reducing losses in fluid transport and use, with measurements before and after each intervention.' },
      ],
      steps: [
        { title: 'Assessment', desc: 'Measurement of flow rates, pressures, and temperatures in the current system.' },
        { title: 'Design', desc: 'Technical proposal for piping, equipment, and instrumentation based on engineering analysis.' },
        { title: 'Optimization', desc: 'Fewer losses, stable consumption, and lower energy costs.' },
        { title: 'Supervision', desc: 'Engineers on site, verifying the system in operation.' },
      ],
    },
    proyectos: {
      eyebrow: 'Projects',
      h2: 'Field work',
      lede: 'Diagnosis of the fuel oil supply system and operational recovery of the sand dryer at Mincivil S.A. The video is a record of the process in operation, captured by our team in the field.',
      cta: 'Request a diagnosis',
      videoCaption: 'Video · Sand dryer · Mincivil',
      facts: [
        { label: 'Client', value: 'Mincivil S.A.' },
        { label: 'Location', value: 'Aggregates crushing plant · Girardota, Antioquia' },
        { label: 'Equipment', value: 'Sand dryer with a fuel oil burner' },
      ],
      scopeTitle: 'Scope of work',
      scope: [
        'Fuel oil supply system: pressure, temperature, atomization, and consumption.',
        'Combustion air verification and flue gas measurements.',
        'Flame characterization: length, geometry, oscillations, and stability.',
        'Thermal diagnosis of the dryer, empty and with sand.',
        'Operating adjustments and progressive partial-load tests.',
      ],
    },
    nosotros: {
      eyebrow: 'Who we are',
      h2: 'Engineering focused on real results',
      paragraphs: [
        'SigmaPro S.A.S. is an engineering firm specialized in optimizing industrial fluid systems: gas, liquid fuels such as diesel, fuel oil, and gasoline, steam, water, and air. We work across the whole chain, from storage and transport to the point of use, where the fluid becomes useful energy in burners and thermal equipment.',
        'We support our clients in the assessment, design, optimization, and supervision of these systems, so they run reliably, use less energy, and base their technical decisions on measurements and engineering analysis.',
      ],
      principles: [
        { title: 'Technical rigor', desc: 'We apply standardized, verifiable methodologies. Every diagnosis and report has documented technical backing.' },
        { title: 'Presence in the field', desc: 'We do not supervise from the office. Our engineers are where the processes run, detecting deviations in real time.' },
        { title: 'Highly trained team', desc: 'Most of our professionals hold a master’s in engineering. The team includes a doctor of engineering.' },
      ],
      teamTitle: 'The team',
      team: [
        { name: 'Oscar Torres', role: 'PhD (c) Hydrogen Combustion · UdeA — ISAE-ENSMA (France)', initials: 'OT' },
        { name: 'Edwar', role: 'Engineering & development', initials: 'E' },
      ],
    },
    blogs: {
      eyebrow: 'Blog',
      h2: 'Technical articles by SigmaPro',
      empty: 'We will publish our first articles soon.',
      imagePlaceholder: 'Blog image',
      back: 'Back to home',
      by: 'By',
    },
    contacto: {
      eyebrow: 'Contact',
      h2: 'Request a technical diagnosis',
      info: [
        { label: 'Response', value: 'An engineer contacts you within 48 hours' },
        { label: 'Areas', value: 'Fluids · Gas and fuels · Burners · Efficiency' },
      ],
      labels: { name: 'Name', email: 'Work email', area: 'Area of interest', message: 'Message' },
      placeholders: { name: 'Full name', email: 'name@company.com', message: 'Tell us which fluid you handle and the issue in your process' },
      areaOptions: ['Fluid systems', 'Gas and fuels', 'Combustion and burners', 'Energy efficiency', 'Other'],
      submit: 'Send request',
      sending: 'Sending…',
      sent: 'Thank you. An engineer will be in touch within the next 48 hours.',
      error: 'We could not send your request. Please try again or email us at proyectos@sigmaprosas.com.',
    },
  },
};

export function getDict(lang: Lang): Dict {
  return ui[lang] ?? ui[defaultLang];
}
