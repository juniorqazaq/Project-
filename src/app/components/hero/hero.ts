import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { SpinBadgeComponent } from '../../shared/components/spin-badge/spin-badge';
import { ScrollService } from '../../core/services/scroll';
import { fadeInUp, staggerChildren } from '../../core/animations/animations';
import { SVG_DECORATIONS } from '../../shared/svgs/decorations';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [SpinBadgeComponent],
  template: `
    <section id="home" class="hero-section">
      <div class="dot-grid-overlay dot-grid"></div>
      
      <div class="decor decor-squiggle" [innerHTML]="svgs.ARROW_SQUIGGLE"></div>

      <div class="container hero-content" @staggerChildren>
        <h1 class="display" @fadeInUp>
          <span class="hashtag">#</span> BUILD<br/>
          <span class="green-text">THE</span><br/>
          FUTURE
        </h1>

        <!-- Floating Card 1 -->
        <div class="glass-card profile-card card-1" @fadeInUp>
          <div class="card-arrow" [innerHTML]="svgs.ARROW_CURVED"></div>
          <div class="avatar"><img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=pearl" alt="Avatar"></div>
          <p class="username">pearl.eth</p>
          <p class="points">293 582 points</p>
        </div>

        <!-- Floating Card 2 -->
        <div class="glass-card profile-card card-2" @fadeInUp>
          <div class="card-arrow" [innerHTML]="svgs.ARROW_CURVED"></div>
          <div class="avatar"><img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=base" alt="Avatar"></div>
          <p class="username">baseclub.eth</p>
          <p class="points">23 422 points</p>
        </div>
      </div>
      
      <div class="spin-badge-wrapper" @fadeInUp>
        <app-spin-badge text="GET STARTED OF FREE" (click)="scrollTo('pricing')"></app-spin-badge>
      </div>
    </section>
  `,
  animations: [fadeInUp, staggerChildren],
  styles: [`
    .hero-section {
      min-height: 100svh;
      position: relative;
      overflow: hidden;
      padding-top: 8rem;
      background: var(--blue);
    }
    .dot-grid-overlay {
      position: absolute;
      inset: 0;
      z-index: 1;
      opacity: 0.8;
      pointer-events: none;
    }
    .hero-content {
      position: relative;
      z-index: 10;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding-top: 4rem;
      padding-bottom: 8rem;
    }
    h1.display {
      margin: 0;
      text-align: center;
      position: relative;
      z-index: 5;
    }
    .hashtag {
      color: var(--green);
      font-family: var(--font-mono);
      font-size: 0.6em;
      vertical-align: top;
      display: inline-block;
      transform: rotate(-10deg) translateY(-20px);
    }
    .green-text {
      color: var(--green);
    }
    
    .decor {
      position: absolute;
      color: var(--green);
      z-index: 2;
    }
    .decor-squiggle {
      top: 20%;
      left: 10%;
      width: 150px;
      height: 150px;
      transform: rotate(-20deg);
    }

    .profile-card {
      position: absolute;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 180px;
      padding: 1.5rem 1rem;
      gap: 0.5rem;
      z-index: 6;
      box-shadow: 0 20px 40px rgba(0,0,0,0.2);
      transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    .profile-card:hover {
      z-index: 10;
    }
    .card-1 {
      top: 15%;
      right: 15%;
      transform: rotate(5deg);
    }
    .card-1:hover { transform: rotate(0deg) scale(1.1); }
    
    .card-2 {
      bottom: 25%;
      left: 20%;
      transform: rotate(-8deg);
    }
    .card-2:hover { transform: rotate(0deg) scale(1.1); }
    
    .avatar {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: var(--dark);
      overflow: hidden;
      border: 3px solid rgba(255,255,255,0.2);
    }
    .avatar img {
      width: 100%; height: 100%; object-fit: cover;
    }
    .username {
      color: var(--white);
      font-weight: 700;
      font-family: var(--font-body);
      font-size: 1rem;
      margin: 0;
    }
    .points {
      color: rgba(255,255,255,0.7);
      font-size: 0.75rem;
      font-family: var(--font-mono);
      margin: 0;
    }
    
    .card-arrow {
      position: absolute;
      color: var(--green);
      width: 80px;
      height: 80px;
      pointer-events: none;
    }
    .card-1 .card-arrow {
      top: -60px;
      right: -50px;
      transform: scaleX(-1) rotate(40deg);
    }
    .card-2 .card-arrow {
      bottom: -40px;
      left: -60px;
      transform: rotate(-110deg);
    }

    .spin-badge-wrapper {
      position: absolute;
      bottom: 2rem;
      right: 2rem;
      z-index: 20;
    }
    
    @media (max-width: 768px) {
      .profile-card {
        position: relative;
        top: auto !important;
        right: auto !important;
        left: auto !important;
        bottom: auto !important;
        transform: none !important;
        margin: 2rem auto;
      }
      .card-arrow, .decor { display: none; }
      .spin-badge-wrapper {
        position: relative;
        bottom: auto; right: auto;
        display: flex; justify-content: center;
        margin-top: 3rem;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroComponent {
  private scrollService = inject(ScrollService);
  private sanitizer = inject(DomSanitizer);

  svgs = {
    ARROW_CURVED: this.sanitizer.bypassSecurityTrustHtml(SVG_DECORATIONS.ARROW_CURVED),
    ARROW_SQUIGGLE: this.sanitizer.bypassSecurityTrustHtml(SVG_DECORATIONS.ARROW_SQUIGGLE)
  };

  scrollTo(id: string) {
    this.scrollService.scrollTo(id);
  }
}
