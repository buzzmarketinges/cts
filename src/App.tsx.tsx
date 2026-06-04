import React, { useState, useMemo, ChangeEvent, FormEvent } from 'react';

// ==========================================
// SELF-CONTAINED INLINE SVG ICONS (TypeScript)
// Avoids any package resolution errors in online environments like StackBlitz
// ==========================================

interface IconProps {
  className?: string;
  fill?: string;
  width?: string | number;
  height?: string | number;
}

const BookOpen: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const Award: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 .364l-.707 .707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

const Clock: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const MapPin: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const Users: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const ChevronRight: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const Filter: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
  </svg>
);

const Search: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const ShieldCheck: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const Mail: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const Phone: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const Calendar: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const ArrowLeft: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

const Check: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const Star: React.FC<IconProps> = ({ className = "h-6 w-6", fill = "none", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill={fill} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.246.588 1.81l-3.974 2.89a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.89a1 1 0 00-1.176 0l-3.976 2.89c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118l-3.976-2.89c-.77-.563-.371-1.81.587-1.81H9.7c.373 0 .713-.26.843-.69l1.508-4.674z" />
  </svg>
);

const Menu: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const X: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ChevronDown: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const ChevronUp: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
  </svg>
);

const Briefcase: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const Layers: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
  </svg>
);

const Sparkles: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const CheckCircle2: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ArrowUpRight: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
  </svg>
);

const TrendingUp: React.FC<IconProps> = ({ className = "h-6 w-6", width = 24, height = 24 }) => (
  <svg className={className} width={width} height={height} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

// ==========================================
// TYPE INTERFACES FOR TYPESCRIPT
// ==========================================

interface Category {
  id: string;
  name: string;
  icon: string;
  desc: string;
  count: number;
  colorBg?: string;
  iconBg?: string;
}

interface SyllabusModule {
  title: string;
  topics: string[];
}

interface Course {
  id: string;
  title: string;
  category: string;
  image: string;
  price: number;
  duration: number;
  modality: 'Online' | 'Presencial' | 'Semipresencial';
  level: 'Iniciación' | 'Intermedio' | 'Avanzado';
  rating: number;
  reviews: number;
  shortDesc: string;
  longDesc: string;
  syllabus: SyllabusModule[];
  features: string[];
  target: string;
  opportunities: string;
}

interface FormDataState {
  name: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
}

// ==========================================
// MOCK DATA & CONFIGURATIONS
// ==========================================

const BURGUNDY = '#800020';
const BURGUNDY_LIGHT = '#fdf2f4';

// 15 Categories from the provided image
const CATEGORIES: Category[] = [
  { id: 'sanidad', name: 'Sanidad', icon: '🩺', desc: 'Formación especializada en cuidados de salud, enfermería y gestión clínica.', count: 4, colorBg: 'from-blue-500/10 to-cyan-500/5', iconBg: 'bg-blue-50 text-blue-600' },
  { id: 'hosteleria', name: 'Hostelería y alimentación', icon: '🍳', desc: 'Técnicas culinarias, servicio de restauración y seguridad alimentaria.', count: 3, colorBg: 'from-amber-500/10 to-orange-500/5', iconBg: 'bg-amber-50 text-amber-600' },
  { id: 'inmobiliaria', name: 'Inmobiliaria', icon: '🏢', desc: 'Gestión de propiedades, derecho inmobiliario y técnicas de venta.', count: 2, colorBg: 'from-indigo-500/10 to-blue-500/5', iconBg: 'bg-indigo-50 text-indigo-600' },
  { id: 'mundo-digital', name: 'Mundo digital', icon: '💻', desc: 'Desarrollo web, marketing digital, IA aplicada y diseño UX/UI.', count: 5, colorBg: 'from-purple-500/10 to-pink-500/5', iconBg: 'bg-purple-50 text-purple-600' },
  { id: 'psicologia', name: 'Psicología', icon: '🧠', desc: 'Salud mental, intervención infanto-juvenil y psicología del trabajo.', count: 3, colorBg: 'from-teal-500/10 to-emerald-500/5', iconBg: 'bg-teal-50 text-teal-600' },
  { id: 'limpieza', name: 'Servicios de Limpieza', icon: '🧹', desc: 'Limpieza profesional, desinfección industrial y gestión de residuos.', count: 2, colorBg: 'from-slate-500/10 to-sky-500/5', iconBg: 'bg-slate-100 text-slate-700' },
  { id: 'educacion', name: 'Educación', icon: '🏫', desc: 'Metodologías didácticas, docencia online y necesidades especiales.', count: 4, colorBg: 'from-emerald-500/10 to-teal-500/5', iconBg: 'bg-emerald-50 text-emerald-600' },
  { id: 'escaparatismo', name: 'Escaparatismo', icon: '🎨', desc: 'Diseño de espacios comerciales, visual merchandising y estilismo.', count: 2, colorBg: 'from-rose-500/10 to-pink-500/5', iconBg: 'bg-rose-50 text-rose-600' },
  { id: 'atencion-cliente', name: 'Atención al cliente', icon: '🗣️', desc: 'Resolución de conflictos, excelencia en servicio y fidelización.', count: 3, colorBg: 'from-cyan-500/10 to-blue-500/5', iconBg: 'bg-cyan-50 text-cyan-600' },
  { id: 'estetica-masajes', name: 'Estética y masajes', icon: '💆‍♀️', desc: 'Técnicas corporales, estética avanzada y terapias de bienestar.', count: 3, colorBg: 'from-violet-500/10 to-purple-500/5', iconBg: 'bg-violet-50 text-violet-600' },
  { id: 'idiomas', name: 'Idiomas', icon: '🌍', desc: 'Inglés, Alemán y Español para negocios con preparación de exámenes.', count: 4, colorBg: 'from-sky-500/10 to-blue-500/5', iconBg: 'bg-sky-50 text-sky-600' },
  { id: 'lopd', name: 'Protección de datos - LOPD', icon: '🔐', desc: 'Cumplimiento normativo, RGPD europeo y seguridad de datos.', count: 2, colorBg: 'from-red-500/10 to-orange-500/5', iconBg: 'bg-red-50 text-red-600' },
  { id: 'prl', name: 'Prevención de Riesgos Laborales', icon: '🦺', desc: 'Normativa de seguridad laboral, primeros auxilios y ergonomía.', count: 3, colorBg: 'from-yellow-500/10 to-amber-500/5', iconBg: 'bg-yellow-50 text-yellow-600' },
  { id: 'habilidades', name: 'Habilidades', icon: '🚀', desc: 'Soft skills, liderazgo, gestión del tiempo y hablar en público.', count: 4, colorBg: 'from-fuchsia-500/10 to-pink-500/5', iconBg: 'bg-fuchsia-50 text-fuchsia-600' },
  { id: 'salud-bienestar', name: 'Salud emocional y bienestar', icon: '🌱', desc: 'Mindfulness, gestión del estrés y hábitos de vida saludable.', count: 3, colorBg: 'from-green-500/10 to-emerald-500/5', iconBg: 'bg-green-50 text-green-600' }
];

// Comprehensive mock courses covering various categories with real beautiful Unsplash Stock Images
const COURSES: Course[] = [
  // Sanidad
  {
    id: 'san-01',
    title: 'Auxiliar de Enfermería y Cuidados Clínicos',
    category: 'sanidad',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80',
    price: 380,
    duration: 150,
    modality: 'Semipresencial',
    level: 'Iniciación',
    rating: 4.8,
    reviews: 124,
    shortDesc: 'Aprende los fundamentos del cuidado al paciente, higiene clínica y asistencia al personal médico en centros hospitalarios.',
    longDesc: 'Este curso te proporcionará las habilidades fundamentales para desempeñarte como personal de apoyo en centros sanitarios, clínicas privadas y residencias de mayores. Te formarás en técnicas de movilización, constantes vitales, primeros auxilios, higiene del paciente y soporte emocional al enfermo y su familia.',
    syllabus: [
      { title: 'Módulo 1: Organización del entorno sanitario y documentación clínica', topics: ['Estructura del sistema de salud', 'Atención al paciente/usuario', 'La historia clínica electrónica'] },
      { title: 'Módulo 2: Técnicas básicas de enfermería y cuidados paliativos', topics: ['Higiene y aseo del paciente', 'Alimentación y nutrición asistida', 'Prevención de úlceras por presión'] },
      { title: 'Módulo 3: Constantes vitales y primeros auxilios', topics: ['Medición de temperatura, pulso y tensión', 'RCP básica y atragantamientos', 'Protocolo de emergencias médicas'] },
      { title: 'Módulo 4: Prácticas tutorizadas y salida profesional', topics: ['Simulaciones reales', 'Ética profesional', 'Inserción en el mercado laboral'] }
    ],
    features: ['Certificado Profesional Homologado', '100 horas de prácticas garantizadas', 'Acceso a Bolsa de Empleo activa', 'Tutor individual asignado'],
    target: 'Personas interesadas en el ámbito sociosanitario que deseen trabajar en clínicas, hospitales o atención domiciliaria sin titulación previa necesaria.',
    opportunities: 'Auxiliar en clínicas dentales, hospitales públicos y privados, residencias de la tercera edad, centros de día y asistencia domiciliaria.'
  },
  {
    id: 'san-02',
    title: 'Especialista en Recepción y Gestión de Clínicas',
    category: 'sanidad',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
    price: 240,
    duration: 80,
    modality: 'Online',
    level: 'Intermedio',
    rating: 4.6,
    reviews: 48,
    shortDesc: 'Domina los programas de facturación médica, gestión de turnos, atención al paciente y LOPD aplicada al sector salud.',
    longDesc: 'Las clínicas de todo tipo requieren profesionales especializados en la atención al cliente/paciente y la gestión administrativa interna. En este curso aprenderás a usar software específico del sector, a estructurar agendas eficientes, a resolver incidencias complejas de forma empática y a aplicar de manera rigurosa la ley de protección de datos médicos.',
    syllabus: [
      { title: 'Módulo 1: Atención telefónica y presencial del paciente', topics: ['Comunicación asertiva y empatía', 'Gestión de quejas y reclamaciones', 'Organización de salas de espera'] },
      { title: 'Módulo 2: Herramientas digitales de administración médica', topics: ['Uso de software clínico de última generación', 'Facturación médica y cobros', 'Gestión de mutuas y seguros'] }
    ],
    features: ['Formación 100% online flexible', 'Software simulado incluido', 'Clases en directo los fines de semana', 'Diploma acreditativo inmediato'],
    target: 'Administrativos que quieran orientar su carrera al sector médico, o profesionales sanitarios que deseen asumir roles de gestión y coordinación de centros.',
    opportunities: 'Recepcionista y gestor en clínicas dentales, centros de fisioterapia, consultas estéticas, hospitales privados y policlínicas.'
  },
  
  // Mundo Digital
  {
    id: 'dig-01',
    title: 'Desarrollo Web Frontend Moderno y React',
    category: 'mundo-digital',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    price: 490,
    duration: 220,
    modality: 'Online',
    level: 'Avanzado',
    rating: 4.9,
    reviews: 215,
    shortDesc: 'Conviértete en desarrollador Frontend. Domina HTML5, CSS3, JavaScript ES6 y la librería más demandada del mercado: React.',
    longDesc: 'Este es el programa definitivo para dar el salto al sector tecnológico. Desde el diseño responsive hasta la creación de Single Page Applications robustas utilizando React. Trabajarás con proyectos prácticos que formarán tu portfolio profesional para presentarte a entrevistas de empleo en el sector digital.',
    syllabus: [
      { title: 'Módulo 1: Fundamentos de la Web moderna (HTML, CSS, Tailwind)', topics: ['Semántica HTML5 y SEO técnico', 'Sistemas Flexbox y Grid', 'Tailwind CSS para interfaces fluidas'] },
      { title: 'Módulo 2: Programación con JavaScript (ES6+)', topics: ['Variables, objetos y funciones avanzadas', 'Asincronía y peticiones a APIs externas', 'Manipulación interactiva del DOM'] },
      { title: 'Módulo 3: React y el paradigma de componentes', topics: ['Creación de componentes y paso de Props', 'Manejo del estado con Hooks (useState, useEffect)', 'Gestión de formularios e integraciones'] }
    ],
    features: ['Proyecto final real para tu portafolio', 'Tutorías personalizadas uno a uno', 'Acceso de por vida al campus virtual', 'Suscripción gratuita a herramientas de diseño'],
    target: 'Interesados en programación con conocimientos muy básicos de computación que buscan una reconversión profesional hacia uno de los perfiles más pagados.',
    opportunities: 'Desarrollador Frontend, maquetador web, consultor digital o programador React junior en agencias y multinacionales.'
  },
  {
    id: 'dig-02',
    title: 'Marketing Digital y Redes Sociales para Negocios',
    category: 'mundo-digital',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    price: 195,
    duration: 60,
    modality: 'Online',
    level: 'Iniciación',
    rating: 4.7,
    reviews: 93,
    shortDesc: 'Diseña estrategias exitosas en Instagram, TikTok, Facebook Ads y optimiza el posicionamiento SEO de tu negocio en Google.',
    longDesc: 'Aprende a vender más en internet utilizando las redes sociales. Este curso práctico te enseñará a crear contenido atractivo que conecte con tu cliente ideal, a optimizar tu presencia orgánica en buscadores (SEO) y a estructurar campañas publicitarias de pago eficientes en Facebook, Instagram y Google Ads sin desperdiciar presupuesto.',
    syllabus: [
      { title: 'Módulo 1: Estrategia de marca y diseño de contenidos', topics: ['Identificación de la audiencia', 'Copys que convierten', 'Herramientas de diseño rápido como Canva'] },
      { title: 'Módulo 2: Publicidad online de pago (Paid Ads)', topics: ['Campañas eficientes en Meta Business Suite', 'Definición de audiencias por intereses', 'Medición del Retorno de Inversión (ROI)'] }
    ],
    features: ['Acompañamiento en tu propio negocio', 'Análisis de casos reales de éxito', 'Acceso a un foro comunitario exclusivo', 'Plantillas de trabajo descargables'],
    target: 'Emprendedores, autónomos, creadores de contenido y profesionales del marketing tradicional que necesiten digitalizar sus estrategias y ventas.',
    opportunities: 'Community Manager independiente, especialista en publicidad digital, consultor de marketing o responsable de comunicación online.'
  },

  // Hostelería y alimentación
  {
    id: 'hos-01',
    title: 'Curso Profesional de Cocina Creativa y de Vanguardia',
    category: 'hosteleria',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80',
    price: 450,
    duration: 120,
    modality: 'Presencial',
    level: 'Intermedio',
    rating: 4.9,
    reviews: 67,
    shortDesc: 'Aprende técnicas culinarias avanzadas, emplatado artístico, texturizantes y gestión de menús rentables en alta cocina.',
    longDesc: 'Eleva tus habilidades culinarias al siguiente nivel. En este curso totalmente presencial en nuestras cocinas industriales profesionales, aprenderás técnicas vanguardistas de vacío, esferificaciones, emulsiones sorprendentes y técnicas de repostería avanzada. Además, aprenderás a gestionar el coste de plato (escandallo) para asegurar el éxito financiero.',
    syllabus: [
      { title: 'Módulo 1: Técnicas avanzadas de cocción y texturas', topics: ['Cocina a baja temperatura con roner', 'Uso técnico de agar-agar, gomas y espumas', 'Deshidrataciones y crujientes'] },
      { title: 'Módulo 2: Escandallos, gestión de almacén y menú engineering', topics: ['Cálculo estricto del coste por porción', 'Prevención del desperdicio alimentario', 'Diseño de cartas rentables'] }
    ],
    features: ['Clases 100% prácticas en cocina industrial', 'Ingredientes premium incluidos', 'Masterclass con chefs reconocidos', 'Bolsa de empleo en restaurantes colaboradores'],
    target: 'Cocineros activos que buscan actualizarse o apasionados de la cocina con conocimientos previos que aspiran a trabajar en hostelería de alto nivel.',
    opportunities: 'Cocinero profesional, jefe de partida, asesor gastronomía o creador de proyectos de catering selecto.'
  },

  // Educación
  {
    id: 'edu-01',
    title: 'Metodología Montessori aplicada en el Aula',
    category: 'educacion',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80',
    price: 290,
    duration: 90,
    modality: 'Online',
    level: 'Intermedio',
    rating: 4.8,
    reviews: 112,
    shortDesc: 'Conoce los principios, materiales pedagógicos y el rol de guía en la educación libre y respetuosa para la infancia.',
    longDesc: 'La pedagogía Montessori está revolucionando las escuelas infantiles y los hogares. Este curso te guiará detalladamente en la teoría del desarrollo infantil de María Montessori, la adecuación de los espacios de aprendizaje autónomos, el diseño de materiales manipulativos específicos y las estrategias de acompañamiento emocional no punitivas.',
    syllabus: [
      { title: 'Módulo 1: Fundamento filosófico y periodos sensibles', topics: ['La mente absorbente del niño', 'La importancia de la libertad guiada', 'El ambiente preparado: orden y estética'] },
      { title: 'Módulo 2: El rol de la guía y el asistente Montessori', topics: ['La observación objetiva y no intrusiva', 'El manejo del conflicto sin castigos', 'Presentación de materiales didácticos'] }
    ],
    features: ['Videos demostrativos reales con niños', 'Material descargable para diseño de aulas', 'Foro de debate con pedagogos expertos', 'Diploma de formación homologada homologable'],
    target: 'Profesores de educación infantil, educadores, psicólogos, pedagogos y padres interesados en educar bajo un modelo respetuoso y autónomo.',
    opportunities: 'Especialista en centros de educación alternativa, consultor familiar de crianza, formador o educador en escuelas infantiles Montessori.'
  },

  // Idiomas
  {
    id: 'idi-01',
    title: 'Inglés Profesional y de Negocios (B2 - C1)',
    category: 'idiomas',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80',
    price: 180,
    duration: 75,
    modality: 'Semipresencial',
    level: 'Avanzado',
    rating: 4.7,
    reviews: 142,
    shortDesc: 'Domina las presentaciones comerciales, redacción de correos ejecutivos, negociaciones internacionales y preparación de entrevistas.',
    longDesc: 'Supera de una vez por todas la barrera del idioma en el trabajo. Este curso te prepara para comunicarte de manera fluida y persuasiva en entornos empresariales globales. A través de dinámicas de juego de rol realistas, simularás juntas, cierres de venta, presentaciones ejecutivas y la defensa de proyectos en inglés de alto impacto corporativo.',
    syllabus: [
      { title: 'Módulo 1: Comunicación ejecutiva escrita y formal', topics: ['Redacción de emails de alto nivel', 'Elaboración de informes y propuestas financieras', 'Vocabulario clave para negociaciones comerciales'] },
      { title: 'Módulo 2: Interacciones orales y discursos de ventas', topics: ['Cómo estructurar un pitch persuasivo', 'Gestión de preguntas difíciles en una presentación', 'Llamadas de conferencia eficaces'] }
    ],
    features: ['Profesores nativos expertos en negocios', 'Simulación de exámenes de certificación oficial', 'Sesiones conversacionales en grupos reducidos', 'Corrección personalizada de textos ejecutivos'],
    target: 'Profesionales, mandos intermedios y estudiantes universitarios que ya posean base lingüística y requieran soltura en inglés técnico laboral.',
    opportunities: 'Facilidad de contratación en multinacionales, capacidad para liderar equipos internacionales o negociar con proveedores extranjeros.'
  },

  // Prevención de Riesgos Laborales
  {
    id: 'prl-01',
    title: 'Prevención de Riesgos en la Construcción',
    category: 'prl',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
    price: 120,
    duration: 20,
    modality: 'Presencial',
    level: 'Iniciación',
    rating: 4.5,
    reviews: 310,
    shortDesc: 'Curso homologado obligatorio para la obtención de la tarjeta profesional de la construcción (TPC). Cumple con la normativa.',
    longDesc: 'Este curso cubre las exigencias legales del Convenio General del Sector de la Construcción. Los alumnos obtendrán los conocimientos teóricos y preventivos necesarios para identificar los riesgos presentes en obras, aprenderán a usar correctamente los equipos de protección individual (EPIS) y colectivos, y sabrán actuar ante emergencias.',
    syllabus: [
      { title: 'Módulo 1: Conceptos básicos de seguridad y salud', topics: ['Marco legislativo de la prevención', 'Derechos y deberes de trabajadores y empresarios', 'Riesgos generales en las obras'] },
      { title: 'Módulo 2: Técnicas preventivas específicas', topics: ['Trabajos en altura e instalación de andamios', 'Riesgo eléctrico y manejo de herramientas', 'Protocolos ante caídas e incidentes climáticos'] }
    ],
    features: ['Válido y homologado para la TPC', 'Docentes con amplia experiencia en obra activa', 'Aula equipada con material real preventivo', 'Tramitación de documentación rápida y sencilla'],
    target: 'Operarios de construcción, albañiles, pintores, fontaneros, electricistas y cualquier profesional que deba trabajar de forma física en obras.',
    opportunities: 'Habilitación inmediata legal para trabajar en obras de edificación e ingeniería civil en toda España.'
  },

  // LOPD
  {
    id: 'lopd-01',
    title: 'Delegado de Protección de Datos (DPD) Avanzado',
    category: 'lopd',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
    price: 320,
    duration: 100,
    modality: 'Online',
    level: 'Avanzado',
    rating: 4.8,
    reviews: 55,
    shortDesc: 'Prepárate para asumir el rol de Delegado de Protección de Datos obligado por la ley en empresas e instituciones.',
    longDesc: 'La legislación europea de privacidad exige que miles de empresas cuenten con un DPD / DPO calificado. Con este programa dominarás los fundamentos legales del RGPD, los procedimientos de auditorías, el diseño del registro de actividades de tratamiento (RAT) y los canales de comunicación de brechas de seguridad ante las agencias correspondientes.',
    syllabus: [
      { title: 'Módulo 1: El nuevo marco legal y derechos ARSULIPO', topics: ['La normativa europea y española de protección de datos', 'Derecho al olvido, portabilidad y limitación', 'El consentimiento expreso y las bases legitimadoras'] },
      { title: 'Módulo 2: Análisis de riesgos y evaluaciones de impacto', topics: ['Identificación de amenazas sobre datos personales', 'Mitigación mediante medidas organizativas', 'El rol consultivo y supervisor del DPD'] }
    ],
    features: ['Preparación para Certificación de la AEPD', 'Estudios de caso sobre multas históricas', 'Material con plantillas de contratos y adendas', 'Clases online con abogados en ejercicio activo'],
    target: 'Abogados, graduados sociales, consultores de empresa, informáticos de sistemas y responsables de recursos humanos que deseen especializarse.',
    opportunities: 'Delegado de Protección de Datos interno o externo, consultor de cumplimiento normativo (compliance officer) o asesor corporativo.'
  },

  // Habilidades
  {
    id: 'hab-01',
    title: 'Liderazgo de Equipos y Gestión del Tiempo',
    category: 'habilidades',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80',
    price: 150,
    duration: 40,
    modality: 'Online',
    level: 'Intermedio',
    rating: 4.9,
    reviews: 188,
    shortDesc: 'Aprende metodologías ágiles, resolución de conflictos, delegación productiva y técnicas para triplicar tu enfoque diario.',
    longDesc: 'El éxito profesional hoy depende de tus habilidades blandas. Este curso está diseñado para enseñarte a organizar tu día a día evitando ladrones del tiempo, planificando proyectos con marcos de trabajo modernos (Scrum/Kanban) y liderando personas con inteligencia emocional y asertividad, logrando equipos motivados y cohesionados.',
    syllabus: [
      { title: 'Módulo 1: Organización personal de alta productividad', topics: ['Método Getting Things Done (GTD) y bloques de tiempo', 'Matriz de Eisenhower para priorización', 'Uso inteligente de herramientas como Notion o Trello'] },
      { title: 'Módulo 2: Comunicación de liderazgo y sinergias de equipo', topics: ['Delegación efectiva y feedback constructivo', 'Resolución pacífica de roces en el equipo', 'Motivación no económica de trabajadores'] }
    ],
    features: ['Plan de acción personal editable', 'Acceso a un test de perfil de liderazgo', 'Casos prácticos interactivos animados', 'Clases de soporte grabadas para repasar'],
    target: 'Jefes de equipo recién promovidos, directores de departamento, fundadores de startups y profesionales con alta carga laboral saturados.',
    opportunities: 'Facilidad para postular a puestos gerenciales, de dirección de proyectos (Project Manager) y mejora del clima laboral de su actual empresa.'
  },

  // Salud emocional y bienestar
  {
    id: 'sal-01',
    title: 'Gestión del Estrés Laboral y Mindfulness',
    category: 'salud-bienestar',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80',
    price: 135,
    duration: 30,
    modality: 'Online',
    level: 'Iniciación',
    rating: 4.8,
    reviews: 79,
    shortDesc: 'Aprende técnicas científicas de control de ansiedad, respiración consciente y hábitos diarios para mantener la calma en el caos.',
    longDesc: 'El estrés y el desgaste (burnout) causan miles de bajas laborales al año. A través de este curso eminentemente práctico con fundamentos de neurociencia cognitiva, aprenderás a identificar los disparadores del estrés y adquirirás un set de herramientas de mindfulness y respiración diafragmática que podrás aplicar en solo 5 minutos en tu escritorio de trabajo.',
    syllabus: [
      { title: 'Módulo 1: Fisiología de la ansiedad y el estrés', topics: ['Entender qué le pasa a nuestro cerebro ante la amenaza', 'Síntomas físicos del burnout crónico', 'Autoevaluación del nivel de estrés'] },
      { title: 'Módulo 2: Técnicas de Mindfulness y hábitos restauradores', topics: ['Ejercicios guiados de atención plena al respirar', 'El diseño de una rutina matutina equilibrada', 'Higiene del sueño para reparar el sistema nervioso'] }
    ],
    features: ['Audios de meditación descargables de por vida', 'Guía de ejercicios ergonómicos de oficina', 'Diario digital de autoconocimiento', 'Soporte con un instructor certificado'],
    target: 'Cualquier persona que se sienta abrumada por el volumen de tareas diarias, profesionales sometidos a alta presión o estudiantes opositores.',
    opportunities: 'Mejora drástica de la calidad de vida diaria, concentración agudizada, mayor productividad laboral e inteligencia emocional robusta.'
  },

  // Inmobiliaria
  {
    id: 'inm-01',
    title: 'Gestor Comercial y Asesor Inmobiliario',
    category: 'inmobiliaria',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80',
    price: 260,
    duration: 80,
    modality: 'Semipresencial',
    level: 'Iniciación',
    rating: 4.7,
    reviews: 62,
    shortDesc: 'Descubre las técnicas de captación en exclusiva, valoración del mercado de vivienda, y técnicas psicológicas de cierre.',
    longDesc: 'El sector inmobiliario es uno de los más dinámicos de la economía. Este curso ofrece el mapa exacto para arrancar tu agencia o ser contratado por firmas importantes. Aprenderás a tasar propiedades mediante herramientas profesionales, técnicas de captación telefónica en frío que rompen barreras y técnicas de negociación ganar-ganar para firmar con comisiones atractivas.',
    syllabus: [
      { title: 'Módulo 1: Valoración de inmuebles y mercado', topics: ['Criterios técnicos para valorar pisos y locales', 'Análisis comparativo de mercado (ACM)', 'Estudio del registro de la propiedad'] },
      { title: 'Módulo 2: El arte de la captación y negociación', topics: ['Tácticas para obtener exclusivas de propietarios', 'Preparación de "Open House" y visitas exitosas', 'Aspectos jurídicos: contratos de arras y firmas ante notario'] }
    ],
    features: ['Modelos de contratos legales validados', 'Taller presencial de simulación de visitas', 'Acceso a un grupo selecto de agencias', 'Guía de tasación rápida en PDF'],
    target: 'Personas extrovertidas que deseen incursionar en un mercado lucrativo, comerciales de otros sectores o nuevos emprendedores inmobiliarios.',
    opportunities: 'Agente inmobiliario independiente, asesor en inmobiliarias consolidadas, captador de propiedades o promotor.'
  },

  // Atención al cliente
  {
    id: 'cli-01',
    title: 'Excelencia y Atención al Cliente Omnicanal',
    category: 'atencion-cliente',
    image: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&w=600&q=80',
    price: 140,
    duration: 45,
    modality: 'Online',
    level: 'Iniciación',
    rating: 4.6,
    reviews: 73,
    shortDesc: 'Aprende a gestionar con éxito la atención por WhatsApp Business, chat online, teléfono y redes sociales con empatía y rapidez.',
    longDesc: 'Hoy los clientes no solo llaman por teléfono: escriben, tuitean e interactúan. En esta formación se analizan los protocolos modernos de atención al cliente omnicanal. Conocerás cómo responder comentarios negativos con educación constructiva y a resolver dudas de venta instantáneamente por mensajería logrando la fidelización de marca.',
    syllabus: [
      { title: 'Módulo 1: La psicología del consumidor digital', topics: ['Por qué importa la inmediatez sin perder calidad', 'El tono de voz corporativo según el canal', 'Atención por WhatsApp Business e hilos públicos'] },
      { title: 'Módulo 2: Técnicas de resolución de roces difíciles', topics: ['La técnica del "Agradecimiento y re-dirección"', 'Cómo transformar un cliente enojado en un embajador', 'Gestión de reembolsos y compensaciones'] }
    ],
    features: ['Manual de respuestas prediseñadas editable', 'Uso simulado de plataformas Helpdesk', 'Casos prácticos con grabaciones reales', 'Evaluación interactiva amena'],
    target: 'Profesionales del retail, agentes de Call Center, secretarios y personal que se comunique con clientes de forma continuada en cualquier sector.',
    opportunities: 'Agente de atención al cliente senior, especialista de Helpdesk, responsable de experiencia del consumidor (Customer Success).'
  },

  // Estética y masajes
  {
    id: 'est-01',
    title: 'Quiromasaje y Terapias Manuales Relajantes',
    category: 'estetica-masajes',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80',
    price: 360,
    duration: 110,
    modality: 'Presencial',
    level: 'Iniciación',
    rating: 4.9,
    reviews: 84,
    shortDesc: 'Conviértete en terapeuta corporal. Aprende anatomy básica del masaje, maniobras de amasamiento, presiones y aceites.',
    longDesc: 'Clases eminentemente prácticas implantidas por masajistas de nuestro centro. Conocerás con precisión la musculatura corporal, la correcta postura del terapeuta para evitar lesiones y un abanico amplio de manipulaciones: desde el vaciado venoso hasta fricciones sedantes que alivian la tensión física acumulada en el día a día.',
    syllabus: [
      { title: 'Módulo 1: Anatomía descriptiva para el masaje', topics: ['Estructura ósea básica y grupos musculares mayores', 'Indicaciones y contraindicaciones estrictas', 'Higiene del espacio y camilla profesional'] },
      { title: 'Módulo 2: Maniobras fundamentales paso a paso', topics: ['Técnicas de roce, amasamiento y percusión', 'Masaje lumbar y cervical profundo', 'Uso de aromaterapia y aceites naturales portadores'] }
    ],
    features: ['Camillas individuales durante el curso', 'Aceites de masaje de grado profesional incluidos', 'Prácticas voluntarias con usuarios reales', 'Certificado técnico del centro'],
    target: 'Interesados en las terapias naturales, la estética integral o fisioterapeutas junior que deseen incorporar técnicas de relajación pura.',
    opportunities: 'Masajista en spas urbanos, hoteles turísticos, centros de estética, gimnasios o autoempleo abriendo su propia cabina.'
  },

  // Servicios de Limpieza
  {
    id: 'lim-01',
    title: 'Desinfección y Limpieza Hospitalaria',
    category: 'limpieza',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80',
    price: 110,
    duration: 35,
    modality: 'Semipresencial',
    level: 'Intermedio',
    rating: 4.6,
    reviews: 51,
    shortDesc: 'Aprende protocols químicos de desinfección, limpieza de quirófanos y control de patógenos en centros sanitarios.',
    longDesc: 'La limpieza en el ámbito sanitario es un pilar de seguridad de salud pública. Este curso capacita técnicamente a los alumnos en el uso de maquinaria pesada, diluciones de desinfectantes de grado médico, control estricto de la contaminación cruzada y los trajes de protección EPI recomendados para áreas de alto riesgo biológico como unidades de cuidados intensivos o quirófanos.',
    syllabus: [
      { title: 'Módulo 1: Principios químicos y maquinaria técnica', topics: ['Clasificación de desinfectantes y biocidas', 'Frecuencia de arrastre y técnicas de barrido húmedo', 'Fichas de seguridad química obligatorias (FDS)'] },
      { title: 'Módulo 2: Protocolo específico de áreas críticas', topics: ['La limpieza de quirófanos entre cirugías', 'Manejo de residuos biosanitarios del grupo III', 'Zonificación de riesgos sanitarios'] }
    ],
    features: ['Prácticas con materiales químicos reales', 'Curso adaptado a normativas vigentes', 'Diploma técnico de alta empleabilidad', 'Bolsa de trabajo para contratas públicas'],
    target: 'Personal de limpieza que busque especializarse y optar a empleos estables y mejor remunerados en clínicas u hospitales de la red pública.',
    opportunities: 'Operario de desinfección en hospitales, laboratorios, clínicas odontológicas, residencias médicas o industrias de alimentos.'
  },

  // Escaparatismo
  {
    id: 'esc-01',
    title: 'Visual Merchandising y Escaparatismo',
    category: 'escaparatismo',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
    price: 210,
    duration: 50,
    modality: 'Presencial',
    level: 'Iniciación',
    rating: 4.8,
    reviews: 39,
    shortDesc: 'Aprende a capturar la atención de los transeúntes. Iluminación, composición cromática, montaje físico de estructuras y psicología.',
    longDesc: 'Un escaparate es la primera línea de venta de un comercio. En este curso presencial y lleno de creatividad, te enseñaremos a utilizar la luz de forma dramática, a componer con las reglas del tercio y simetría, a escoger materiales con presupuestos ajustados y a contar historias visuales que obliguen a las personas a detenerse frente a la tienda y entrar.',
    syllabus: [
      { title: 'Módulo 1: Psicología del escaparate y composición', topics: ['Recorridos visuales naturales de las personas', 'El círculo cromático y combinaciones estimulantes', 'Tipos de escaparates (abiertos, closed, de nicho)'] },
      { title: 'Módulo 2: Prácticas de diseño de estructuras reales', topics: ['Técnicas de iluminación con focos focalizados', 'Uso de maniquíes y soportes abstractos', 'Presupuestos de materiales reciclados e innovadores'] }
    ],
    features: ['Acceso a un taller físico de maquetas en escala real', 'Análisis práctico de tiendas famosas de la ciudad', 'Creación de un dossier personal para captar clientes', 'Docentes interioristas profesionales'],
    target: 'Propietarios de tiendas locales que deseen relanzar su imagen, estudiantes de diseño, dependientes de moda que busquen ascensos.',
    opportunities: 'Escaparatista freelance, diseñador visual para marcas de retail nacional, asesor de imagen para tiendas de alta costura o de mobiliario.'
  },

  // Psicología
  {
    id: 'psi-01',
    title: 'Intervención en Ansiedad e Inteligencia Emocional',
    category: 'psicologia',
    image: 'https://images.unsplash.com/photo-1527137341206-1a2ab81409f2?auto=format&fit=crop&w=600&q=80',
    price: 310,
    duration: 90,
    modality: 'Online',
    level: 'Avanzado',
    rating: 4.8,
    reviews: 81,
    shortDesc: 'Domina los modelos cognitivos, las técnicas de aceptación y compromiso, y estrategias terapéuticas de reestructuración.',
    longDesc: 'Este es un programa especializado para dotar al alumno de herramientas prácticas de intervención psicológica. Analizaremos a fondo el modelo de Aaron Beck para la ansiedad y la depresión, las terapias de tercera generación como el Mindfulness y ACT (Aceptación y Compromiso), y las pautas para entrenar la resiliencia en pacientes de cualquier rango de edad.',
    syllabus: [
      { title: 'Módulo 1: La respuesta de ansiedad en la sociedad moderna', topics: ['Bases fisiológicas e hiperactivación cognitiva', 'Evaluación mediante inventarios y tests psicológicos', 'Diferencia entre ansiedad adaptativa y trastornos clínicamente diagnosticados'] },
      { title: 'Módulo 2: Herramientas prácticas de terapia cognitiva', topics: ['Técnicas de reestructuración cognitiva paso a paso', 'Exposición controlada e inundación virtual', 'Planificación de sesiones de entrenamiento emocional'] }
    ],
    features: ['Clases dirigidas por psicólogos clínicos colegiados', 'Acceso a artículos de investigación traducidos', 'Ejercicios interactivos con grabaciones simuladas', 'Certificado académico de alta especialización'],
    target: 'Graduados o estudiantes avanzados de Psicología, Psiquiatría, Trabajo Social, Terapia Ocupacional o coaches certificados homologables.',
    opportunities: 'Especialista en consulta privada, apoyo en centros de salud integral, formador en talleres corporativos contra el estrés laboral.'
  }
];

// Fallback high-quality stock images mapping for general categories
const CATEGORY_IMAGES: Record<string, string> = {
  'sanidad': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80',
  'hosteleria': 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80',
  'inmobiliaria': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80',
  'mundo-digital': 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
  'psicologia': 'https://images.unsplash.com/photo-1527137341206-1a2ab81409f2?auto=format&fit=crop&w=600&q=80',
  'limpieza': 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80',
  'educacion': 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80',
  'escaparatismo': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
  'atencion-cliente': 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&w=600&q=80',
  'estetica-masajes': 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80',
  'idiomas': 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80',
  'lopd': 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
  'prl': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
  'habilidades': 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80',
  'salud-bienestar': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80'
};

// Fill fallbacks
CATEGORIES.forEach(cat => {
  const hasCourse = COURSES.some(c => c.category === cat.id);
  if (!hasCourse) {
    COURSES.push({
      id: `fallback-${cat.id}`,
      title: `Curso Superior en ${cat.name}`,
      category: cat.id,
      image: CATEGORY_IMAGES[cat.id] || 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80',
      price: 190,
      duration: 60,
      modality: 'Online',
      level: 'Intermedio',
      rating: 4.7,
      reviews: 24,
      shortDesc: `Consigue el éxito en el sector de ${cat.name} con un programa de formación flexible, diseñado por docentes en activo de la industria.`,
      longDesc: `La especialización en ${cat.name} se ha convertido en una prioridad empresarial muy alta. Este completo itinerario formativo te prepara desde la base y aborda los aspectos fundamentales requeridos para desempeñar tareas de responsabilidad de forma excelente.`,
      syllabus: [
        { title: `Módulo 1: Introducción esencial y Fundamentos de ${cat.name}`, topics: ['Marco conceptual', 'Situación del mercado y demandas actuales', 'Primeros pasos y terminología clave'] },
        { title: 'Módulo 2: Técnicas de Trabajo Avanzadas y Aplicación', topics: ['Desarrollo práctico y flujos de trabajo eficientes', 'Estudio de casos reales prácticos', 'Resolución de problemas cotidianos'] }
      ],
      features: ['Formación flexible adaptada a tu ritmo', 'Tutores disponibles diariamente para resolver dudas', 'Diploma oficial de nuestro centro', 'Bolsa de empleo exclusiva para estudiantes'],
      target: `Cualquier persona dispuesta a dar un salto profesional cualitativo y adentrarse en el sector de ${cat.name} con garantías.`,
      opportunities: `Gestor de proyectos especializados, consultor técnico, operario calificado o profesional autónomo.`
    });
  }
});

CATEGORIES.forEach(cat => {
  cat.count = COURSES.filter(c => c.category === cat.id).length;
});

// ==========================================
// REACT APPLICATION MAIN COMPONENT
// ==========================================
export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showDropdownSearch, setShowDropdownSearch] = useState<boolean>(false);

  const [modalityFilter, setModalityFilter] = useState<string>('All');
  const [levelFilter, setLevelFilter] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(500);

  const [infoModalOpen, setInfoModalOpen] = useState<boolean>(false);
  const [modalCourse, setModalCourse] = useState<Course | null>(null);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormDataState>({ name: '', email: '', phone: '', message: '', consent: false });

  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeAccordionIndex, setActiveAccordionIndex] = useState<number | null>(0);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setSearchQuery('');
    setCurrentPage('home');
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const navigateToCategory = (catId: string) => {
    setSelectedCategoryId(catId);
    setModalityFilter('All');
    setLevelFilter('All');
    setPriceRange(500);
    setCurrentPage('category');
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const navigateToCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    setActiveAccordionIndex(0);
    setCurrentPage('course');
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const navigateToContact = () => {
    setCurrentPage('contact');
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return COURSES.filter(course => 
      course.title.toLowerCase().includes(query) || 
      course.shortDesc.toLowerCase().includes(query)
    ).slice(0, 5);
  }, [searchQuery]);

  const filteredCourses = useMemo(() => {
    return COURSES.filter(course => {
      if (course.category !== selectedCategoryId) return false;
      if (modalityFilter !== 'All' && course.modality !== modalityFilter) return false;
      if (levelFilter !== 'All' && course.level !== levelFilter) return false;
      if (course.price > priceRange) return false;
      return true;
    });
  }, [selectedCategoryId, modalityFilter, levelFilter, priceRange]);

  const selectedCategory = CATEGORIES.find(c => c.id === selectedCategoryId);
  const selectedCourse = COURSES.find(c => c.id === selectedCourseId);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.consent) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setTimeout(() => {
        setInfoModalOpen(false);
        setFormSubmitted(false);
        setFormData({ name: '', email: '', phone: '', message: '', consent: false });
      }, 3000);
    }, 500);
  };

  const openInfoRequestModal = (course: Course | null) => {
    setModalCourse(course);
    setFormData(prev => ({
      ...prev,
      message: course ? `Me gustaría solicitar más información sobre el curso: ${course.title}.` : 'Me gustaría recibir información general sobre el centro.'
    }));
    setInfoModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-[#800020] selection:text-white">
      
      {/* ==========================================
          HEADER & NAVIGATION
          ========================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <div 
              onClick={navigateToHome} 
              className="flex items-center space-x-3 cursor-pointer group"
            >
              <div 
                className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-md transition-transform group-hover:scale-105"
                style={{ backgroundColor: BURGUNDY }}
              >
                FC
              </div>
              <div>
                <span className="block text-xl font-bold tracking-tight text-slate-900 group-hover:text-[#800020] transition-colors">
                  FORMA<span style={{ color: BURGUNDY }}>CENTRO</span>
                </span>
                <span className="block text-[10px] text-slate-400 font-bold tracking-widest uppercase">
                  Centro de Formación Profesional
                </span>
              </div>
            </div>

            {/* Desktop Navbar Search */}
            <div className="hidden md:block relative w-64 lg:w-96 mx-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar cursos..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowDropdownSearch(true);
                  }}
                  onFocus={() => setShowDropdownSearch(true)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-full text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#800020] focus:border-[#800020] transition-all"
                />
                <Search className="absolute left-3.5 top-2.5 h-4.5 w-4.5 text-slate-400" />
                {searchQuery && (
                  <button 
                    onClick={() => { setSearchQuery(''); setShowDropdownSearch(false); }}
                    className="absolute right-3.5 top-2.5 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Autocomplete Search Dropdown */}
              {showDropdownSearch && searchQuery.trim() && (
                <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden">
                  <div className="p-3 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Sugerencias de Cursos</span>
                    <button 
                      onClick={() => setShowDropdownSearch(false)}
                      className="text-xs text-[#800020] hover:underline"
                    >
                      Cerrar
                    </button>
                  </div>
                  {searchResults.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                      {searchResults.map((course) => (
                        <div 
                          key={course.id}
                          onClick={() => {
                            navigateToCourse(course.id);
                            setShowDropdownSearch(false);
                          }}
                          className="p-3 hover:bg-slate-50 cursor-pointer transition-colors flex items-center justify-between group"
                        >
                          <div className="flex-1 pr-4">
                            <h4 className="text-sm font-semibold text-slate-900 group-hover:text-[#800020] transition-colors line-clamp-1">{course.title}</h4>
                            <p className="text-xs text-slate-500 line-clamp-1">{course.shortDesc}</p>
                          </div>
                          <span 
                            className="text-xs font-bold px-2 py-1 rounded bg-[#800020]/10 text-[#800020] shrink-0"
                          >
                            {course.price} €
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-sm text-slate-500">
                      No se encontraron cursos para "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Desktop Nav Items */}
            <nav className="hidden lg:flex space-x-8 items-center font-semibold text-slate-600">
              <button 
                onClick={navigateToHome}
                className={`transition-all py-2 border-b-2 hover:text-[#800020] ${currentPage === 'home' ? 'border-[#800020] text-[#800020]' : 'border-transparent'}`}
              >
                Inicio
              </button>
              <div className="relative group/menu">
                <button 
                  className={`transition-all py-2 flex items-center space-x-1 hover:text-[#800020] ${currentPage === 'category' ? 'text-[#800020]' : ''}`}
                >
                  <span>Sectores</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                {/* Dropdown Menu categories */}
                <div className="absolute right-0 w-80 bg-white shadow-2xl rounded-2xl p-4 border border-slate-100 hidden group-hover/menu:grid grid-cols-1 gap-1 z-50">
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 pb-2 border-b border-slate-100">Áreas Académicas</h3>
                  <div className="max-h-80 overflow-y-auto pt-2 space-y-1">
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => navigateToCategory(cat.id)}
                        className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-[#800020]/5 hover:text-[#800020] transition-all flex items-center space-x-2.5"
                      >
                        <span className="text-base shrink-0">{cat.icon}</span>
                        <span className="truncate">{cat.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <button 
                onClick={navigateToContact}
                className={`transition-all py-2 border-b-2 hover:text-[#800020] ${currentPage === 'contact' ? 'border-[#800020] text-[#800020]' : 'border-transparent'}`}
              >
                Contacto
              </button>
              <button 
                onClick={() => openInfoRequestModal(null)}
                style={{ backgroundColor: BURGUNDY }}
                className="text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-95 transition-all shadow-md shadow-red-950/10 active:scale-95"
              >
                Pedir Asesoramiento
              </button>
            </nav>

            {/* Mobile menu button */}
            <div className="flex lg:hidden items-center space-x-2">
              <button 
                onClick={() => openInfoRequestModal(null)}
                style={{ backgroundColor: BURGUNDY }}
                className="text-white px-4 py-2 rounded-full text-xs font-semibold hover:opacity-90 transition-all shadow-md shadow-red-950/10"
              >
                Pedir Info
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white">
            <div className="px-4 pt-4 pb-6 space-y-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar cursos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#800020] focus:border-[#800020]"
                />
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                {searchQuery.trim() && (
                  <div className="absolute left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-50 max-h-48 overflow-y-auto">
                    {searchResults.map((course) => (
                      <div 
                        key={course.id}
                        onClick={() => {
                          navigateToCourse(course.id);
                          setSearchQuery('');
                        }}
                        className="p-3 hover:bg-slate-50 border-b border-slate-100 text-sm cursor-pointer"
                      >
                        <p className="font-semibold text-slate-900">{course.title}</p>
                        <p className="text-xs text-[#800020]">{course.price} €</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <button
                  onClick={navigateToHome}
                  className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold text-slate-900 hover:bg-slate-50"
                >
                  Inicio
                </button>
                <div className="py-2">
                  <span className="block px-3 pb-2 text-xs font-bold text-slate-400 uppercase tracking-widest">Sectores Formativos</span>
                  <div className="grid grid-cols-2 gap-1 px-2 max-h-60 overflow-y-auto">
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => navigateToCategory(cat.id)}
                        className="text-left px-2 py-1.5 rounded text-xs text-slate-700 hover:bg-[#800020]/5 hover:text-[#800020]"
                      >
                        {cat.icon} {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={navigateToContact}
                  className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold text-slate-900 hover:bg-slate-50"
                >
                  Contacto
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ==========================================
          MAIN BODY CONTAINER WITH ROUTER STATE
          ========================================== */}
      <main className="flex-grow">
        
        {/* ==========================================
            PÁGINA: HOME
            ========================================== */}
        {currentPage === 'home' && (
          <div>
            
            {/* New Ultra-Modern Hero Section */}
            <div className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-slate-50 py-16 lg:py-24">
              
              {/* Modern ambient blurred circles */}
              <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full bg-rose-200/30 blur-3xl pointer-events-none -z-10" />
              <div className="absolute bottom-10 right-1/4 w-96 h-96 rounded-full bg-[#800020]/5 blur-3xl pointer-events-none -z-10" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                
                {/* Hero Top Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                  
                  {/* Left Column: Core Value Proposition */}
                  <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
                    
                    {/* Glowing status tag - Optimized with responsive sizing and text */}
                    <div className="inline-flex items-center space-x-2 bg-white border border-slate-100 shadow-sm px-3 sm:px-4 py-2 rounded-full hover:shadow-md transition-all max-w-full">
                      <span className="flex h-2 w-2 relative shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-600 truncate">
                        <span className="inline sm:hidden">Matrícula Abierta 2026</span>
                        <span className="hidden sm:inline">Inscripciones abiertas para la Convocatoria de 2026</span>
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" width={14} height={14} />
                    </div>

                    {/* Highly responsive advanced typography */}
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight">
                      La formación que las <br className="hidden sm:block"/>
                      <span className="text-[#800020] relative inline-block">
                        empresas buscan
                        <span className="absolute left-0 right-0 bottom-1.5 h-3 bg-[#800020]/10 -z-10"></span>
                      </span>, a tu alcance.
                    </h1>

                    <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                      Impulsa tu carrera con nuestro catálogo de cursos profesionales homologados. Domina habilidades de alta empleabilidad con formación online, presencial o semipresencial.
                    </p>

                    {/* Integrated Quick Search Control inside hero */}
                    <div className="max-w-xl mx-auto lg:mx-0 p-2 bg-white rounded-2xl shadow-xl border border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                      <div className="flex-1 relative flex items-center pl-3">
                        <Search className="h-5 w-5 text-slate-400 mr-2.5 shrink-0" width={20} height={20} />
                        <input 
                          type="text" 
                          placeholder="¿Qué te gustaría aprender hoy?"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full py-2.5 text-sm bg-transparent border-0 focus:outline-none focus:ring-0 text-slate-800"
                        />
                      </div>
                      <button 
                        onClick={() => {
                          if (searchQuery.trim()) {
                            // Find the first course with match or navigate to a broad digital sector
                            const match = COURSES.find(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()));
                            if (match) {
                              navigateToCourse(match.id);
                            } else {
                              navigateToCategory('mundo-digital');
                            }
                          } else {
                            navigateToCategory('mundo-digital');
                          }
                        }}
                        style={{ backgroundColor: BURGUNDY }}
                        className="px-6 py-3 rounded-xl text-white font-bold text-sm shadow-md shadow-red-950/20 hover:opacity-95 transition-all text-center"
                      >
                        Buscar Curso
                      </button>
                    </div>

                    {/* Quick filter pills */}
                    <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-2">
                      <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider self-center mr-2">Sectores Populares:</span>
                      {CATEGORIES.slice(0, 4).map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => navigateToCategory(cat.id)}
                          className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-600 hover:border-[#800020] hover:text-[#800020] transition-all"
                        >
                          {cat.icon} {cat.name}
                        </button>
                      ))}
                    </div>

                    {/* Trust Indicators */}
                    <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
                      <div>
                        <span className="block text-2xl font-extrabold text-[#800020]">15+</span>
                        <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Sectores</span>
                      </div>
                      <div>
                        <span className="block text-2xl font-extrabold text-[#800020]">95%</span>
                        <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Empleabilidad</span>
                      </div>
                      <div>
                        <span className="block text-2xl font-extrabold text-[#800020]">+10K</span>
                        <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Alumnos</span>
                      </div>
                    </div>

                  </div>

                  {/* Right Column: Modern Overlapping Mock-up Layout */}
                  <div className="lg:col-span-5 relative mt-8 lg:mt-0">
                    
                    {/* Glowing Accent Ring behind */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#800020]/20 to-pink-500/10 rounded-3xl blur-2xl transform -rotate-6 scale-105 pointer-events-none -z-10" />

                    {/* Main Overlapping visual mock */}
                    <div className="bg-white border border-slate-100 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
                      
                      {/* Interactive mock user dashboard status bar */}
                      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                        <div className="flex items-center space-x-2.5">
                          <div className="w-8 h-8 rounded-full bg-[#800020]/10 flex items-center justify-center">
                            <span className="text-xs font-bold text-[#800020]">AL</span>
                          </div>
                          <div>
                            <span className="block text-xs font-bold text-slate-900">Portal del Estudiante</span>
                            <span className="block text-[10px] text-emerald-500 font-semibold">Sesión Activa</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-700">Convocatoria Activa</span>
                      </div>

                      {/* Highlighted Stock Image visual feature card */}
                      <div className="relative rounded-2xl overflow-hidden h-44 shadow-md group">
                        <img 
                          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80" 
                          alt="Estudiantes trabajando"
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex flex-col justify-end p-4 text-white" />
                      </div>

                      {/* Mock Interactive Lesson progression */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-800">Módulo de Práctica Clínica</span>
                          <span className="font-bold text-[#800020]">65% Completado</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-[#800020] h-full rounded-full w-2/3" />
                        </div>
                      </div>

                      {/* Interactive callouts */}
                      <div className="bg-[#800020]/5 rounded-xl p-3.5 border border-[#800020]/10 flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-2.5">
                          <TrendingUp className="h-4.5 w-4.5 text-[#800020]" width={18} height={18} />
                          <span className="font-bold text-slate-700">Doble titulación disponible</span>
                        </div>
                        <span onClick={() => openInfoRequestModal(null)} className="text-[#800020] font-black hover:underline cursor-pointer">Ver más →</span>
                      </div>

                    </div>

                    {/* Floating mini badge widget */}
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center space-x-3 max-w-xs animate-bounce duration-1000">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="h-5 w-5" width={20} height={20} />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-900">Garantía Certificada</span>
                        <span className="block text-[10px] text-slate-400 font-semibold">Centros auditados por ISO 9001</span>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            </div>

            {/* Section: Categories grid redesigned to look like Premium widgets */}
            <section id="categories-section" className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#800020] bg-[#800020]/5 px-3 py-1 rounded-full">Sectores Formativos</span>
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                    Nuestras Especialidades de Formación Profesional
                  </h2>
                  <p className="text-base sm:text-lg text-slate-500">
                    Descubre nuestras 15 áreas académicas estructuradas para responder de inmediato a las demandas de contratación de la industria.
                  </p>
                  <div className="w-12 h-1.5 mx-auto rounded-full" style={{ backgroundColor: BURGUNDY }} />
                </div>

                {/* Highly redesigned 15 Categories Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                  {CATEGORIES.map((category) => (
                    <div
                      key={category.id}
                      onClick={() => navigateToCategory(category.id)}
                      className={`bg-slate-50/50 hover:bg-white rounded-2xl p-5 border border-slate-100 hover:border-[#800020]/20 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between group h-64 relative overflow-hidden`}
                    >
                      {/* Decorative internal card ambient background */}
                      <div className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full bg-gradient-to-tr from-[#800020]/5 to-transparent blur-xl group-hover:scale-150 transition-all duration-300 pointer-events-none" />

                      <div>
                        {/* Beautiful layered icon badge */}
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-all duration-300 shadow-sm border border-slate-100 bg-white">
                          {category.icon}
                        </div>
                        
                        <h3 className="font-extrabold text-slate-900 group-hover:text-[#800020] transition-colors line-clamp-2 text-sm sm:text-base leading-snug">
                          {category.name}
                        </h3>
                        
                        <p className="text-xs text-slate-400 mt-2.5 line-clamp-3 leading-normal">
                          {category.desc}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-4 relative z-10 bg-transparent">
                        <span className="text-xs font-bold text-[#800020]">
                          {category.count} {category.count === 1 ? 'curso activo' : 'cursos activos'}
                        </span>
                        
                        <div className="w-7 h-7 rounded-full bg-slate-100 group-hover:bg-[#800020] text-slate-400 group-hover:text-white flex items-center justify-center transition-all">
                          <ArrowUpRight className="h-4 w-4" width={16} height={16} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* Why study with us section */}
            <section className="py-20 bg-slate-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  
                  {/* Visual illustration / Stock image block */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#800020] rounded-3xl opacity-5 rotate-1" />
                    <div className="relative bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
                      
                      <div className="relative rounded-2xl overflow-hidden h-48">
                        <img 
                          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80" 
                          alt="Grupo de estudiantes en biblioteca moderna" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                      </div>

                      <h4 className="font-extrabold text-slate-900 text-lg border-b border-slate-100 pb-3 flex items-center">
                        <Award className="h-5.5 w-5.5 text-[#800020] mr-2" width={22} height={22} />
                        Garantías Académicas de Éxito
                      </h4>
                      
                      <div className="space-y-4">
                        <div className="flex space-x-3">
                          <div className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 shrink-0">
                            <Check className="h-3.5 w-3.5" width={14} height={14} />
                          </div>
                          <div>
                            <span className="block font-bold text-slate-800 text-sm">Certificación del Centro de Formación</span>
                            <span className="text-xs text-slate-400">Al finalizar obtienes un diploma homologado con alta validez en bolsas de empleo.</span>
                          </div>
                        </div>

                        <div className="flex space-x-3">
                          <div className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 shrink-0">
                            <Check className="h-3.5 w-3.5" width={14} height={14} />
                          </div>
                          <div>
                            <span className="block font-bold text-slate-800 text-sm">Formación Práctica</span>
                            <span className="text-xs text-slate-400">Todo el temario se orienta a proyectos prácticos similares al entorno laboral cotidiano.</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Text side */}
                  <div className="space-y-6">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Compromiso de Calidad</span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                      Metodología moderna orientada a conseguir tu empleo
                    </h2>
                    <p className="text-slate-500 text-base leading-relaxed">
                      Llevamos años formando profesionales capaces de responder a la transformación técnica e industrial actual de forma rápida y práctica.
                    </p>

                    <div className="grid grid-cols-2 gap-6 pt-4">
                      <div className="space-y-2">
                        <span className="block text-3xl font-extrabold text-[#800020]">+50</span>
                        <span className="block font-bold text-slate-800 text-sm">Profesionales en Activo</span>
                        <p className="text-xs text-slate-400">Especialistas que aplican en su labor diaria lo que te enseñan.</p>
                      </div>
                      <div className="space-y-2">
                        <span className="block text-3xl font-extrabold text-[#800020]">24/7</span>
                        <span className="block font-bold text-slate-800 text-sm">Campus Virtual Abierto</span>
                        <p className="text-xs text-slate-400">Estudia desde cualquier dispositivo a la hora que prefieras.</p>
                      </div>
                    </div>

                    <div className="pt-6">
                      <button 
                        onClick={() => navigateToContact()}
                        style={{ borderColor: BURGUNDY, color: BURGUNDY }}
                        className="border-2 px-8 py-3 rounded-full font-bold hover:bg-[#800020]/5 transition-all flex items-center space-x-2 text-sm"
                      >
                        <span>Conoce nuestras sedes presenciales</span>
                        <ChevronRight className="h-4 w-4" width={16} height={16} />
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            </section>

            {/* Featured Courses Redesigned with Unsplash Images */}
            <section className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
                  <div className="space-y-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Cursos Destacados</span>
                    <h2 className="text-3xl font-black text-slate-900">Programas de Alta Empleabilidad</h2>
                  </div>
                  <button 
                    onClick={() => navigateToCategory('mundo-digital')}
                    className="mt-4 md:mt-0 text-[#800020] font-bold text-sm flex items-center hover:underline"
                  >
                    <span>Ver catálogo completo</span>
                    <ChevronRight className="h-4 w-4 mr-1" width={16} height={16} />
                  </button>
                </div>

                {/* Course card display incorporating Unsplash Stock Photos */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {COURSES.slice(0, 3).map((course) => {
                    const cat = CATEGORIES.find(c => c.id === course.category);
                    return (
                      <div 
                        key={course.id}
                        className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                      >
                        
                        {/* Course Image Header replacing static dark theme */}
                        <div className="relative overflow-hidden h-48 w-full group">
                          <img 
                            src={course.image} 
                            alt={course.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent pointer-events-none" />
                          
                          {/* Badges on top of image */}
                          <div className="absolute top-4 left-4 z-10">
                            <span className="text-[10px] uppercase font-bold px-2.5 py-1 rounded-full bg-white/95 text-slate-900 shadow-sm">
                              {cat?.icon} {cat?.name}
                            </span>
                          </div>
                          
                          <div className="absolute top-4 right-4 z-10">
                            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 flex items-center space-x-1 shadow-sm">
                              <span>★</span>
                              <span>{course.rating}</span>
                            </span>
                          </div>
                        </div>

                        {/* Card body */}
                        <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                          <div>
                            <h3 className="font-extrabold text-slate-950 text-base leading-snug line-clamp-2 hover:text-[#800020] transition-colors cursor-pointer" onClick={() => navigateToCourse(course.id)}>
                              {course.title}
                            </h3>
                            <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                              {course.shortDesc}
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-3 text-xs text-slate-500 border-t border-b border-slate-100 py-3 mt-auto">
                            <div className="flex items-center space-x-2">
                              <Clock className="h-4 w-4 text-[#800020]/70" width={16} height={16} />
                              <span>{course.duration} Horas</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Layers className="h-4 w-4 text-[#800020]/70" width={16} height={16} />
                              <span>Nivel {course.level}</span>
                            </div>
                            <div className="flex items-center space-x-2 col-span-2">
                              <MapPin className="h-4 w-4 text-[#800020]/70" width={16} height={16} />
                              <span>Metodología: <strong>{course.modality}</strong></span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <div>
                              <span className="block text-[9px] text-slate-400 uppercase tracking-widest font-extrabold">Precio único</span>
                              <span className="text-2xl font-black text-slate-900">{course.price} €</span>
                            </div>
                            <button 
                              onClick={() => navigateToCourse(course.id)}
                              style={{ backgroundColor: BURGUNDY }}
                              className="text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:opacity-95 transition-all shadow-md active:scale-95"
                            >
                              Ver Ficha de Curso
                            </button>
                          </div>

                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>
            </section>

          </div>
        )}

        {/* ==========================================
            PÁGINA: CATEGORY DETAILS & LIST
            ========================================== */}
        {currentPage === 'category' && selectedCategory && (
          <div className="py-12 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Breadcrumb */}
              <nav className="text-xs font-semibold text-slate-500 mb-6 flex items-center space-x-2">
                <span className="hover:text-slate-700 cursor-pointer" onClick={navigateToHome}>Inicio</span>
                <ChevronRight className="h-3 w-3" width={12} height={12} />
                <span className="text-slate-400">Sectores</span>
                <ChevronRight className="h-3 w-3" width={12} height={12} />
                <span className="text-[#800020]">{selectedCategory.name}</span>
              </nav>

              {/* Category Header Card */}
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#800020]/5 text-3xl mb-2">
                    {selectedCategory.icon}
                  </div>
                  <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                    Cursos del área: <span style={{ color: BURGUNDY }}>{selectedCategory.name}</span>
                  </h1>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {selectedCategory.desc} Todos los programas están diseñados con base teórica robusta y prácticas profesionales para asegurar el éxito de tu aprendizaje.
                  </p>
                </div>
                <div className="bg-[#800020]/5 p-6 rounded-2xl text-center shrink-0 border border-[#800020]/10">
                  <span className="block text-4xl font-black text-[#800020]">{filteredCourses.length}</span>
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Cursos Disponibles</span>
                </div>
              </div>

              {/* Main Content: Sidebar Filters + Course Cards Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                
                {/* Filters Sidebar */}
                <div className="lg:col-span-1 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-6 h-fit sticky top-28">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <span className="font-bold text-slate-900 flex items-center">
                      <Filter className="h-4 w-4 mr-2 text-[#800020]" width={16} height={16} />
                      Filtros de Búsqueda
                    </span>
                    <button 
                      onClick={() => {
                        setModalityFilter('All');
                        setLevelFilter('All');
                        setPriceRange(500);
                      }}
                      className="text-xs text-[#800020] hover:underline font-bold"
                    >
                      Limpiar
                    </button>
                  </div>

                  {/* Modality Filter */}
                  <div className="space-y-3">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Modalidad</span>
                    <div className="space-y-2">
                      {['All', 'Online', 'Presencial', 'Semipresencial'].map((mod) => (
                        <label key={mod} className="flex items-center space-x-2 text-sm text-slate-700 cursor-pointer">
                          <input 
                            type="radio"
                            name="modality"
                            checked={modalityFilter === mod}
                            onChange={() => setModalityFilter(mod)}
                            className="text-[#800020] focus:ring-[#800020]"
                          />
                          <span>{mod === 'All' ? 'Todas las modalidades' : mod}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Level Filter */}
                  <div className="space-y-3">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Nivel</span>
                    <div className="space-y-2">
                      {['All', 'Iniciación', 'Intermedio', 'Avanzado'].map((lvl) => (
                        <label key={lvl} className="flex items-center space-x-2 text-sm text-slate-700 cursor-pointer">
                          <input 
                            type="radio"
                            name="level"
                            checked={levelFilter === lvl}
                            onChange={() => setLevelFilter(lvl)}
                            className="text-[#800020] focus:ring-[#800020]"
                          />
                          <span>{lvl === 'All' ? 'Todos los niveles' : lvl}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price budget Range filter */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-400 uppercase tracking-widest">Presupuesto Máximo</span>
                      <span className="font-bold text-[#800020]">{priceRange} €</span>
                    </div>
                    <input 
                      type="range"
                      min="100"
                      max="500"
                      step="20"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full accent-[#800020]"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                      <span>100 €</span>
                      <span>300 €</span>
                      <span>500 €</span>
                    </div>
                  </div>

                </div>

                {/* Courses Grid List */}
                <div className="lg:col-span-3">
                  {filteredCourses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredCourses.map((course) => (
                        <div 
                          key={course.id}
                          className="bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                        >
                          {/* Course image at top */}
                          <div className="relative overflow-hidden h-44 w-full group">
                            <img 
                              src={course.image} 
                              alt={course.title} 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                            <div className="absolute top-3 left-3">
                              <span className="text-[9px] uppercase font-bold px-2.5 py-0.5 bg-white rounded shadow-sm text-slate-900">
                                {course.modality}
                              </span>
                            </div>
                          </div>

                          <div className="p-6 flex-grow flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-xs text-amber-500 font-bold flex items-center">
                                  ★ {course.rating} <span className="text-[10px] text-slate-400 font-normal ml-1">({course.reviews})</span>
                                </span>
                              </div>

                              <h3 className="font-bold text-slate-950 text-base leading-snug hover:text-[#800020] cursor-pointer" onClick={() => navigateToCourse(course.id)}>
                                {course.title}
                              </h3>
                              
                              <p className="text-xs text-slate-500 mt-2 line-clamp-3">
                                {course.shortDesc}
                              </p>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
                              <span className="flex items-center bg-slate-50 px-2 py-1 rounded">
                                <Clock className="h-3 w-3 mr-1" width={12} height={12} />
                                {course.duration}h lectivas
                              </span>
                              <span className="flex items-center bg-slate-50 px-2 py-1 rounded">
                                <Layers className="h-3 w-3 mr-1" width={12} height={12} />
                                Nivel {course.level}
                              </span>
                            </div>

                          </div>

                          <div className="bg-slate-50/50 p-6 border-t border-slate-100 rounded-b-2xl flex items-center justify-between">
                            <div>
                              <span className="block text-[10px] text-slate-400 font-bold uppercase">Inversión única</span>
                              <span className="text-xl font-extrabold text-slate-900">{course.price} €</span>
                            </div>
                            <div className="flex space-x-2">
                              <button 
                                onClick={() => openInfoRequestModal(course)}
                                className="bg-white border border-slate-200 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
                              >
                                Consultar
                              </button>
                              <button 
                                onClick={() => navigateToCourse(course.id)}
                                style={{ backgroundColor: BURGUNDY }}
                                className="text-white px-3.5 py-2 rounded-xl text-xs font-bold hover:opacity-95 transition-all active:scale-95 shadow-md shadow-red-950/10"
                              >
                                Ver Ficha
                              </button>
                            </div>
                          </div>

                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white rounded-2xl p-12 text-center border border-slate-100 shadow-sm">
                      <div className="text-5xl mb-4">🔎</div>
                      <h3 className="text-lg font-bold text-slate-900">No encontramos resultados</h3>
                      <p className="text-slate-500 text-sm mt-1 max-w-md mx-auto">
                        Intenta relajar los filtros de búsqueda o el presupuesto límite seleccionado en la barra lateral izquierda.
                      </p>
                      <button
                        onClick={() => {
                          setModalityFilter('All');
                          setLevelFilter('All');
                          setPriceRange(500);
                        }}
                        style={{ backgroundColor: BURGUNDY }}
                        className="text-white px-6 py-2.5 rounded-full text-xs font-bold mt-4"
                      >
                        Restaurar Filtros
                      </button>
                    </div>
                  )}
                </div>

              </div>

            </div>
          </div>
        )}

        {/* ==========================================
            PÁGINA: DETALLE DE CURSO INDIVIDUAL
            ========================================== */}
        {currentPage === 'course' && selectedCourse && (
          <div className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Breadcrumb navigation */}
              <nav className="text-xs font-semibold text-slate-500 mb-8 flex flex-wrap items-center gap-2">
                <span className="hover:text-slate-700 cursor-pointer" onClick={navigateToHome}>Inicio</span>
                <ChevronRight className="h-3 w-3" width={12} height={12} />
                <span className="hover:text-slate-700 cursor-pointer" onClick={() => navigateToCategory(selectedCourse.category)}>
                  {CATEGORIES.find(c => c.id === selectedCourse.category)?.name}
                </span>
                <ChevronRight className="h-3 w-3" width={12} height={12} />
                <span className="text-[#800020] truncate max-w-xs">{selectedCourse.title}</span>
              </nav>

              {/* Course Title and Badges row */}
              <div className="mb-8 space-y-4">
                <button 
                  onClick={() => navigateToCategory(selectedCourse.category)}
                  className="inline-flex items-center text-xs font-bold text-[#800020] hover:underline mb-2"
                >
                  <ArrowLeft className="h-4 w-4 mr-1" width={16} height={16} /> Volver a la categoría
                </button>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase" style={{ backgroundColor: BURGUNDY_LIGHT, color: BURGUNDY }}>
                    📍 {selectedCourse.modality}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-slate-100 text-slate-700">
                    🏆 {selectedCourse.level}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-100 text-amber-800">
                    ★ {selectedCourse.rating} ({selectedCourse.reviews} Opiniones)
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight max-w-4xl leading-tight">
                  {selectedCourse.title}
                </h1>
              </div>

              {/* Two Column Layout for detail */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                
                {/* Left Column (Content, Syllabus, Audience, opportunities) */}
                <div className="lg:col-span-2 space-y-10">
                  
                  {/* Real Stock Image Course Cover Banner */}
                  <div className="relative rounded-3xl overflow-hidden shadow-xl min-h-[350px] flex flex-col justify-end p-8 sm:p-12 text-white">
                    <img 
                      src={selectedCourse.image} 
                      alt={selectedCourse.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                    
                    <div className="relative z-10 max-w-xl space-y-3">
                      <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-900 bg-white rounded px-3 py-1">
                        Programa Homologado
                      </span>
                      <p className="text-slate-200 text-sm leading-relaxed">
                        Formación tutorizada por profesionales. Acceso ilimitado al temario, bolsa de prácticas integrada y tutorías continuadas.
                      </p>
                    </div>
                  </div>

                  {/* Description Box */}
                  <div className="space-y-4">
                    <h2 className="text-2xl font-black text-slate-900 flex items-center">
                      <BookOpen className="h-6 w-6 mr-2 text-[#800020]" width={24} height={24} />
                      Descripción del Programa Académico
                    </h2>
                    <p className="text-slate-600 leading-relaxed text-base">
                      {selectedCourse.longDesc}
                    </p>
                  </div>

                  {/* Highlights Bullet points */}
                  <div className="bg-[#800020]/5 rounded-3xl p-6 sm:p-8 space-y-4">
                    <h3 className="font-extrabold text-slate-900 text-lg">¿Qué te ofrece este curso?</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedCourse.features.map((feature, idx) => (
                        <div key={idx} className="flex space-x-2 text-sm text-slate-700">
                          <Check className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" width={20} height={20} />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Accordion Syllabus (Plan de Estudios) */}
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 flex items-center">
                        <Layers className="h-6 w-6 mr-2 text-[#800020]" width={24} height={24} />
                        Plan de Estudios Temático
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">Haz clic en cada módulo para desplegar los contenidos específicos.</p>
                    </div>

                    <div className="space-y-3 border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                      {selectedCourse.syllabus.map((module, mIdx) => {
                        const isExpanded = activeAccordionIndex === mIdx;
                        return (
                          <div key={mIdx} className="border-b border-slate-100 last:border-b-0">
                            <button
                              onClick={() => setActiveAccordionIndex(isExpanded ? null : mIdx)}
                              className="w-full text-left p-5 flex justify-between items-center hover:bg-slate-50 transition-colors bg-white"
                            >
                              <span className="font-bold text-slate-900 text-sm sm:text-base">
                                {module.title}
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="h-5 w-5 text-[#800020]" width={20} height={20} />
                              ) : (
                                <ChevronDown className="h-5 w-5 text-slate-400" width={20} height={20} />
                              )}
                            </button>
                            {isExpanded && (
                              <div className="p-5 bg-slate-50 border-t border-slate-100">
                                <ul className="space-y-3">
                                  {module.topics.map((topic, tIdx) => (
                                    <li key={tIdx} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-600">
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#800020] shrink-0 mt-2" />
                                      <span>{topic}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Target audience and Professional Outlets */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                    <div className="border border-slate-100 p-6 rounded-2xl bg-white space-y-2.5">
                      <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center">
                        <Users className="h-4.5 w-4.5 text-[#800020] mr-1.5" width={18} height={18} />
                        ¿A quién va dirigido?
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {selectedCourse.target}
                      </p>
                    </div>

                    <div className="border border-slate-100 p-6 rounded-2xl bg-white space-y-2.5">
                      <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center">
                        <Briefcase className="h-4.5 w-4.5 text-[#800020] mr-1.5" width={18} height={18} />
                        Salidas Profesionales
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {selectedCourse.opportunities}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Right Column Sticky Sidebar (Price, purchase, info triggers) */}
                <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-28">
                  
                  {/* Primary purchase block */}
                  <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xl space-y-6">
                    
                    <div className="flex justify-between items-end">
                      <div>
                        <span className="block text-xs font-bold text-slate-400 uppercase">Inversión única</span>
                        <span className="text-4xl font-black text-slate-900 tracking-tight">{selectedCourse.price} €</span>
                      </div>
                      <span className="text-xs text-slate-500 font-semibold line-through">
                        {Math.round(selectedCourse.price * 1.35)} €
                      </span>
                    </div>

                    <div className="space-y-3.5 pt-4 border-t border-slate-100 text-sm text-slate-700">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Duración:</span>
                        <span className="font-bold">{selectedCourse.duration} horas lectivas</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Modalidad:</span>
                        <span className="font-bold">{selectedCourse.modality}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Nivel académico:</span>
                        <span className="font-bold">{selectedCourse.level}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Certificado:</span>
                        <span className="font-bold text-emerald-600 flex items-center">Homologado <Check className="h-4 w-4 ml-0.5" width={16} height={16} /></span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Próximo inicio:</span>
                        <span className="font-bold text-[#800020]">Inmediato (Flex)</span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <button 
                        onClick={() => openInfoRequestModal(selectedCourse)}
                        style={{ backgroundColor: BURGUNDY }}
                        className="w-full text-white py-3.5 rounded-2xl font-bold text-center hover:opacity-95 shadow-lg shadow-red-950/20 hover:-translate-y-0.5 transition-all active:translate-y-0"
                      >
                        Matricularse o Pedir Info
                      </button>
                      <span className="block text-[11px] text-center text-slate-400">
                        Financiación del pago en 3 meses sin intereses
                      </span>
                    </div>

                  </div>

                  {/* Trust guarantees box */}
                  <div className="border border-slate-100 rounded-2xl p-5 space-y-4 text-xs text-slate-500">
                    <span className="font-bold text-slate-800 uppercase tracking-widest block text-[10px]">¿Por qué elegirnos?</span>
                    <div className="flex space-x-2.5">
                      <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" width={20} height={20} />
                      <div>
                        <span className="block font-bold text-slate-800">Garantía de Satisfacción</span>
                        <span>Dispones de 14 días para solicitar cambio de curso si tu perfil educativo no encaja.</span>
                      </div>
                    </div>
                    <div className="flex space-x-2.5">
                      <Calendar className="h-5 w-5 text-[#800020] shrink-0" width={20} height={20} />
                      <div>
                        <span className="block font-bold text-slate-800">Convocatorias Abiertas</span>
                        <span>Plataforma activa y tutores listos para guiar tu andadura desde el primer minuto.</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>
        )}

        {/* ==========================================
            PÁGINA: CONTACTO
            ========================================== */}
        {currentPage === 'contact' && (
          <div className="py-16 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#800020] bg-[#800020]/5 px-3 py-1 rounded-full">Atención Directa</span>
                <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Estemos en contacto</h1>
                <p className="text-slate-600 text-sm">
                  ¿Tienes dudas sobre las convocatorias, convalidaciones de títulos o formas de pago? Rellena el formulario o llámanos.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                
                {/* Contact Card Details */}
                <div className="lg:col-span-1 space-y-6">
                  
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-4">
                    <h3 className="font-bold text-slate-900 text-lg border-b border-slate-50 pb-2">Nuestras Oficinas</h3>
                    
                    <div className="space-y-4 text-sm text-slate-600">
                      <div className="flex space-x-3">
                        <MapPin className="h-5 w-5 text-[#800020] shrink-0 mt-0.5" width={20} height={20} />
                        <div>
                          <strong className="block text-slate-900">Sede Principal:</strong>
                          <span>Calle de Gran Vía, 45, Planta 3<br />28013 Madrid, España</span>
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <Phone className="h-5 w-5 text-[#800020] shrink-0 mt-0.5" width={20} height={20} />
                        <div>
                          <strong className="block text-slate-900">Teléfono Gratuito:</strong>
                          <span>+34 900 123 456</span>
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <Mail className="h-5 w-5 text-[#800020] shrink-0 mt-0.5" width={20} height={20} />
                        <div>
                          <strong className="block text-slate-900">Email Académico:</strong>
                          <span>admisiones@formacentro.com</span>
                        </div>
                      </div>
                    </div>

                  </div>

                  <div className="bg-[#800020] text-white rounded-2xl p-6 shadow-md space-y-3">
                    <h4 className="font-bold text-base">¿Eres una empresa?</h4>
                    <p className="text-xs opacity-90 leading-relaxed">
                      Ofrecemos planes de formación bonificada a través de FUNDAE para tus trabajadores o gestión de prácticas no laborales para nuestros estudiantes.
                    </p>
                    <button 
                      onClick={() => openInfoRequestModal(null)}
                      className="w-full bg-white text-[#800020] text-xs font-bold py-2.5 rounded-xl text-center hover:bg-slate-50 transition-all mt-2"
                    >
                      Solicitar Plan de Empresa
                    </button>
                  </div>

                </div>

                {/* Main Contact Form */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-slate-950 text-xl mb-6">Envíanos un mensaje directo</h3>
                  
                  <form onSubmit={(e) => { e.preventDefault(); alert("Mensaje de contacto simulado con éxito. Pronto le responderemos."); }} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nombre Completo</label>
                        <input 
                          type="text" 
                          required
                          placeholder="Juan Pérez" 
                          className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#800020]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Correo Electrónico</label>
                        <input 
                          type="email" 
                          required
                          placeholder="juan@email.com" 
                          className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#800020]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Teléfono</label>
                        <input 
                          type="tel" 
                          placeholder="600123456" 
                          className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#800020]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">¿Qué área te interesa?</label>
                        <select className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#800020] bg-white text-slate-700">
                          {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Mensaje o Consulta</label>
                      <textarea 
                        rows={4}
                        placeholder="Escribe tu consulta detalladamente aquí..." 
                        className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#800020]"
                      />
                    </div>

                    <label className="flex items-start space-x-2 text-xs text-slate-500 cursor-pointer pt-2">
                      <input type="checkbox" required className="rounded border-slate-300 text-[#800020] focus:ring-[#800020] mt-0.5" />
                      <span>Acepto de forma expresa el procesamiento de mis datos para responder a esta solicitud según la LOPD reguladora.</span>
                    </label>

                    <button
                      type="submit"
                      style={{ backgroundColor: BURGUNDY }}
                      className="text-white font-bold py-3 px-8 rounded-xl text-sm hover:opacity-95 transition-all shadow-md mt-4"
                    >
                      Enviar Mensaje de Consulta
                    </button>

                  </form>
                </div>

              </div>

            </div>
          </div>
        )}

      </main>

      {/* ==========================================
          FOOTER DESIGN
          ========================================== */}
      <footer className="bg-slate-900 text-white pt-16 pb-12 mt-auto border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-slate-800">
            
            {/* Logo and desc */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center font-extrabold text-xl shadow"
                  style={{ backgroundColor: BURGUNDY }}
                >
                  FC
                </div>
                <span className="text-lg font-bold tracking-tight">
                  FORMA<span style={{ color: '#ec4899' }}>CENTRO</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Centro de formación profesional líder dedicado a facilitar el acceso a una educación ágil, moderna e intensiva para responder al panorama laboral actual en toda España.
              </p>
            </div>

            {/* Main Links */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Páginas de interés</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><button onClick={navigateToHome} className="hover:text-white hover:underline transition-all text-left">Inicio</button></li>
                <li><button onClick={() => navigateToCategory('sanidad')} className="hover:text-white hover:underline transition-all text-left">Sectores Formativos</button></li>
                <li><button onClick={navigateToContact} className="hover:text-white hover:underline transition-all text-left">Contacto y Soporte</button></li>
                <li><button onClick={() => openInfoRequestModal(null)} className="hover:text-white hover:underline transition-all text-left">Consultas y Tutorías</button></li>
              </ul>
            </div>

            {/* Some of the 15 Categories listed */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Sectores Populares</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><button onClick={() => navigateToCategory('mundo-digital')} className="hover:text-white transition-all text-left">💻 Mundo digital & IA</button></li>
                <li><button onClick={() => navigateToCategory('sanidad')} className="hover:text-white transition-all text-left">🩺 Sanidad & Auxiliares</button></li>
                <li><button onClick={() => navigateToCategory('lopd')} className="hover:text-white transition-all text-left">🔐 Protección de Datos LOPD</button></li>
                <li><button onClick={() => navigateToCategory('idiomas')} className="hover:text-white transition-all text-left">🌍 Idiomas Comerciales</button></li>
                <li><button onClick={() => navigateToCategory('salud-bienestar')} className="hover:text-white transition-all text-left">🌱 Salud emocional y bienestar</button></li>
              </ul>
            </div>

            {/* Quality seal badges */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Garantías de Calidad</h4>
              <div className="flex flex-wrap gap-2">
                <span className="bg-slate-800 text-[10px] text-slate-300 px-2 py-1 rounded border border-slate-700 font-semibold uppercase">
                  ✓ Norma ISO 9001
                </span>
                <span className="bg-slate-800 text-[10px] text-slate-300 px-2 py-1 rounded border border-slate-700 font-semibold uppercase">
                  ✓ FUNDAE Adherido
                </span>
                <span className="bg-slate-800 text-[10px] text-slate-300 px-2 py-1 rounded border border-slate-700 font-semibold uppercase">
                  ✓ Sello LOPD Validado
                </span>
              </div>
              <p className="text-[10px] text-slate-500 leading-normal">
                Todas las transacciones y matriculaciones son seguras y están certificadas por entidades bancarias europeas.
              </p>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
            <p>© {new Date().getFullYear()} FormaCentro S.L. Todos los derechos reservados.</p>
            <div className="flex space-x-4">
              <span className="hover:underline cursor-pointer">Aviso Legal</span>
              <span>•</span>
              <span className="hover:underline cursor-pointer">Política de Privacidad</span>
              <span>•</span>
              <span className="hover:underline cursor-pointer">Soporte técnico</span>
            </div>
          </div>

        </div>
      </footer>

      {/* ==========================================
          MODAL: REQUEST INFORMATION & ENROLLMENT
          ========================================== */}
      {infoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-200">
            
            {/* Modal Header */}
            <div className="relative text-white p-6 pb-8 flex flex-col justify-end" style={{ backgroundColor: BURGUNDY }}>
              <button 
                onClick={() => setInfoModalOpen(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all"
              >
                <X className="h-5 w-5" width={20} height={20} />
              </button>
              <div className="space-y-1 pr-6">
                <span className="text-[10px] uppercase font-black tracking-widest bg-white/25 px-2.5 py-1 rounded">Asesoramiento gratuito</span>
                <h3 className="text-xl font-extrabold tracking-tight mt-2">
                  {modalCourse ? 'Solicitar Inscripción en el Curso' : 'Contactar con Admisiones'}
                </h3>
                {modalCourse && (
                  <p className="text-xs text-rose-100 font-semibold line-clamp-1">
                    {modalCourse.title}
                  </p>
                )}
              </div>
            </div>

            {/* Modal Body / Form */}
            <div className="p-6 sm:p-8">
              {!formSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tu Nombre Completo</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ej. Sofía Martín" 
                      className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#800020] transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email de contacto</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="ejemplo@correo.com" 
                        className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#800020] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Teléfono móvil</label>
                      <input 
                        type="tel" 
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="600 000 000" 
                        className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#800020] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Comentarios o Preguntas</label>
                    <textarea 
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Escribe tus dudas sobre horarios, pagos, temarios..." 
                      className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#800020] transition-all"
                    />
                  </div>

                  <label className="flex items-start space-x-2 text-xs text-slate-500 cursor-pointer pt-2">
                    <input 
                      type="checkbox" 
                      name="consent"
                      required
                      checked={formData.consent}
                      onChange={handleInputChange}
                      className="rounded border-slate-300 text-[#800020] focus:ring-[#800020] mt-0.5" 
                    />
                    <span>
                      Doy consentimiento para que el centro de formación me contacte telefónicamente o por email para darme los detalles del curso según la ley LOPD.
                    </span>
                  </label>

                  <div className="pt-2">
                    <button
                      type="submit"
                      style={{ backgroundColor: BURGUNDY }}
                      className="w-full text-white font-bold py-3.5 rounded-2xl text-center hover:opacity-95 shadow-lg shadow-red-950/20 transition-all flex items-center justify-center space-x-2"
                    >
                      <span>Enviar Solicitud</span>
                      <ChevronRight className="h-4 w-4" width={16} height={16} />
                    </button>
                  </div>

                </form>
              ) : (
                <div className="text-center py-8 space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center text-3xl mx-auto shadow-md">
                    ✓
                  </div>
                  <h4 className="text-xl font-extrabold text-slate-900">¡Solicitud recibida correctamente!</h4>
                  <p className="text-slate-500 text-sm max-w-sm mx-auto leading-relaxed">
                    Hemos registrado tu interés. Un tutor y especialista académico del sector correspondiente te llamará en las próximas 24 horas laborables para resolver tus dudas de forma personalizada.
                  </p>
                  <span className="block text-xs text-slate-400 italic">Cerrando ventana automáticamente...</span>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}