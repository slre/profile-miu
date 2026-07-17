import type { Language } from '../i18n/translations';

/** Localized text: a value per supported language. */
export type Localized = Record<Language, string>;

export interface SkillCategory {
  title: Localized;
  icon: string;
  skills: string[];
}

export interface JobProject {
  name: string;
  period: Localized;
  description: Localized[];
  stack: string[];
}

export interface Job {
  company: string;
  role: Localized;
  period: Localized;
  current?: boolean;
  summary: Localized;
  highlights: Localized[];
  stack: string[];
  projects?: JobProject[];
}

export interface EducationItem {
  degree: Localized;
  institution: string;
  period: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  title: Localized;
  email: string;
  phone: string;
  pictureprofile:string;
  phoneDisplay: string;
  linkedin: string;
  linkedinUser: string;
  skills: SkillCategory[];
  experience: Job[];
  education: EducationItem[];
  certifications: string[];
  languages: { name: string; level: Localized }[];
}

export const PROFILE: ProfileData = {
  name: 'Salvador Lara',
  initials: 'SL',
  title: {
    en: 'Front-End Developer | IT Engineer',
    es: 'Front-End Developer | IT Engineer',
  },
  email: 'slre@live.com',
  phone: '+523318958171',
  phoneDisplay: '+52 33 1895 8171',
  linkedin: 'https://www.linkedin.com/in/slre/',
  linkedinUser: 'in/slre',
  pictureprofile:'../pictures/profile.jpg',
  skills: [
    {
      title: { en: 'Frontend', es: 'Frontend' },
      icon: '🎨',
      skills: ['Angular', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Bootstrap', 'jQuery'],
    },
    {
      title: { en: 'Backend', es: 'Backend' },
      icon: '⚙️',
      skills: ['Node.js', 'PHP', 'Java', 'Spring Boot'],
    },
    {
      title: { en: 'Databases', es: 'Bases de datos' },
      icon: '🗄️',
      skills: ['SQL', 'PL/SQL', 'MariaDB', 'DB2'],
    },
    {
      title: { en: 'DevOps & Tools', es: 'DevOps y herramientas' },
      icon: '🚀',
      skills: ['Git', 'Jenkins', 'Jira', 'Azure DevOps', 'Unix/Linux', 'CI/CD'],
    },
    {
      title: { en: 'Methodologies', es: 'Metodologías' },
      icon: '🎯',
      skills: ['Agile', 'Scrum', 'Kanban', 'Design Thinking'],
    },
    {
      title: { en: 'Testing & Automation', es: 'Testing y automatización' },
      icon: '🧪',
      skills: ['Jasmine', 'Karma', 'Selenium', 'Bash/ZSH'],
    },
  ],
  experience: [
    {
      company: 'Freelance',
      role: { en: 'Web Developer', es: 'Web Developer' },
      period: { en: 'Jan 2024 — Present', es: 'Ene 2024 — Presente' },
      current: true,
      summary: {
        en: 'Development and maintenance of websites and web applications for small businesses.',
        es: 'Desarrollo y mantenimiento de sitios web y aplicaciones para pequeñas empresas.',
      },
      highlights: [
        {
          en: 'Built and maintained websites and web apps for small businesses.',
          es: 'Desarrollo y mantenimiento de sitios web y aplicaciones para pequeñas empresas.',
        },
        {
          en: 'Provided technical support and implemented UI/UX improvements.',
          es: 'Soporte técnico e implementación de mejoras de UI/UX.',
        },
      ],
      stack: ['Angular', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Git'],
    },
    {
      company: 'Nearshore Technology',
      role: { en: 'Angular Developer', es: 'Angular Developer' },
      period: { en: 'Aug 2022 — Sep 2023', es: 'Ago 2022 — Sep 2023' },
      summary: {
        en: 'Project: Fundraiser Performance Management.',
        es: 'Proyecto: Fundraiser Performance Management.',
      },
      highlights: [
        {
          en: 'Migrated features to SKY UX (Angular library) for improved user experience.',
          es: 'Migración de características a SKY UX (librería Angular) para mejorar la experiencia de usuario.',
        },
        {
          en: 'Led development of SPAs, API integrations, and UI enhancements.',
          es: 'Liderazgo en el desarrollo de SPAs, integraciones de API y mejoras de UI.',
        },
        {
          en: 'Coordinated with backend engineers (Java, Spring Boot) and UI/UX designers.',
          es: 'Coordinación con ingenieros backend (Java, Spring Boot) y diseñadores UI/UX.',
        },
        {
          en: 'Mentored junior developers in JavaScript, Angular, and front-end technologies.',
          es: 'Mentoría a desarrolladores junior en JavaScript, Angular y tecnologías front-end.',
        },
      ],
      stack: ['Angular', 'JavaScript', 'Figma', 'Git', 'Jira', 'Unix', 'DB2', 'Cognos', 'Java'],
    },
    {
      company: 'IBM',
      role: { en: 'Front-End Developer', es: 'Front-End Developer' },
      period: { en: 'Oct 2014 — Jul 2021', es: 'Oct 2014 — Jul 2021' },
      summary: {
        en: 'Front-end development across multiple enterprise projects.',
        es: 'Desarrollo front-end en múltiples proyectos empresariales.',
      },
      highlights: [
        {
          en: 'Built resource management tools and process automation.',
          es: 'Desarrollo de herramientas de gestión de recursos y automatización de procesos.',
        },
        {
          en: 'Close collaboration with UX and backend teams.',
          es: 'Colaboración estrecha con equipos de UX y backend.',
        },
        {
          en: 'Implemented unit testing and performance optimizations.',
          es: 'Implementación de pruebas unitarias y optimizaciones de rendimiento.',
        },
      ],
      stack: ['Angular', 'AngularJS', 'JavaScript', 'TypeScript', 'CSS', 'Azure DevOps', 'NGRX', 'Jasmine'],
      projects: [
        {
          name: 'Onboarding WebApp',
          period: { en: 'Feb 2018 — Jul 2021', es: 'Feb 2018 — Jul 2021' },
          description: [
            {
              en: 'Resource management tool to track open vacancies and recruitment metrics.',
              es: 'Herramienta de gestión de recursos para seguimiento de vacantes y métricas de reclutamiento.',
            },
            {
              en: 'Collaborated with UX designers and backend teams to improve API endpoints.',
              es: 'Colaboración con diseñadores UX y equipos backend para mejorar endpoints de API.',
            },
            {
              en: 'Implemented unit testing and performance optimizations.',
              es: 'Implementación de pruebas unitarias y optimizaciones de rendimiento.',
            },
          ],
          stack: ['Angular', 'JavaScript', 'TypeScript', 'CSS', 'MariaDB', 'Azure DevOps', 'NGRX', 'Jasmine'],
        },
        {
          name: 'Hasbro Websites',
          period: { en: 'Feb 2016 — Oct 2016', es: 'Feb 2016 — Oct 2016' },
          description: [
            {
              en: 'Developed and maintained brand sites (Nerf, My Little Pony, Play-Doh, among others).',
              es: 'Desarrollo y mantenimiento de sitios de marca (Nerf, My Little Pony, Play-Doh, entre otros).',
            },
            {
              en: 'Ensured responsive UI/UX and collaborated with international teams.',
              es: 'Garantía de UI/UX responsivo y colaboración con equipos internacionales.',
            },
          ],
          stack: ['AngularJS', 'JavaScript', 'Drupal', 'Jira', 'Git', 'Unix', 'CSS'],
        },
        {
          name: 'Work-Upload',
          period: { en: 'Jan 2017 — Jul 2021', es: 'Ene 2017 — Jul 2021' },
          description: [
            {
              en: 'Forecasting tool for IBM production lines.',
              es: 'Herramienta de forecasting para la línea de producción de IBM.',
            },
            {
              en: 'Implemented predictive models for workforce planning based on historical data.',
              es: 'Implementación de modelos predictivos para planeación de personal con base en datos históricos.',
            },
          ],
          stack: ['AngularJS', 'JavaScript', 'DB2', 'IBM Rational Team', 'Unix', 'Design Thinking'],
        },
        {
          name: 'Automation QA Extension',
          period: { en: 'Oct 2014 — Jul 2015', es: 'Oct 2014 — Jul 2015' },
          description: [
            {
              en: 'Built browser extensions for QA automation in Chrome and Firefox.',
              es: 'Desarrollo de extensiones de navegador para automatización de QA en Chrome y Firefox.',
            },
          ],
          stack: ['JavaScript', 'Python', 'Git', 'Unix (AIX)', 'PHP'],
        },
      ],
    },
    {
      company: 'Softtek',
      role: { en: 'Software Engineer', es: 'Software Engineer' },
      period: { en: 'Jun 2012 — Sep 2014', es: 'Jun 2012 — Sep 2014' },
      summary: {
        en: 'Internal web applications development for General Electric.',
        es: 'Desarrollo de aplicaciones web internas para General Electric.',
      },
      highlights: [
        {
          en: 'Developed internal web applications for General Electric, including a CMS and payroll automation tools.',
          es: 'Desarrollo de aplicaciones web internas para General Electric, incluyendo un CMS y herramientas de automatización de nómina.',
        },
        {
          en: 'Automated workflows to improve operational efficiency.',
          es: 'Automatización de flujos de trabajo para mejorar la eficiencia operativa.',
        },
      ],
      stack: ['HTML', 'CSS3', 'JavaScript', 'jQuery', 'Git', 'SQL', 'PL/SQL', 'Unix'],
    },
  ],
  education: [
    {
      degree: {
        en: "Bachelor's Degree in Computational Systems Engineering",
        es: 'Licenciatura en Ingeniería en Sistemas Computacionales',
      },
      institution: 'Universidad Autónoma de Aguascalientes',
      period: '2003 — 2009',
    },
  ],
  certifications: [
    'JavaScript: Understanding the Weird Parts',
    'IBM Agile Explorer',
    'IBM Consumer Products Industry Jumpstart',
    'Understanding AngularJS',
  ],
  languages: [
    { name: 'English', level: { en: 'Advanced', es: 'Avanzado' } },
    { name: 'Español', level: { en: 'Native', es: 'Nativo' } },
  ],
};
