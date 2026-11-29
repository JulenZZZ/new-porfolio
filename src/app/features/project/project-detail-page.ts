import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { LanguageService } from '../../core/language.service';
import { SeoService } from '../../core/seo.service';
import { PortfolioService } from '../../services/portfolio.service';
import { textIn } from '../../models/lang';
import { CodeLink, ProjectImage } from '../../models/project';
import { pageUrl, projectUrl } from '../../i18n/routes.i18n';
import { environment } from '../../../environments/environment';
import { CtaBlock } from '../../shared/cta-block';
import { PlaceholderArt } from '../../shared/placeholder-art';
import { RevealDirective } from '../../shared/reveal.directive';
import { TranslateService } from '@ngx-translate/core';

const siteUrl = environment.siteUrl;

/** Project detail: masthead, tech list, description, keyboard-operable
 *  scroll-snap gallery, prev/next nav, contact CTA. Unknown slug → 404. */
@Component({
  selector: 'app-project-detail-page',
  standalone: true,
  imports: [RevealDirective, CtaBlock, PlaceholderArt],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="detail">
      @if (project(); as p) {
        <p class="back" appReveal>
          <a [href]="portfolioUrl()">{{ t('project.back') }}</a>
        </p>
        <header class="masthead" appReveal>
          <p class="eyebrow">{{ yearRole(p.year, roleText()) }}</p>
          <h1>{{ p.title }}</h1>
          @if (p.links.live || p.links.code) {
            <p class="live-link">
              @if (p.links.live; as live) {
                <a class="btn-primary" [href]="live" target="_blank" rel="noopener noreferrer">{{
                  t('project.visitSite')
                }}</a>
              }
              @for (repo of p.links.code; track repo.url) {
                <a class="btn-ghost code-link" [href]="repo.url" target="_blank" rel="noopener noreferrer">{{
                  t(codeLabel(repo.kind))
                }}</a>
              }
            </p>
          }
          <p class="lead">{{ tagline() }}</p>
        </header>

        <section class="description" aria-labelledby="desc-title" appReveal>
          <h2 id="desc-title" class="visually-hidden">{{ p.title }}</h2>
          @for (paragraph of paragraphs(); track $index) {
            <p>{{ paragraph }}</p>
          }
        </section>

        <section class="features" aria-labelledby="features-title" appReveal>
          <h2 id="features-title">{{ t('project.featuresTitle') }}</h2>
          <ol>
            @for (item of features(); track $index) {
              <li>{{ item }}</li>
            }
          </ol>
        </section>

        <section class="engineering" aria-labelledby="engineering-title" appReveal>
          <h2 id="engineering-title">{{ t('project.engineeringTitle') }}</h2>
          <ul>
            @for (item of engineering(); track $index) {
              <li>{{ item }}</li>
            }
          </ul>
        </section>

        <section class="tech" aria-labelledby="tech-title" appReveal>
          <h2 id="tech-title">{{ t('project.techTitle') }}</h2>
          <ul>
            @for (tech of p.tech; track tech) {
              <li>{{ tech }}</li>
            }
          </ul>
        </section>

        <section class="gallery-wrap" aria-labelledby="gallery-title" appReveal>
          <h2 id="gallery-title">{{ t('project.galleryTitle') }}</h2>
          @if (p.images.length > 1) {
            <p class="hint">{{ t('project.galleryHint') }}</p>
          }
          <div
            class="gallery"
            role="region"
            aria-roledescription="carousel"
            aria-label="{{ p.title }}"
            tabindex="0"
            (keydown)="onGalleryKey($event)"
          >
            <div class="track">
              @for (img of p.images; track $index; let i = $index) {
                <figure
                  class="slide"
                  [class.active]="i === activeImage()"
                  [attr.aria-hidden]="i !== activeImage()"
                >
                  <app-placeholder-art
                    [src]="img.src"
                    [alt]="imgAlt(i)"
                    monogram="JZ"
                    [ratio]="imageRatio(img)"
                  />
                </figure>
              }
            </div>
          </div>
          @if (p.images.length > 1) {
            <p class="gallery-nav">
              <button type="button" (click)="stepImage(-1)" [attr.aria-label]="t('project.prevImage')">
                ←
              </button>
              <span aria-live="polite">{{ activeImage() + 1 }} / {{ p.images.length }}</span>
              <button type="button" (click)="stepImage(1)" [attr.aria-label]="t('project.nextImage')">
                →
              </button>
            </p>
          }
        </section>

        <nav class="neighbors" aria-label="Projects">
          @if (neighbors().prev; as prev) {
            <a class="neighbor" [href]="projectHref(prev.slug)">
              <span>{{ t('project.prevProject') }}</span>
              <strong>{{ prev.title }}</strong>
            </a>
          }
          @if (neighbors().next; as next) {
            <a class="neighbor neighbor--next" [href]="projectHref(next.slug)">
              <span>{{ t('project.nextProject') }}</span>
              <strong>{{ next.title }}</strong>
            </a>
          }
        </nav>

        <app-cta-block
          [title]="t('project.contactTitle')"
          [text]="t('project.contactBody')"
          [primary]="{ label: t('project.contactCta'), href: contactUrl() }"
        />
      } @else {
        <div class="not-found" appReveal>
          <p class="eyebrow">{{ t('project.notFoundEyebrow') }}</p>
          <h1>{{ t('project.notFoundTitle') }}</h1>
          <p>{{ t('project.notFoundBody') }}</p>
          <p>
            <a class="btn-ghost" [href]="portfolioUrl()">{{ t('project.back') }}</a>
          </p>
        </div>
      }
    </main>
  `,
  styles: `
    .detail {
      max-width: var(--container-narrow);
      margin: 0 auto;
      padding: 0 var(--space-6);
    }
    .back {
      padding-top: var(--section-rhythm);
      margin-bottom: var(--space-10);
    }
    .back a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      font-weight: 600;
      text-decoration: none;
    }
    .masthead {
      padding-bottom: var(--space-12);
      border-bottom: 1px solid var(--line);
    }
    h1 {
      margin: var(--space-3) 0 var(--space-6);
    }
    .live-link {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-3);
      margin-bottom: var(--space-8);
    }
    .lead {
      font-size: var(--text-lead);
      line-height: var(--leading-lead);
      color: var(--muted);
    }
    section {
      margin-top: var(--space-16);
    }
    section h2 {
      margin-bottom: var(--space-6);
    }
    section h2::before {
      content: '';
      display: block;
      width: var(--space-10);
      height: 3px;
      margin-bottom: var(--space-4);
      border-radius: var(--radius-pill);
      background: var(--ember);
    }
    .tech ul {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-3);
      list-style: none;
      padding: 0;
    }
    .tech li {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      padding: var(--space-2) var(--space-4);
      border: 1px solid var(--line);
      border-radius: var(--radius-pill);
      background: var(--surface);
      font-family: var(--font-mono);
      font-size: 0.875rem;
    }
    .tech li::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--teal);
    }
    .description {
      padding: var(--space-8);
      background: var(--surface);
      border: 1px solid var(--line);
      border-left: 3px solid var(--teal);
      border-radius: var(--radius-card);
      box-shadow: var(--shadow-soft);
    }
    .description p {
      max-width: none;
    }
    .description p + p {
      margin-top: var(--space-6);
      padding-top: var(--space-6);
      border-top: 1px solid var(--line);
      color: var(--muted);
    }
    .features ol,
    .engineering ul {
      display: grid;
      gap: var(--space-3);
      list-style: none;
      padding: 0;
    }
    .features ol {
      counter-reset: feature;
    }
    .features li {
      counter-increment: feature;
      display: flex;
      gap: var(--space-4);
      padding: var(--space-4) var(--space-5);
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: var(--radius-card);
    }
    .features li::before {
      content: counter(feature, decimal-leading-zero);
      font-family: var(--font-mono);
      color: var(--teal-deep);
    }
    .engineering li {
      padding-left: var(--space-5);
      border-left: 2px solid var(--teal);
      color: var(--muted);
    }
    .hint {
      margin-bottom: var(--space-4);
      color: var(--muted);
      font-size: 0.875rem;
    }
    .gallery {
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      border-radius: var(--radius-card);
      box-shadow: var(--shadow-soft);
    }
    .gallery:focus-visible {
      outline: var(--focus-ring);
      outline-offset: var(--focus-offset);
    }
    .track {
      display: flex;
      gap: var(--space-4);
    }
    .slide {
      flex: 0 0 100%;
      scroll-snap-align: start;
    }
    .gallery-nav {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-4);
      margin: var(--space-6) auto 0;
    }
    .gallery-nav button {
      min-width: 44px;
      border-radius: var(--radius-pill);
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--ink);
      cursor: pointer;
    }
    .neighbors {
      display: grid;
      gap: var(--space-4);
      margin-top: var(--space-20);
      padding-top: var(--space-8);
      border-top: 1px solid var(--line);
    }
    .neighbor {
      display: block;
      padding: var(--space-5) var(--space-6);
      border: 1px solid var(--line);
      border-radius: var(--radius-card);
      background: var(--surface);
      color: var(--ink);
      text-decoration: none;
      transition:
        border-color var(--dur-fast) var(--ease-out),
        transform var(--dur-fast) var(--ease-out);
    }
    .neighbor:hover,
    .neighbor:focus-visible {
      border-color: var(--teal);
      transform: translateY(-2px);
    }
    .neighbor span {
      color: var(--teal-deep);
      font-size: 0.875rem;
      font-weight: 600;
    }
    .neighbor strong {
      display: block;
      margin-top: var(--space-2);
      font-family: var(--font-display);
      font-weight: 500;
      font-size: var(--text-h3);
    }
    @media (min-width: 640px) {
      .neighbors {
        grid-template-columns: 1fr 1fr;
      }
      .neighbor--next {
        grid-column: 2;
        text-align: right;
      }
    }
    .not-found {
      padding: var(--section-rhythm) 0;
      text-align: center;
    }
  `,
})
export class ProjectDetailPage {
  private readonly store = inject(PortfolioService);
  private readonly languages = inject(LanguageService);
  private readonly seo = inject(SeoService);
  private readonly params = toSignal(inject(ActivatedRoute).paramMap);
  private readonly translations = inject(TranslateService);

  protected readonly effLang = this.languages.currentLang;
  /** Static v1 data is always present (see HomePage note on `AsyncData`). */
  protected readonly t = (key: string, params?: Record<string, any>) =>
      this.translations.instant(key, params);  
  protected readonly slug = computed(() => this.params()?.get('slug') ?? '');
  protected readonly project = computed(() => this.store.projectBySlug(this.slug())().data);
  protected readonly neighbors = computed(() => this.store.neighborsOf(this.slug()));
  protected readonly tagline = computed(() => {
    const p = this.project();
    return p ? textIn(this.effLang(), p.tagline) : '';
  });
  protected readonly description = computed(() => {
    const p = this.project();
    return p ? textIn(this.effLang(), p.description) : '';
  });
  protected readonly features = computed(() =>
    (this.project()?.features ?? []).map((item) => textIn(this.effLang(), item)),
  );
  protected readonly engineering = computed(() =>
    (this.project()?.engineering ?? []).map((item) => textIn(this.effLang(), item)),
  );
  /** `\n\n` in the data separates paragraphs. */
  protected readonly paragraphs = computed(() => this.description().split('\n\n'));
  protected readonly roleText = computed(() => {
    const p = this.project();
    return p ? textIn(this.effLang(), p.role) : '';
  });
  protected readonly portfolioUrl = computed(() => pageUrl(this.effLang(), 'portfolio'));
  protected readonly contactUrl = computed(() => pageUrl(this.effLang(), 'contact'));
  protected readonly activeImage = signal(0);

  constructor() {
    /* Router reuses this component across :slug navigations — refresh SEO
     * and the gallery cursor whenever slug or language changes. */
    effect(
      () => {
        const lang = this.effLang();
        /* `project` already depends on `slug` — reading it subscribes this
         * effect to slug, language and data changes. */
        const p = this.project();
        this.activeImage.set(0);
        if (p) {
          const canonical = `${siteUrl}${projectUrl(lang, p.slug)}`;
          this.seo.build({
            title: `${p.title} · Julen Zulaika`,
            description: textIn(lang, p.tagline),
            canonical,
            ogImage: `${siteUrl}/og-default.png`,
            ogImageAlt: `${p.title} — ${textIn(lang, p.tagline)}`,
            locale: lang,
          });
          this.seo.setAlternates([
            { lang: 'pl', href: `${siteUrl}${projectUrl('pl', p.slug)}` },
            { lang: 'en', href: `${siteUrl}${projectUrl('en', p.slug)}` },
            { lang: 'es', href: `${siteUrl}${projectUrl('es', p.slug)}` },
            { lang: 'x-default', href: `${siteUrl}${projectUrl('pl', p.slug)}` },
          ]);
          this.seo.setJsonLd({
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: p.title,
            description: textIn(lang, p.description),
            url: canonical,
            datePublished: String(p.year),
            keywords: p.tech.join(', '),
            author: { '@type': 'Person', name: 'Julen Zulaika' },
          });
        } else {
          this.seo.build({
            title: { pl: 'Nie znaleziono', en: 'Not found', es: 'No encontrado' }[lang] + ' · Julen Zulaika',
            description: { pl: 'Nie znaleziono projektu.', en: 'Project not found.', es: 'Proyecto no encontrado.' }[lang],
            canonical: `${siteUrl}${pageUrl(lang, 'portfolio')}`,
            ogImage: `${siteUrl}/og-default.png`,
            ogImageAlt: 'Julen Zulaika — portfolio',
            locale: lang,
            noindex: true,
          });
          this.seo.setAlternates([
            { lang: 'pl', href: `${siteUrl}${pageUrl('pl', 'portfolio')}` },
            { lang: 'en', href: `${siteUrl}${pageUrl('en', 'portfolio')}` },
            { lang: 'es', href: `${siteUrl}${pageUrl('es', 'portfolio')}` },
            { lang: 'x-default', href: `${siteUrl}${pageUrl('pl', 'portfolio')}` },
          ]);
        }
      },
      { allowSignalWrites: true },
    );
  }

  protected yearRole(year: number, role: string): string {
    return `${year} · ${role}`;
  }

  protected codeLabel(kind: CodeLink['kind']): string {
    return { app: 'project.codeApp', api: 'project.codeApi', source: 'project.codeSource' }[kind];
  }

  /** Frame matches the screenshot so nothing is cropped; 16:10 if unsized. */
  protected imageRatio(img: ProjectImage): string {
    return img.width && img.height ? `${img.width} / ${img.height}` : '16 / 10';
  }

  protected imgAlt(i: number): string {
    const p = this.project();
    const img = p?.images[i];
    return img ? textIn(this.effLang(), img.alt) : '';
  }

  protected stepImage(dir: 1 | -1): void {
    const p = this.project();
    if (!p || p.images.length < 2) return;
    const n = p.images.length;
    this.activeImage.set((this.activeImage() + dir + n) % n);
    this.scrollToActive();
  }

  protected onGalleryKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.stepImage(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.stepImage(-1);
    }
  }

  private scrollToActive(): void {
    if (typeof document === 'undefined') return;
    const slides = document.querySelectorAll('.gallery .slide');
    slides[this.activeImage()]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'start',
      block: 'nearest',
    });
  }

  protected projectHref(slug: string): string {
    return projectUrl(this.effLang(), slug);
  }
}
