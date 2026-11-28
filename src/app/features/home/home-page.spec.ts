import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomePage } from './home-page';
import { LanguageService } from '../../core/language.service';
import { SeoService } from '../../core/seo.service';
import { provideTestTranslations } from '../../../testing/translations';

describe('HomePage', () => {
  let fixture: ComponentFixture<HomePage>;
  let seoSpy: jasmine.SpyObj<SeoService>;
  let languages: LanguageService;

  beforeEach(async () => {
    seoSpy = jasmine.createSpyObj<SeoService>('SeoService', [
      'build',
      'setAlternates',
      'setJsonLd',
    ]);
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [
        provideRouter([]),
        { provide: SeoService, useValue: seoSpy },
        provideTestTranslations(),
      ],
    }).compileComponents();
    languages = TestBed.inject(LanguageService);
    languages.use('en');
    fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
  });

  it('creates the editorial hero with gradient name treatment', () => {
    const h1 = fixture.nativeElement.querySelector('#hero-name');
    expect(h1).withContext('hero h1').toBeTruthy();
    expect(h1.querySelector('.name-gradient').textContent).toContain('Julen Zulaika');
  });

  const greetings = [
    ['pl', 'Cześć, jestem'],
    ['en', "Hi, I'm"],
    ['es', 'Hola, soy'],
  ] as const;

  for (const [lang, greeting] of greetings) {
    it(`greets in ${lang}`, () => {
      languages.use(lang);
      const localized = TestBed.createComponent(HomePage);
      localized.detectChanges();
      expect(localized.nativeElement.querySelector('#hero-name').textContent).toContain(greeting);
    });
  }

  it('declares a Spanish hreflang alternate', () => {
    const alternates = seoSpy.setAlternates.calls.mostRecent().args[0];
    expect(alternates).toContain(
      jasmine.objectContaining({ lang: 'es', href: jasmine.stringMatching(/\/es$/) }),
    );
  });

  it('renders a 12-item grouped skills strip', () => {
    const badges = fixture.nativeElement.querySelectorAll('.skill-badge');
    expect(badges.length).withContext('12 skills').toBe(12);
    expect(fixture.nativeElement.querySelectorAll('.skill-group').length).toBeGreaterThan(0);
  });

  it('shows 3 featured projects plus a view-all link', () => {
    expect(fixture.nativeElement.querySelectorAll('.project-card').length).toBe(3);
    expect(fixture.nativeElement.querySelector('.view-all a').getAttribute('href')).toContain(
      '/portfolio',
    );
  });

  it('shows YourMed as the first featured project', () => {
    const titles = [...fixture.nativeElement.querySelectorAll('.project-card h3')].map((h) =>
      (h as HTMLElement).textContent!.trim(),
    );
    expect(titles).toEqual(['YourMed', 'To-Do List App', 'Choreographer Personal Website']);
  });

  it('shows the <JZ/> tech card with a 10:9 ratio while there is no photo', () => {
    const card = fixture.nativeElement.querySelector('.hero-portrait .hero-tech-card');
    expect(card.textContent).toContain('<JZ/>');
    expect(getComputedStyle(card).aspectRatio).toBe('10 / 9');
  });

  /* TODO(foto de perfil): descomentar cuando `portrait` tenga la ruta de la
     foto, y borrar el test anterior de la tarjeta <JZ/>. */
  // it('shows the profile photo instead of the tech card', () => {
  //   const img = fixture.nativeElement.querySelector('.hero-portrait img');
  //   expect(img.getAttribute('alt')).toBe('Portrait of Julen Zulaika');
  //   expect(img.getAttribute('fetchpriority')).toBe('high');
  //   expect(fixture.nativeElement.querySelector('.hero-tech-card')).toBeNull();
  // });

  it('renders the sticky mobile CTA bar with mail + portfolio links', () => {
    const bar = fixture.nativeElement.querySelector('.sticky-cta');
    expect(bar).toBeTruthy();
    expect(bar.querySelector('.sticky-mail').getAttribute('href')).toContain(
      'mailto:julenz485@gmail.com',
    );
    expect(bar.querySelector('.sticky-portfolio').getAttribute('href')).toContain('/portfolio');
  });

  it('builds SEO meta, alternates and Person JSON-LD on init', () => {
    expect(seoSpy.build).toHaveBeenCalledTimes(1);
    const meta = seoSpy.build.calls.mostRecent().args[0];
    expect(meta.title).toContain('Julen Zulaika');
    expect(meta.canonical).toContain('/en');
    expect(meta.locale).toBe('en');
    expect(meta.ogImage).toContain('/og-default.png');
    expect(seoSpy.setAlternates).toHaveBeenCalledTimes(1);
    expect(seoSpy.setJsonLd).toHaveBeenCalledTimes(1);
    const jsonLd = seoSpy.setJsonLd.calls.mostRecent().args[0] as { '@type': string };
    expect(jsonLd['@type']).toBe('Person');
  });
});
