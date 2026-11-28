import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AboutPage } from './about-page';
import { LanguageService } from '../../core/language.service';
import { SeoService } from '../../core/seo.service';
import { provideTestTranslations } from '../../../testing/translations';

describe('AboutPage', () => {
  let fixture: ComponentFixture<AboutPage>;
  let seoSpy: jasmine.SpyObj<SeoService>;

  beforeEach(async () => {
    seoSpy = jasmine.createSpyObj<SeoService>('SeoService', [
      'build',
      'setAlternates',
      'setJsonLd',
    ]);
    await TestBed.configureTestingModule({
      imports: [AboutPage],
      providers: [
        { provide: SeoService, useValue: seoSpy },
        provideTestTranslations(),
      ],
    }).compileComponents();
    TestBed.inject(LanguageService).use('pl');
    fixture = TestBed.createComponent(AboutPage);
    fixture.detectChanges();
  });

  it('renders the bio and a 2-diploma timeline', () => {
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('technologie');
    expect(fixture.nativeElement.querySelectorAll('.timeline li').length).toBe(2);
  });

  it('includes the Kraków note and a CV link', () => {
    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Krakowa');
    const cv = fixture.nativeElement.querySelector('.bio-copy a[href*="drive.google.com"]');
    expect(cv).withContext('CV link').toBeTruthy();
  });

  it('shows the <JZ/> tech card with a 10:9 ratio while there is no photo', () => {
    const card = fixture.nativeElement.querySelector('.bio-portrait .hero-tech-card');
    expect(card.textContent).toContain('<JZ/>');
    expect(getComputedStyle(card).aspectRatio).toBe('10 / 9');
  });

  /* TODO(foto de perfil): descomentar cuando `portrait` tenga la ruta de la
     foto, y borrar el test anterior de la tarjeta <JZ/>. */
  // it('shows the profile photo instead of the tech card', () => {
  //   const img = fixture.nativeElement.querySelector('.bio-portrait img');
  //   expect(img.getAttribute('alt')).toBe('Portret Julena Zulaiki');
  //   expect(fixture.nativeElement.querySelector('.hero-tech-card')).toBeNull();
  // });

  it('builds localized SEO meta, alternates and Person JSON-LD on init', () => {
    expect(seoSpy.build).toHaveBeenCalledTimes(1);
    const meta = seoSpy.build.calls.mostRecent().args[0];
    expect(meta.locale).toBe('pl');
    expect(meta.canonical).toContain('/pl/o-mnie');
    expect(seoSpy.setAlternates).toHaveBeenCalledTimes(1);
    const jsonLd = seoSpy.setJsonLd.calls.mostRecent().args[0] as { '@type': string };
    expect(jsonLd['@type']).toBe('Person');
  });
});
