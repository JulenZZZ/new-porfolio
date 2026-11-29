import { Project } from '../models/project';

/**
 * Portfolio projects (all languages). Facts come from each project's source
 * code and live site; years follow the repository creation date.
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
      pl: 'YourMed to platforma full-stack do rezerwacji wizyt lekarskich. Pacjent wyszukuje wolne terminy, rezerwuje wizytę i zarządza nią, a administrator zarządza lekarzami i grafikiem.\n\nTo projekt demonstracyjny: płatności są symulowane, a wersję online można wypróbować jednym kliknięciem jako pacjent demo.',
      en: 'YourMed is a full-stack medical appointment platform. Patients find free time slots, book a visit and manage it, while an administrator manages doctors and schedules.\n\nIt is a demo project: payments are simulated, and the live version can be tried with one click as a demo patient.',
      es: 'YourMed es una plataforma full-stack de citas médicas. El paciente busca horarios libres, reserva una cita y la gestiona, mientras un administrador gestiona médicos y agendas.\n\nEs un proyecto de demostración: los pagos son simulados y la versión publicada se puede probar con un clic como paciente de prueba.',
    },
    features: [
      {
        pl: 'Rejestracja, logowanie i dostęp demo dla pacjenta jednym kliknięciem.',
        en: 'Sign-up, login and one-click demo patient access.',
        es: 'Registro, inicio de sesión y acceso de paciente de prueba con un clic.',
      },
      {
        pl: 'Wyszukiwanie wolnych terminów z filtrem według lekarza i daty.',
        en: 'Search free time slots, filtered by doctor and date.',
        es: 'Búsqueda de horarios libres con filtro por médico y fecha.',
      },
      {
        pl: 'Rezerwacja wizyty z symulowaną płatnością.',
        en: 'Appointment booking with a simulated payment.',
        es: 'Reserva de citas con pago simulado.',
      },
      {
        pl: 'Lista własnych wizyt. Anulowanie zwalnia termin i oznacza płatność jako zwróconą.',
        en: 'Personal appointment list. Cancelling frees the slot and marks the payment as refunded.',
        es: 'Lista de citas propias. Al cancelar se libera el horario y el pago queda como reembolsado.',
      },
      {
        pl: 'Panel administratora do zarządzania lekarzami i terminami.',
        en: 'Admin area to manage doctors and time slots.',
        es: 'Panel de administración para gestionar médicos y horarios.',
      },
    ],
    engineering: [
      {
        pl: 'Angular 19 z sygnałami, interceptor JWT i guardy tras według roli.',
        en: 'Angular 19 with signals, a JWT interceptor and role-based route guards.',
        es: 'Angular 19 con signals, interceptor JWT y guards de rutas por rol.',
      },
      {
        pl: 'API ASP.NET Core na .NET 8 z Entity Framework Core i Azure SQL, z autoryzacją JWT opartą na rolach.',
        en: 'ASP.NET Core API on .NET 8 with Entity Framework Core and Azure SQL, using role-based JWT authorization.',
        es: 'API ASP.NET Core sobre .NET 8 con Entity Framework Core y Azure SQL, con autorización JWT por roles.',
      },
      {
        pl: 'Rezerwacja i anulowanie działają w transakcjach, ze strategią ponawiania dla Azure SQL.',
        en: 'Booking and cancelling run inside database transactions with a retry strategy for Azure SQL.',
        es: 'La reserva y la cancelación usan transacciones con una estrategia de reintentos para Azure SQL.',
      },
      {
        pl: 'Przy starcie API odświeża terminy demonstracyjne, a strona główna wybudza darmowy serwer w Azure.',
        en: 'The API refreshes demo time slots on startup, and the landing page wakes up the free-tier Azure server.',
        es: 'La API renueva los horarios de demostración al arrancar y la portada activa el servidor gratuito de Azure.',
      },
      {
        pl: 'Testy API w xUnit uruchamiane w GitHub Actions.',
        en: 'xUnit API tests run in GitHub Actions.',
        es: 'Tests de la API con xUnit ejecutados en GitHub Actions.',
      },
    ],
    tech: ['Angular', '.NET', 'SQL Server', 'Tailwind CSS', 'Azure', 'Vercel'],
    year: 2026,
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
    links: {
      live: 'https://yourmed-phi.vercel.app/',
      code: [
        { kind: 'app', url: 'https://github.com/JulenZZZ/MedicalAppointmentAPP' },
        { kind: 'api', url: 'https://github.com/JulenZZZ/MedicalAppointmentAPI' },
      ],
    },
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
      pl: 'Aplikacja webowa do zarządzania codziennymi zadaniami. Po założeniu konta zadania są widoczne w dwóch kolumnach: do zrobienia i ukończone.\n\nInterfejs jest zbudowany w Angular Material, a dane obsługuje osobne API w ASP.NET.',
      en: 'A web app for tracking everyday tasks. After creating an account, tasks appear in two columns: pending and completed.\n\nThe interface is built with Angular Material, and a separate ASP.NET API handles the data.',
      es: 'Aplicación web para gestionar las tareas del día a día. Tras crear una cuenta, las tareas aparecen en dos columnas: pendientes y completadas.\n\nLa interfaz está creada con Angular Material y una API independiente en ASP.NET gestiona los datos.',
    },
    features: [
      {
        pl: 'Rejestracja i logowanie.',
        en: 'Sign-up and login.',
        es: 'Registro e inicio de sesión.',
      },
      {
        pl: 'Dodawanie zadań z tytułem i opisem.',
        en: 'Create tasks with a title and description.',
        es: 'Creación de tareas con título y descripción.',
      },
      {
        pl: 'Edycja zadań i oznaczanie ich jako ukończonych.',
        en: 'Edit tasks and mark them as completed.',
        es: 'Edición de tareas y marcado como completadas.',
      },
      {
        pl: 'Usuwanie zadań.',
        en: 'Delete tasks.',
        es: 'Eliminación de tareas.',
      },
      {
        pl: 'Osobne kolumny dla zadań do zrobienia i ukończonych.',
        en: 'Separate columns for pending and completed tasks.',
        es: 'Columnas separadas para tareas pendientes y completadas.',
      },
    ],
    engineering: [
      {
        pl: 'Angular 19 z komponentami standalone i Angular Material.',
        en: 'Angular 19 with standalone components and Angular Material.',
        es: 'Angular 19 con componentes standalone y Angular Material.',
      },
      {
        pl: 'Formularze reaktywne z walidacją przy logowaniu, rejestracji i edycji.',
        en: 'Reactive forms with validation for login, sign-up and editing.',
        es: 'Formularios reactivos con validación en el acceso, el registro y la edición.',
      },
      {
        pl: 'Interceptor dodaje token JWT i wylogowuje po odpowiedzi 401; guard chroni widok zadań.',
        en: 'An interceptor adds the JWT and logs out on a 401 response; a guard protects the task view.',
        es: 'Un interceptor añade el JWT y cierra la sesión ante un 401; un guard protege la vista de tareas.',
      },
      {
        pl: 'API ASP.NET na .NET 9 z Identity, Entity Framework Core, SQL Server i wzorcem repozytorium.',
        en: 'ASP.NET API on .NET 9 with Identity, Entity Framework Core, SQL Server and the repository pattern.',
        es: 'API ASP.NET sobre .NET 9 con Identity, Entity Framework Core, SQL Server y patrón repositorio.',
      },
    ],
    tech: ['Angular', 'Angular Material', 'ASP.NET', 'SQL Server'],
    year: 2025,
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
    links: {
      live: 'https://to-do-list-app-angular-frontend.vercel.app/',
    },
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
      pl: 'Responsywna strona w trzech językach wykonana dla klienta, który oferuje choreografię na wydarzenia i naukę tańca weselnego.\n\nPrzedstawia jego usługi, pokazuje zdjęcia i filmy oraz ułatwia kontakt.',
      en: 'A responsive website in three languages, built for a client who offers event choreography and wedding dance coaching.\n\nIt presents the services, shows photos and videos, and makes it easy to get in touch.',
      es: 'Web adaptable en tres idiomas creada para un cliente que ofrece coreografías para eventos y clases de baile nupcial.\n\nPresenta sus servicios, muestra fotos y vídeos y facilita el contacto.',
    },
    features: [
      {
        pl: 'Wersje polska, angielska i hiszpańska z zapamiętywaniem wyboru.',
        en: 'Polish, English and Spanish versions that remember the choice.',
        es: 'Versiones en polaco, inglés y español que recuerdan la elección.',
      },
      {
        pl: 'Osobne strony dla choreografii na wydarzenia, pierwszego tańca i lekcji prywatnych.',
        en: 'Dedicated pages for event choreography, the wedding first dance and private lessons.',
        es: 'Páginas propias para coreografía de eventos, primer baile nupcial y clases privadas.',
      },
      {
        pl: 'Galeria w formie karuzeli i filmy.',
        en: 'Carousel gallery and videos.',
        es: 'Galería en carrusel y vídeos.',
      },
      {
        pl: 'Formularz kontaktowy oraz bezpośrednie linki do e-maila, telefonu i WhatsApp.',
        en: 'Contact form plus direct email, phone and WhatsApp links.',
        es: 'Formulario de contacto y enlaces directos a correo, teléfono y WhatsApp.',
      },
    ],
    engineering: [
      {
        pl: 'Angular 17, Tailwind CSS i komponenty Flowbite.',
        en: 'Angular 17, Tailwind CSS and Flowbite components.',
        es: 'Angular 17, Tailwind CSS y componentes de Flowbite.',
      },
      {
        pl: 'Tłumaczenia w ngx-translate ze słownikami JSON.',
        en: 'Translations with ngx-translate and JSON dictionaries.',
        es: 'Traducciones con ngx-translate y diccionarios JSON.',
      },
      {
        pl: 'Formularz reaktywny z walidacją i komunikatami SweetAlert2.',
        en: 'Reactive form with validation and SweetAlert2 feedback.',
        es: 'Formulario reactivo con validación y avisos de SweetAlert2.',
      },
      {
        pl: 'API w ASP.NET wysyła wiadomości przez Gmail; frontend działa na Vercel.',
        en: 'An ASP.NET API sends the messages through Gmail; the front end is deployed on Vercel.',
        es: 'Una API en ASP.NET envía los mensajes a través de Gmail; el frontend está desplegado en Vercel.',
      },
    ],
    tech: ['Angular', 'Tailwind CSS', 'ASP.NET', 'Vercel'],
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
    links: {
      live: 'https://www.choreografkrakow.pl/',
      code: [
        { kind: 'source', url: 'https://github.com/JulenZZZ/client1' },
      ],
    },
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
      pl: 'Aplikacja jednostronicowa do przeglądania ofert pracy.\n\nTo projekt do nauki Vue 3: dane pochodzą z lokalnego serwera JSON, dlatego nie ma wersji online.',
      en: 'A single-page app for browsing job offers.\n\nIt is a Vue 3 learning project: the data comes from a local JSON server, so there is no live version.',
      es: 'Aplicación de una sola página para consultar ofertas de empleo.\n\nEs un proyecto para aprender Vue 3: los datos vienen de un servidor JSON local, por lo que no hay versión publicada.',
    },
    features: [
      {
        pl: 'Lista ofert pracy.',
        en: 'List of job offers.',
        es: 'Listado de ofertas de empleo.',
      },
      {
        pl: 'Strona szczegółów każdej oferty.',
        en: 'A detail page for each offer.',
        es: 'Página de detalle de cada oferta.',
      },
      {
        pl: 'Widok z tabelą danych.',
        en: 'A view with a data table.',
        es: 'Vista con una tabla de datos.',
      },
      {
        pl: 'Własna strona 404.',
        en: 'Custom 404 page.',
        es: 'Página 404 propia.',
      },
    ],
    engineering: [
      {
        pl: 'Vue 3 i Vue Router z trasami dynamicznymi.',
        en: 'Vue 3 and Vue Router with dynamic routes.',
        es: 'Vue 3 y Vue Router con rutas dinámicas.',
      },
      {
        pl: 'Dane pobierane z serwera JSON przez Fetch API.',
        en: 'Data loaded from a JSON server with the Fetch API.',
        es: 'Datos cargados desde un servidor JSON con Fetch API.',
      },
      {
        pl: 'Tabela oparta na komponencie Syncfusion.',
        en: 'Data table built with a Syncfusion component.',
        es: 'Tabla de datos creada con un componente de Syncfusion.',
      },
    ],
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
    links: {
      code: [
        { kind: 'source', url: 'https://github.com/JulenZZZ/JobSite_Vue.js-3' },
      ],
    },
    featured: false,
  },
];
