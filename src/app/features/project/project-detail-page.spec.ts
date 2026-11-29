import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, ParamMap, convertToParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ProjectDetailPage } from './project-detail-page';
import { LanguageService } from '../../core/language.service';
import { SeoService } from '../../core/seo.service';
import { provideTestTranslations } from '../../../testing/translations';

describe('ProjectDetailPage', () => {
  let seoSpy: jasmine.SpyObj<SeoService>;
  let languages: LanguageService;
  let params: BehaviorSubject<ParamMap>;

  beforeEach(async () => {
    params = new BehaviorSubject(convertToParamMap({}));
    seoSpy = jasmine.createSpyObj<SeoService>('SeoService', [
      'build',
      'setAlternates',
      'setJsonLd',
    ]);
    await TestBed.configureTestingModule({
      imports: [ProjectDetailPage],
      providers: [
        { provide: SeoService, useValue: seoSpy },
        provideTestTranslations(),
        { provide: ActivatedRoute, useFactory: () => ({ paramMap: params }) },
      ],
    }).compileComponents();
    languages = TestBed.inject(LanguageService);
  });

  function setup(slug: string, lang: 'pl' | 'en' | 'es' = 'en'): ComponentFixture<ProjectDetailPage> {
    languages.use(lang);
    params.next(convertToParamMap({ slug }));
    const fixture = TestBed.createComponent(ProjectDetailPage);
    fixture.detectChanges();
    return fixture;
  }

  it('renders masthead, tech list and description for a known slug', () => {
    const fixture = setup('todo-list-app');
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('To-Do List App');
    expect(fixture.nativeElement.querySelectorAll('.tech li').length).toBe(4);
    expect(
      fixture.nativeElement.querySelector('.description p').textContent.length,
    ).toBeGreaterThan(50);
  });

  const frames = [
    ['yourmed', '1400 / 618'],
    ['todo-list-app', '1000 / 455'],
    ['choreographer-website', '800 / 366'],
    ['job-portal', '16 / 10'],
  ];

  for (const [slug, ratio] of frames) {
    it(`sizes the gallery frame of ${slug} to ${ratio}`, () => {
      const frame = setup(slug).nativeElement.querySelector('.gallery .placeholder-art');
      expect(frame.style.aspectRatio).toBe(ratio);
    });
  }

  it('presents what the project does and how it is built', () => {
    const el = setup('yourmed').nativeElement;
    expect(el.querySelectorAll('.features li').length).toBe(5);
    expect(el.querySelector('.engineering').textContent).toContain('.NET 8');
  });

  it('translates the new sections into Spanish', () => {
    const el = setup('todo-list-app', 'es').nativeElement;
    expect(el.querySelector('#features-title').textContent).toContain('Qué hace');
    expect(el.querySelector('.features li').textContent).toContain('Registro');
  });

  it('links to the public repositories next to the live site', () => {
    const links = [...setup('yourmed').nativeElement.querySelectorAll('.live-link .code-link')].map(
      (a) => (a as HTMLAnchorElement).getAttribute('href'),
    );
    expect(links).toEqual([
      'https://github.com/JulenZZZ/MedicalAppointmentAPP',
      'https://github.com/JulenZZZ/MedicalAppointmentAPI',
    ]);
  });

  it('shows no code link for a private repository', () => {
    expect(setup('todo-list-app').nativeElement.querySelector('.code-link')).toBeNull();
  });

  it('renders each description paragraph separately', () => {
    const paragraphs = setup('yourmed').nativeElement.querySelectorAll('.description p');
    expect(paragraphs.length).toBe(2);
    expect(paragraphs[1].textContent).toContain('demo project');
  });

  it('hides the arrow-key hint when there is a single image', () => {
    expect(setup('yourmed').nativeElement.querySelector('.gallery-wrap .hint')).toBeNull();
  });

  it('renders a single-image gallery without arrow buttons', () => {
    const fixture = setup('todo-list-app');
    const region = fixture.nativeElement.querySelector('[aria-roledescription="carousel"]');
    expect(region).withContext('carousel region').toBeTruthy();
    expect(region.getAttribute('tabindex')).toBe('0');
    expect(fixture.nativeElement.querySelectorAll('.gallery .slide').length).toBe(1);
    expect(fixture.nativeElement.querySelector('.gallery-nav')).toBeNull();
  });

  /* TODO(galería): descomentar cuando To-Do List tenga una segunda imagen en
     `images`, y borrar el test anterior de imagen única. */
  // it('has a keyboard-operable scroll-snap gallery with arrows', () => {
  //   const fixture = setup('todo-list-app');
  //   const region = fixture.nativeElement.querySelector('[aria-roledescription="carousel"]');
  //   const counter = () => fixture.nativeElement.querySelector('.gallery-nav span').textContent;
  //   expect(counter()).toContain('1 / 2');
  //   region.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
  //   fixture.detectChanges();
  //   expect(counter()).toContain('2 / 2');
  // });

  const liveSites = [
    ['yourmed', 'https://yourmed-phi.vercel.app/'],
    ['todo-list-app', 'https://to-do-list-app-angular-frontend.vercel.app/'],
    ['choreographer-website', 'https://www.choreografkrakow.pl/'],
  ];

  for (const [slug, url] of liveSites) {
    it(`links to the live website below the title of ${slug}`, () => {
      const fixture = setup(slug);
      const link = fixture.nativeElement.querySelector('.masthead h1 + .live-link a');
      expect(link.getAttribute('href')).toBe(url);
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      expect(link.textContent).toContain('Visit website');
    });
  }

  it('translates the live website link into Polish', () => {
    const fixture = setup('yourmed', 'pl');
    const link = fixture.nativeElement.querySelector('.live-link a');
    expect(link.textContent).toContain('Odwiedź stronę');
  });

  it('shows the project in Spanish', () => {
    const el = setup('yourmed', 'es').nativeElement;
    expect(el.querySelector('.live-link a').textContent).toContain('Visitar la web');
    expect(el.querySelector('.lead').textContent).toContain('citas médicas');
    expect(seoSpy.build.calls.mostRecent().args[0].canonical).toContain('/es/portfolio/yourmed');
  });

  it('shows no website button for a project without a website', () => {
    const fixture = setup('job-portal');
    expect(fixture.nativeElement.querySelector('.live-link .btn-primary')).toBeNull();
  });

  /* TODO(web de Job Portal): descomentar al añadir `links.live` a job-portal
     (poner la URL real) y borrar el test anterior. */
  // it('links to the Job Portal live website', () => {
  //   const fixture = setup('job-portal');
  //   const link = fixture.nativeElement.querySelector('.live-link a');
  //   expect(link.getAttribute('href')).toBe('https://URL-DE-JOB-PORTAL/');
  // });

  it('renders prev/next project navigation and a contact CTA', () => {
    const fixture = setup('todo-list-app');
    const neighbors = fixture.nativeElement.querySelectorAll('.neighbor');
    expect(neighbors.length).toBe(2);
    expect(neighbors[0].getAttribute('href')).toContain('yourmed');
    expect(neighbors[1].getAttribute('href')).toContain('choreographer-website');
    expect(fixture.nativeElement.querySelector('app-cta-block')).toBeTruthy();
  });

  it('has no previous project on the first one (YourMed)', () => {
    const fixture = setup('yourmed');
    const neighbors = fixture.nativeElement.querySelectorAll('.neighbor');
    expect(neighbors.length).toBe(1);
    expect(neighbors[0].getAttribute('href')).toContain('todo-list-app');
  });

  it('renders a localized 404 with noindex for an unknown slug', () => {
    const fixture = setup('no-such-project', 'pl');
    expect(fixture.nativeElement.querySelector('.not-found h1').textContent).toContain(
      'Nie znaleziono',
    );
    expect(fixture.nativeElement.querySelector('.not-found a').getAttribute('href')).toContain(
      '/portfolio',
    );
    const meta = seoSpy.build.calls.mostRecent().args[0];
    expect(meta.noindex).toBeTrue();
    expect(meta.locale).toBe('pl');
  });

  it('builds project SEO meta with CreativeWork JSON-LD for a known slug', () => {
    setup('job-portal');
    const meta = seoSpy.build.calls.mostRecent().args[0];
    expect(meta.title).toContain('Job Portal Site');
    expect(meta.canonical).toContain('/en/portfolio/job-portal');
    expect(seoSpy.setAlternates).toHaveBeenCalled();
    const jsonLd = seoSpy.setJsonLd.calls.mostRecent().args[0] as { '@type': string };
    expect(jsonLd['@type']).toBe('CreativeWork');
  });
});
