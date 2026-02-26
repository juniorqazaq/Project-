import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NAV_LINKS } from '../../core/constants/content.constants';
import { ScrollService } from '../../core/services/scroll';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav>
      <div class="container nav-wrap">
        <a class="logo-wrap" (click)="scrollTo('home')">
          <span class="logo-white">YOUR</span>
          <span class="logo-green">BRAND</span>
        </a>
        
        <div class="desktop-menu">
          @for (link of navLinks; track link.href) {
            <a class="badge-outline" (click)="scrollTo(link.href)">
              {{ link.label }}
            </a>
          }
          <a class="badge-outline cta-nav" (click)="scrollTo('contact')">Connect wallet</a>
        </div>

        <button class="mobile-toggle" (click)="menuOpen.set(!menuOpen())" aria-label="Toggle menu">
          <div class="hamburger" [class.open]="menuOpen()">
            <span></span><span></span><span></span>
          </div>
        </button>
      </div>

      @if (menuOpen()) {
        <div class="mobile-menu">
          @for (link of navLinks; track link.href) {
            <a class="badge-outline" style="min-width: 150px; text-align: center" (click)="scrollTo(link.href); menuOpen.set(false)">
              {{ link.label }}
            </a>
          }
          <div class="mobile-cta">
            <a class="badge-green" (click)="scrollTo('contact'); menuOpen.set(false)">Connect wallet</a>
          </div>
        </div>
      }
    </nav>
  `,
  styles: [`
    nav {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 1000;
      padding: 1.5rem 0;
      background: transparent;
    }
    .nav-wrap {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo-wrap {
      display: flex;
      align-items: center;
      cursor: pointer;
      transition: transform 0.2s;
    }
    .logo-wrap:hover {
      transform: scale(1.05);
    }
    .logo-white {
      background: var(--white);
      color: var(--dark);
      font-family: var(--font-display);
      font-size: 1.4rem;
      padding: 0.1rem 0.8rem 0rem;
      border-radius: var(--radius-pill);
      z-index: 2;
      border: 1px solid var(--dark);
      letter-spacing: 0.05em;
    }
    .logo-green {
      background: var(--green);
      color: var(--dark);
      font-family: var(--font-mono);
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.3rem 0.9rem;
      border-radius: var(--radius-pill);
      margin-left: -12px;
      z-index: 1;
      border: 1px solid var(--dark);
      display: flex;
      align-items: center;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .desktop-menu {
      display: none;
      align-items: center;
      gap: 0.75rem;
      @media (min-width: 768px) { display: flex; }
    }
    .badge-outline {
      cursor: pointer;
      transition: transform 0.2s, background 0.2s;
    }
    .badge-outline:hover {
      background: rgba(255, 255, 255, 0.1);
      transform: translateY(-2px);
    }
    .cta-nav {
      margin-left: 1.5rem;
      border-color: var(--white);
    }
    .mobile-toggle {
      display: block;
      background: none;
      border: none;
      cursor: pointer;
      z-index: 1001;
      @media (min-width: 768px) { display: none; }
    }
    .hamburger {
      width: 24px;
      height: 20px;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .hamburger span {
      display: block;
      height: 2px;
      width: 100%;
      background: var(--white);
      transition: all 0.3s;
      border-radius: 2px;
    }
    .hamburger.open span:nth-child(1) { transform: translateY(9px) rotate(45deg); }
    .hamburger.open span:nth-child(2) { opacity: 0; }
    .hamburger.open span:nth-child(3) { transform: translateY(-9px) rotate(-45deg); }
    .mobile-menu {
      position: absolute;
      top: 100%;
      left: 0;
      width: 100%;
      background: var(--blue-dark);
      padding: 2rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
      border-bottom: 1px solid rgba(255,255,255,0.05);
      animation: slideDown 0.3s ease forwards;
    }
    .mobile-cta { margin-top: 1rem; }
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavbarComponent {
  navLinks = NAV_LINKS;
  menuOpen = signal(false);
  private scrollService = inject(ScrollService);

  scrollTo(sectionId: string) {
    this.scrollService.scrollTo(sectionId);
  }
}
