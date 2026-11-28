import { Directive, ElementRef, PLATFORM_ID, afterNextRender, inject, input } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * The only animation primitive (plan §10, §15): IntersectionObserver reveal,
 * once, 12% visible, fade + 16px rise over --dur-slow. Elements already
 * on screen are left untouched. Stagger via
 * --reveal-delay (input milliseconds, ≤6 items desktop / ≤3 mobile).
 * prefers-reduced-motion → visible instantly (no observer).
 */
@Directive({
  selector: '[appReveal]',
})
export class RevealDirective {
  /** Stagger delay in milliseconds, applied as --reveal-delay. */
  readonly appRevealDelay = input(0);

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    afterNextRender(() => this.setup());
  }

  private setup(): void {
    const el = this.host.nativeElement;
    const delay = this.appRevealDelay();
    if (delay > 0) {
      el.style.setProperty('--reveal-delay', `${delay}ms`);
    }
    if (!isPlatformBrowser(this.platformId)) {
      el.classList.add('is-revealed');
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const hidden = el.classList.contains('reveal');
          if (entry.isIntersecting) {
            observer.disconnect();
            /* rAF avoids mutating classes in the geometry-read frame. */
            if (hidden) requestAnimationFrame(() => el.classList.add('is-revealed'));
          } else if (!hidden) {
            /* Only off-screen elements are hidden. Hiding visible
               prerendered content would make it flash and repaint. */
            el.classList.add('reveal');
          }
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
  }
}
