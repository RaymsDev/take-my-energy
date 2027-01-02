import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  Inject,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';
import { SlidingPillDirective } from '../../directives/sliding-pill.directive';

/** Pages opening on a photo: the bar stays transparent until scrolling. */
const PHOTO_HEADER_PAGES = ['/', '/session'];

@Component({
  selector: 'app-burger-menu',
  imports: [RouterModule, SlidingPillDirective],
  templateUrl: './burger-menu.component.html',
  styleUrl: './burger-menu.component.scss',
})
export class BurgerMenuComponent implements OnInit {
  @ViewChild('menuButton') menuButton!: ElementRef<HTMLButtonElement>;
  isMenuOpen = false;
  isScrolled = false;
  private hasPhotoHeader = true;

  constructor(
    private router: Router,
    private destroyRef: DestroyRef,
    @Inject(PLATFORM_ID) private platformId: object,
  ) {}

  ngOnInit(): void {
    this.checkRoute(this.router.url);

    if (this.router.events) {
      this.router.events
        .pipe(
          filter((e) => e instanceof NavigationEnd),
          takeUntilDestroyed(this.destroyRef),
        )
        .subscribe((e: NavigationEnd) => {
          this.checkRoute(e.urlAfterRedirects);
          this.closeMenu();
        });
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (this.hasPhotoHeader && isPlatformBrowser(this.platformId)) {
      this.isScrolled = this.isPastPhoto();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isMenuOpen) {
      this.closeMenu();
      this.menuButton.nativeElement.focus();
    }
  }

  /** The panel only exists on small screens: never leave the page locked. */
  @HostListener('window:resize')
  onResize(): void {
    if (this.isMenuOpen && window.innerWidth > 900) {
      this.closeMenu();
    }
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    this.setPageLocked(this.isMenuOpen);
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    this.setPageLocked(false);
  }

  private isPastPhoto(): boolean {
    return window.scrollY > Math.min(window.innerHeight, 1100) * 0.82;
  }

  private setPageLocked(locked: boolean): void {
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = locked ? 'hidden' : '';
      document
        .querySelectorAll('main, app-footer')
        .forEach((element) => element.toggleAttribute('inert', locked));
    }
  }

  private checkRoute(url: string): void {
    const path = url.split(/[?#]/)[0] || '/';
    this.hasPhotoHeader = PHOTO_HEADER_PAGES.includes(path);
    if (!this.hasPhotoHeader) {
      this.isScrolled = true;
    } else if (isPlatformBrowser(this.platformId)) {
      this.isScrolled = this.isPastPhoto();
    }
  }
}
