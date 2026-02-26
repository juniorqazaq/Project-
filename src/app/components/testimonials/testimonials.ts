import { Component, ChangeDetectionStrategy, signal, computed, effect, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title';
import { CardComponent } from '../../shared/components/card/card';
import { TESTIMONIALS } from '../../core/constants/content.constants';
import { fadeIn } from '../../core/animations/animations';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [SectionTitleComponent, CardComponent],
  template: `
    <section class="section testimonials-section">
      <div class="mesh-bg"></div>
      <div class="container">
        <app-section-title 
          badge="Testimonials"
          title="What Our Clients Say"
          subtitle="Don't just take our word for it. Here's what industry leaders think about our work."
        ></app-section-title>
        
        <div 
          class="carousel-container" 
          (mouseenter)="pauseAutoPlay()" 
          (mouseleave)="startAutoPlay()"
        >
          <div class="carousel-track" [style.transform]="'translateX(' + (-currentIndex() * 100) + '%)'">
            @for (item of testimonials; track item.name) {
              <div class="carousel-slide">
                <app-card padding="lg" class="slide-card">
                  <div class="stars">
                    @for (star of [1,2,3,4,5]; track star) {
                      <span class="star" [class.filled]="star <= item.rating">★</span>
                    }
                  </div>
                  <p class="review">"{{ item.review }}"</p>
                  <div class="author-info">
                    <img [src]="item.avatar" [alt]="item.name" class="avatar" loading="lazy">
                    <div>
                      <h4 class="name">{{ item.name }}</h4>
                      <div class="role">{{ item.role }}, {{ item.company }}</div>
                    </div>
                  </div>
                </app-card>
              </div>
            }
          </div>
          
          <button class="nav-btn prev" (click)="prev()" aria-label="Previous">❮</button>
          <button class="nav-btn next" (click)="next()" aria-label="Next">❯</button>
          
          <div class="dots">
            @for (item of testimonials; track item.name; let i = $index) {
              <button 
                class="dot" 
                [class.active]="i === currentIndex()"
                (click)="goTo(i)"
                [attr.aria-label]="'Go to slide ' + (i + 1)"
              ></button>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  animations: [fadeIn],
  styles: [`
    .testimonials-section {
      position: relative; overflow: hidden;
      background: var(--off-white);
      color: var(--dark);
    }
    .mesh-bg {
      position: absolute; inset: 0; z-index: 1;
      background: radial-gradient(circle at 0% 100%, rgba(26,53,232,0.1), transparent 40%);
      pointer-events: none;
    }
    .container { position: relative; z-index: 2; }
    .carousel-container {
      position: relative;
      max-width: 800px;
      margin: 0 auto;
      overflow: hidden;
      padding: 1rem 0 3rem;
    }
    .carousel-track {
      display: flex;
      transition: transform 0.5s cubic-bezier(0.25, 1, 0.5, 1);
    }
    .carousel-slide {
      min-width: 100%;
      padding: 0 1rem;
      box-sizing: border-box;
    }
    .slide-card { display: flex; flex-direction: column; height: 100%; text-align: left;}
    .stars { margin-bottom: 1.5rem; color: var(--gray-light); font-size: 1.5rem; letter-spacing: 0.1em;}
    .star.filled { color: var(--green-dark); }
    .review {
      font-size: clamp(1.25rem, 3vw, 1.75rem);
      line-height: 1.4;
      font-weight: 500;
      margin-bottom: 2rem;
      color: var(--dark);
    }
    .author-info { display: flex; align-items: center; gap: 1rem; margin-top: auto;}
    .avatar { width: 60px; height: 60px; border-radius: 50%; object-fit: cover; border: 2px solid var(--dark); }
    .name { font-size: 1.25rem; margin: 0 0 0.25rem 0; font-family: var(--font-display); letter-spacing: 0.05em; text-transform: uppercase}
    .role { font-size: 0.85rem; color: var(--gray-text); font-family: var(--font-mono); font-weight: 700; text-transform: uppercase; }
    
    .nav-btn {
      position: absolute; top: 40%; transform: translateY(-50%);
      width: 45px; height: 45px; border-radius: 50%;
      background: var(--dark); color: var(--white);
      border: 2px solid var(--dark);
      cursor: pointer; transition: 0.2s ease;
      z-index: 10; display: flex; align-items: center; justify-content: center;
      font-size: 1.2rem;
    }
    .nav-btn:hover { background: var(--green); color: var(--dark); }
    .prev { left: 0; }
    .next { right: 0; }
    
    .dots { display: flex; justify-content: center; gap: 0.5rem; margin-top: 2rem; }
    .dot {
      width: 12px; height: 12px; border-radius: 50%; background: var(--gray-light);
      border: 1px solid var(--gray-text); cursor: pointer; transition: 0.2s ease;
    }
    .dot.active { background: var(--green); border-color: var(--dark); transform: scale(1.2); }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TestimonialsComponent implements OnDestroy {
  testimonials = TESTIMONIALS;
  currentIndex = signal(0);
  private timer: any;
  private platformId = inject(PLATFORM_ID);

  constructor() {
    this.startAutoPlay();
  }

  next() {
    this.currentIndex.update(i => (i + 1) % this.testimonials.length);
  }

  prev() {
    this.currentIndex.update(i => (i === 0 ? this.testimonials.length - 1 : i - 1));
  }

  goTo(index: number) {
    this.currentIndex.set(index);
  }

  startAutoPlay() {
    if (isPlatformBrowser(this.platformId)) {
      this.timer = setInterval(() => {
        this.next();
      }, 5000);
    }
  }

  pauseAutoPlay() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  ngOnDestroy() {
    this.pauseAutoPlay();
  }
}
