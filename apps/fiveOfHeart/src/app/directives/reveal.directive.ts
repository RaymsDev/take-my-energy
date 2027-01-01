import { isPlatformBrowser } from '@angular/common';
import {
  Directive,
  ElementRef,
  inject,
  Input,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
} from '@angular/core';

/**
 * Plays an entrance once, when the element scrolls into view:
 * "rise" for text, "clip" for photos, "group" for components that animate
 * their own children. What is already on screen is left alone.
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  @Input() appReveal: 'rise' | 'clip' | 'group' | '' = '';
  @Input() revealIndex = 0;

  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    if (
      !this.isBrowser ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          this.element.classList.add('revealed');
          this.observer?.disconnect();
        } else if (!this.element.dataset['reveal']) {
          this.element.style.setProperty('--reveal-i', `${this.revealIndex}`);
          this.element.dataset['reveal'] = this.appReveal || 'rise';
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    this.observer.observe(this.element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
