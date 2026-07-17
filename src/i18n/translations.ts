/**
 * All UI strings in English and Spanish.
 * CV content is also localized here so the whole site switches language.
 */

export type Language = 'en' | 'es';

export interface Translation {
  nav: {
    about: string;
    skills: string;
    experience: string;
    education: string;
    contact: string;
  };
  hero: {
    available: string;
    tagline: string;
    yearsExp: string;
    yearsExpLabel: string;
    companies: string;
    companiesLabel: string;
    specialty: string;
    specialtyLabel: string;
    viewExperience: string;
    contactMe: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    summary: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    current: string;
    highlightsLabel: string;
    stackLabel: string;
    projectsLabel: string;
  };
  education: {
    eyebrow: string;
    title: string;
    education: string;
    certifications: string;
    languages: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    email: string;
    phone: string;
    linkedin: string;
    qrHint: string;
    qrNote: string;
  };
  footer: {
    rights: string;
  };
  toggleLanguage: string;
}

export const translations: Record<Language, Translation> = {
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      education: 'Education',
      contact: 'Contact',
    },
    hero: {
      available: 'Available for new projects',
      tagline: 'I build fast, accessible, and maintainable interfaces with Angular.',
      yearsExp: '8+',
      yearsExpLabel: 'years of experience',
      companies: '4',
      companiesLabel: 'companies',
      specialty: 'Angular',
      specialtyLabel: 'specialty',
      viewExperience: 'View experience',
      contactMe: 'Contact me',
    },
    skills: {
      eyebrow: 'Tech stack',
      title: 'Technical skills',
      summary:
        'IT Engineer with 8+ years of experience as a Front-End Developer, specializing in Angular, JavaScript and UI/UX. Strong background in Agile methodologies, CI/CD pipelines and database management.',
    },
    experience: {
      eyebrow: 'Career path',
      title: 'Work experience',
      current: 'Current',
      highlightsLabel: 'Highlights',
      stackLabel: 'Tech stack',
      projectsLabel: 'Featured projects',
    },
    education: {
      eyebrow: 'Continuous learning',
      title: 'Education & certifications',
      education: 'Education',
      certifications: 'Certifications',
      languages: 'Languages',
    },
    contact: {
      eyebrow: "Let's talk",
      title: 'Contact',
      subtitle: 'Have a project in mind or a job opportunity? I would love to hear from you.',
      email: 'Email',
      phone: 'Phone',
      linkedin: 'LinkedIn',
      qrHint: 'Scan to visit my LinkedIn profile',
      qrNote: 'Generated locally — no data sent to third parties',
    },
    footer: {
      rights: 'All rights reserved.',
    },
    toggleLanguage: 'Switch to Spanish',
  },
  es: {
    nav: {
      about: 'Sobre mí',
      skills: 'Habilidades',
      experience: 'Experiencia',
      education: 'Educación',
      contact: 'Contacto',
    },
    hero: {
      available: 'Disponible para nuevos proyectos',
      tagline: 'Construyo interfaces rápidas, accesibles y mantenibles con Angular.',
      yearsExp: '8+',
      yearsExpLabel: 'años de experiencia',
      companies: '4',
      companiesLabel: 'empresas',
      specialty: 'Angular',
      specialtyLabel: 'especialidad',
      viewExperience: 'Ver experiencia',
      contactMe: 'Contáctame',
    },
    skills: {
      eyebrow: 'Stack técnico',
      title: 'Habilidades técnicas',
      summary:
        'IT Engineer con más de 8 años de experiencia como Front-End Developer, especializado en Angular, JavaScript y UI/UX. Sólida formación en metodologías Agile, pipelines CI/CD y gestión de bases de datos.',
    },
    experience: {
      eyebrow: 'Trayectoria profesional',
      title: 'Experiencia laboral',
      current: 'Actual',
      highlightsLabel: 'Logros',
      stackLabel: 'Stack técnico',
      projectsLabel: 'Proyectos destacados',
    },
    education: {
      eyebrow: 'Formación continua',
      title: 'Educación y certificaciones',
      education: 'Educación',
      certifications: 'Certificaciones',
      languages: 'Idiomas',
    },
    contact: {
      eyebrow: 'Hablemos',
      title: 'Contacto',
      subtitle: '¿Tienes un proyecto en mente o una oportunidad laboral? Me encantaría saber de ti.',
      email: 'Email',
      phone: 'Teléfono',
      linkedin: 'LinkedIn',
      qrHint: 'Escanea para visitar mi perfil de LinkedIn',
      qrNote: 'Generado localmente — sin datos enviados a terceros',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
    },
    toggleLanguage: 'Cambiar a inglés',
  },
};
