import { Component, HostListener, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { ScrollService } from '../../core/services/scroll';
import { SOCIAL_LINKS, NAV_LINKS } from '../../core/constants/content.constants';
import { fadeIn } from '../../core/animations/animations';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="logo flex-center" (click)="scrollTo('home')">
              Aura<span class="dot">.</span>
            </a>
            <p class="brand-desc">
              The ultimate framework for modern teams to build, scale, and ship incredible products at the speed of thought.
            </p>
            <div class="social-links">
              @for (social of SOCIAL_LINKS; track social.label) {
                <a [href]="social.url" [attr.aria-label]="social.label" class="social-icon">
                  {{ social.label[0] }}
                </a>
              }
            </div>
          </div>
          
          <div class="footer-links">
            <h4 class="col-title">Quick Links</h4>
            <ul>
              @for (link of NAV_LINKS; track link.href) {
                <li><a (click)="scrollTo(link.href)">{{ link.label }}</a></li>
              }
            </ul>
          </div>
          
          <div class="footer-links">
            <h4 class="col-title">Services</h4>
            <ul>
              <li><a href="#">Web Development</a></li>
              <li><a href="#">Mobile Apps</a></li>
              <li><a href="#">UI/UX Design</a></li>
              <li><a href="#">Cloud Architecture</a></li>
            </ul>
          </div>
          
          <div class="footer-links">
            <h4 class="col-title">Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Cookie Policy</a></li>
              <li><a href="#">Security</a></li>
            </ul>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; {{ currentYear }} Aura Design Inc. All rights reserved.</p>
          <p class="built-with">Built with Angular 17+</p>
        </div>
      </div>
      
      @if (showBackToTop()) {
        <button class="back-to-top" (click)="scrollToTop()" @fadeIn aria-label="Back to top">
          ↑
        </button>
      }
    </footer>
  `,
  animations: [fadeIn],
  styles: [`
    .footer {
      background: var(--dark);
      padding: 6rem 0 3rem;
      border-top: 2px solid var(--dark);
      position: relative;
      color: var(--white);
    }
    .footer-grid {
      display: grid; gap: 3rem;
      @media(min-width: 768px) { grid-template-columns: 2fr 1fr 1fr 1fr; }
      margin-bottom: 4rem;
    }
    
    .logo { color: var(--white); font-size: 2.5rem; cursor: pointer; font-family: var(--font-display); justify-content: flex-start; margin-bottom: 1.5rem; text-transform: uppercase; line-height: 1; text-decoration: none;}
    .dot { color: var(--green); }
    .brand-desc { color: rgba(255,255,255,0.7); font-size: 1rem; line-height: 1.6; margin-bottom: 2rem; max-width: 320px; font-weight: 500;}
    
    .social-links { display: flex; gap: 1rem; }
    .social-icon {
      width: 44px; height: 44px; border-radius: 50%;
      background: transparent; color: var(--white);
      display: flex; align-items: center; justify-content: center;
      transition: 0.2s; font-weight: 700; font-family: var(--font-mono); font-size: 1.25rem;
      border: 2px solid rgba(255,255,255,0.2);
      text-decoration: none;
    }
    .social-icon:hover { background: var(--green); border-color: var(--green); color: var(--dark); transform: translateY(-3px); }
    
    .col-title { font-size: 1.125rem; font-weight: 700; margin-bottom: 1.5rem; color: var(--white); font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.05em; }
    .footer-links ul { display: flex; flex-direction: column; gap: 1rem; padding: 0; list-style: none; margin: 0; }
    .footer-links a {
      color: rgba(255,255,255,0.6);
      cursor: pointer; transition: color 0.2s;
      font-size: 1rem; font-weight: 500; font-family: var(--font-body);
      text-decoration: none;
    }
    .footer-links a:hover { color: var(--green); }
    
    .footer-bottom {
      padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1);
      display: flex; flex-direction: column; gap: 1rem; align-items: center; justify-content: space-between;
      color: rgba(255,255,255,0.5); font-size: 0.875rem; font-family: var(--font-mono); text-transform: uppercase; font-weight: 600;
      @media(min-width: 768px) { flex-direction: row; }
    }
    .built-with { display: flex; align-items: center; gap: 0.5rem; }
    
    .back-to-top {
      position: fixed; bottom: 2rem; right: 2rem;
      width: 56px; height: 56px; border-radius: 50%;
      background: var(--green); color: var(--dark);
      border: 2px solid var(--dark); cursor: pointer; display: flex; align-items: center; justify-content: center;
      font-size: 1.75rem; box-shadow: 4px 4px 0 var(--dark); font-weight: 700;
      z-index: 100; transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
    }
    .back-to-top:hover { background: var(--white); transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--dark); }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {
  SOCIAL_LINKS = SOCIAL_LINKS;
  NAV_LINKS = NAV_LINKS;
  currentYear = new Date().getFullYear();
  showBackToTop = signal(false);

  private scrollService = inject(ScrollService);

  @HostListener('window:scroll', [])
  onScroll() {
    this.showBackToTop.set(window.scrollY > 300);
  }

  scrollTo(sectionId: string) {
    this.scrollService.scrollTo(sectionId);
  }

  scrollToTop() {
    this.scrollService.scrollToTop();
  }
}
