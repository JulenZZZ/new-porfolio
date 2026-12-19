import { Profile } from '../models/profile';

/**
 * Owner profile (English). Source: https://www.jzulaika.com/ (About section),
 * lightly edited (fixed "stablished" typo). Owner to approve.
 */
export const profileEn: Profile = {
  name: 'Julen Zulaika',
  role: {
    pl: 'Programista full-stack',
    en: 'Full Stack Developer',
    es: 'Desarrollador Full Stack',
  },
  location: 'Kraków, Poland',
  bio: {
    pl: 'Urodziłem się i wychowałem w Hiszpanii, gdzie zdecydowałem się studiować programowanie. Ukończyłem dwa oficjalne dyplomy technika: tworzenie aplikacji internetowych oraz tworzenie aplikacji wieloplatformowych. Już w trakcie nauki pracowałem jako programista webowy w niepełnym wymiarze godzin.\n\nOd zawsze pasjonuję się technologią i nieustannie szukam nowych wyzwań oraz możliwości nauki i rozwoju. Po stażu przeniosłem się do Krakowa, gdzie pracowałem jako programista. Obecnie na stałe mieszkam w Polsce i szukam nowych możliwości rozwoju umiejętności programistycznych. Zapraszam do zapoznania się z moim portfolio oraz do kontaktu w razie pytań lub propozycji współpracy.',
    en: 'Born and raised in Spain, I chose to study software development and graduated with two official diplomas: Superior Technician in Web Application Development and Superior Technician in Multiplatform Application Development. While studying, I worked as a part-time web developer.\n\nI have always been passionate about technology and I am always looking for new challenges and opportunities to learn and grow. After an internship I moved to Krakow, Poland, where I worked as a developer. Now fully established in Poland, I am looking for new opportunities to grow and develop my skills as a developer. Take a look at my portfolio and feel free to contact me if you have any questions or opportunities for me.',
    es: 'Nací y crecí en España, donde decidí estudiar desarrollo de software. Me titulé con dos grados superiores oficiales: Técnico Superior en Desarrollo de Aplicaciones Web y Técnico Superior en Desarrollo de Aplicaciones Multiplataforma. Mientras estudiaba, trabajé a tiempo parcial como desarrollador web.\n\nLa tecnología siempre me ha apasionado y busco constantemente nuevos retos y oportunidades para aprender y crecer. Después de unas prácticas me mudé a Cracovia (Polonia), donde trabajé como desarrollador. Ahora, establecido en Polonia, busco nuevas oportunidades para seguir creciendo como desarrollador. Echa un vistazo a mi portfolio y escríbeme si tienes alguna pregunta u oportunidad para mí.',
  },
  portrait: '', // Placeholder; actual image path to be set in the live site
  portraitAlt: {
    pl: 'Portret Julena Zulaiki',
    en: 'Portrait of Julen Zulaika',
    es: 'Retrato de Julen Zulaika',
  },
  cvUrl: 'https://drive.google.com/file/d/1TCCniR-EGrRpDTR-tABxyORw6mipbi5f/view?usp=sharing',
  email: 'julenz485@gmail.com',
  socials: [
    {
      kind: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/julen-zulaika-kerexeta/',
    },
    { kind: 'github', label: 'GitHub', href: 'https://github.com/JulenZZZ' },
    { kind: 'fiverr', label: 'Fiverr', href: 'https://www.fiverr.com/jzulaika' },
  ],
};
