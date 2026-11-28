import { Project } from '../models/project';

/**
 * The 4 portfolio projects from the live site (English).
 * Slugs are language-neutral identifiers (one URL per project).
 * Thumbnails reuse the live-site asset paths until re-sourced as AVIF/WebP.
 * Years are unknown on the live site — 2024 (footer year) used as a
 * placeholder. OWNER MUST VERIFY years, roles and extended descriptions.
 */
export const projectsEn: Project[] = [
  {
    slug: 'yourmed',
    title: 'YourMed',
    tagline: {
      pl: 'Platforma full-stack do rezerwacji wizyt medycznych i zarządzania terminarzem.',
      en: 'Full-stack medical appointment and scheduling platform.',
      es: 'Plataforma full-stack de citas médicas y gestión de agendas.',
    },
    description: {
      pl: 'YourMed to kompletna platforma full-stack do rezerwacji wizyt medycznych i zarządzania terminarzem. Pacjenci umawiają wizyty stacjonarne i online u zweryfikowanych specjalistów.\n\nZbudowana w Angularze i .NET, wdrożona na Vercel i Microsoft Azure.',
      en: 'YourMed is a full-stack medical appointment and scheduling platform. Patients book in-person and online consultations with verified specialists.\n\nBuilt with Angular and .NET, deployed on Vercel and Microsoft Azure.',
      es: 'YourMed es una plataforma full-stack de citas médicas y gestión de agendas. Los pacientes reservan consultas presenciales y online con especialistas verificados.\n\nCreada con Angular y .NET, desplegada en Vercel y Microsoft Azure.',
    },
    tech: ['Angular', '.NET', 'Vercel', 'Azure'],
    year: 2024,
    role: { pl: 'Programista full-stack', en: 'Full-stack developer', es: 'Desarrollador full-stack' },
    thumbnail: '/projects/yourmed-thumb.webp',
    thumbnailAlt: {
      pl: 'Zrzut ekranu strony głównej YourMed',
      en: 'Screenshot of the YourMed home page',
      es: 'Captura de la página de inicio de YourMed',
    },
    images: [
      {
        src: '/projects/yourmed.webp',
        width: 1400,
        height: 618,
        alt: {
          pl: 'Zrzut ekranu strony głównej YourMed',
          en: 'Screenshot of the YourMed home page',
          es: 'Captura de la página de inicio de YourMed',
        },
      },
    ],
    links: { live: 'https://yourmed-phi.vercel.app/' },
    featured: true,
  },
  {
    slug: 'todo-list-app',
    title: 'To-Do List App',
    tagline: {
      pl: 'Nowoczesna aplikacja do zarządzania codziennymi zadaniami.',
      en: 'Modern to-do web app for tracking everyday tasks.',
      es: 'Aplicación web moderna para gestionar las tareas del día a día.',
    },
    description: {
      pl: 'Nowoczesna aplikacja do zarządzania codziennymi zadaniami, z przejrzystym interfejsem opartym na Material.\n\nZbudowana w Angularze i Angular Material po stronie front-endu, z backendem ASP.NET i bazą SQL Server.',
      en: 'A modern to-do web application for tracking everyday tasks, with a clean Material interface.\n\nBuilt with Angular and Angular Material on the front end, backed by ASP.NET and SQL Server.',
      es: 'Aplicación web moderna de listas de tareas para el día a día, con una interfaz Material limpia.\n\nCreada con Angular y Angular Material en el front-end, con un back-end en ASP.NET y SQL Server.',
    },
    tech: ['Angular', 'Angular Material', 'ASP.NET', 'SQL Server'],
    year: 2024,
    role: { pl: 'Programista full-stack', en: 'Full-stack developer', es: 'Desarrollador full-stack' },
    thumbnail: 'https://ga26ooe7xfe4jqt7.public.blob.vercel-storage.com/todo (1).webp',
    thumbnailAlt: {
      pl: 'Zrzut ekranu aplikacji To-Do List',
      en: 'Screenshot of the To-Do List app',
      es: 'Captura de la aplicación To-Do List',
    },
    images: [
      {
        src: 'https://ga26ooe7xfe4jqt7.public.blob.vercel-storage.com/todo (1).webp',
        width: 1000,
        height: 455,
        alt: {
          pl: 'Zrzut ekranu aplikacji To-Do List',
          en: 'Screenshot of the To-Do List app',
          es: 'Captura de la aplicación To-Do List',
        },
      },
    ],
    links: { live: 'https://to-do-list-app-angular-frontend.vercel.app/' },
    featured: true,
  },
  {
    slug: 'choreographer-website',
    title: 'Choreographer Personal Website',
    tagline: {
      pl: 'Elegancka strona promująca usługi choreografa.',
      en: 'Elegant site to promote choreographer services.',
      es: 'Web elegante para promocionar los servicios de un coreógrafo.',
    },
    description: {
      pl: 'Elegancka strona osobista promująca usługi choreografa, z naciskiem na prezentację i czytelność.\n\nZbudowana w Angularze z Tailwind CSS i SCSS po stronie front-endu, z backendem ASP.NET.',
      en: 'An elegant personal website promoting choreographer services, focused on presentation and readability.\n\nBuilt with Angular, Tailwind CSS and SCSS on the front end, backed by ASP.NET.',
      es: 'Web personal elegante que promociona los servicios de un coreógrafo, centrada en la presentación y la legibilidad.\n\nCreada con Angular, Tailwind CSS y SCSS en el front-end, con un back-end en ASP.NET.',
    },
    tech: ['Angular', 'Tailwind CSS', 'ASP.NET', 'SCSS'],
    year: 2024,
    role: { pl: 'Programista full-stack', en: 'Full-stack developer', es: 'Desarrollador full-stack' },
    thumbnail: 'https://ga26ooe7xfe4jqt7.public.blob.vercel-storage.com/mena.webp',
    thumbnailAlt: {
      pl: 'Zrzut ekranu strony choreografa',
      en: 'Screenshot of the choreographer website',
      es: 'Captura de la web del coreógrafo',
    },
    images: [
      {
        src: 'https://ga26ooe7xfe4jqt7.public.blob.vercel-storage.com/mena.webp',
        width: 800,
        height: 366,
        alt: {
          pl: 'Zrzut ekranu strony choreografa',
          en: 'Screenshot of the choreographer website',
          es: 'Captura de la web del coreógrafo',
        },
      },
    ],
    links: { live: 'https://www.choreografkrakow.pl/' },
    featured: true,
  },
  {
    slug: 'job-portal',
    title: 'Job Portal Site',
    tagline: {
      pl: 'Portal z ofertami pracy zbudowany w Vue, JavaScripcie, CSS i HTML.',
      en: 'Job portal built with Vue, JavaScript, CSS and HTML.',
      es: 'Portal de empleo creado con Vue, JavaScript, CSS y HTML.',
    },
    description: {
      pl: 'Portal z ofertami pracy umożliwiający przeglądanie ogłoszeń.\n\nZbudowany w Vue, JavaScripcie, HTML i CSS.',
      en: 'A job portal website for browsing job offers.\n\nBuilt with Vue, JavaScript, HTML and CSS.',
      es: 'Portal web de empleo para consultar ofertas de trabajo.\n\nCreado con Vue, JavaScript, HTML y CSS.',
    },
    tech: ['Vue', 'JavaScript', 'HTML', 'CSS'],
    year: 2024,
    role: { pl: 'Programista front-end', en: 'Front-end developer', es: 'Desarrollador front-end' },
    thumbnail: 'assets/img/banner.png',
    thumbnailAlt: {
      pl: 'Zrzut ekranu portalu z ofertami pracy',
      en: 'Screenshot of the job portal site',
      es: 'Captura del portal de empleo',
    },
    images: [
      {
        src: 'assets/img/banner.png',
        alt: {
          pl: 'Zrzut ekranu portalu z ofertami pracy',
          en: 'Screenshot of the job portal site',
          es: 'Captura del portal de empleo',
        },
      },
    ],
    links: {},
    featured: false,
  },
];
