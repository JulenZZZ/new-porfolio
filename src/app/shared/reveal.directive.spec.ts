import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { RevealDirective } from './reveal.directive';

@Component({
  imports: [RevealDirective],
  template: `<p appReveal [appRevealDelay]="80">Witaj, świecie — ąćęłńśźż</p>`,
})
class HostComponent {}

describe('RevealDirective', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('applies the stagger delay as --reveal-delay', () => {
    const el = fixture.debugElement.query(By.directive(RevealDirective))
      .nativeElement as HTMLElement;
    expect(el.style.getPropertyValue('--reveal-delay')).toBe('80ms');
  });

  /** IntersectionObserver reports asynchronously, after a rendered frame. */
  const observed = () => new Promise((resolve) => setTimeout(resolve, 200));

  function render(style: string): HTMLElement {
    const other = TestBed.createComponent(HostComponent);
    const root = other.nativeElement as HTMLElement;
    root.setAttribute('style', style);
    other.detectChanges();
    return root.querySelector('p')!;
  }

  it('never hides content that is already on screen', async () => {
    const el = render('position: fixed; top: 0; left: 0');
    await observed();
    expect(el.classList.contains('reveal')).toBeFalse();
    expect(getComputedStyle(el).opacity).toBe('1');
  });

  it('hides off-screen content until it scrolls into view', async () => {
    const el = render('position: fixed; top: 200vh; left: 0');
    await observed();
    expect(el.classList.contains('reveal')).toBeTrue();
    expect(el.classList.contains('is-revealed')).toBeFalse();

    el.parentElement!.style.top = '0';
    await observed();
    expect(el.classList.contains('is-revealed')).toBeTrue();
  });
});
