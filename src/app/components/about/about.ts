import { Component, ElementRef, ViewChild, AfterViewInit, inject, ChangeDetectorRef, ChangeDetectionStrategy, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { STATS } from '../../core/constants/content.constants';
import { ScrollService } from '../../core/services/scroll';
import { slideInLeft, slideInRight, fadeIn } from '../../core/animations/animations';
import { Subject, takeUntil, interval, take } from 'rxjs';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="section">
      <div class="container about-grid" #sectionRef>
        @if (isVisible) {
          <div class="image-col" @slideInLeft>
            <div class="image-wrapper">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" alt="Team collaborating" loading="lazy" />
              <div class="overlay-grad"></div>
              <div class="floating-badge">
                <span class="fb-title">10+ Years</span>
                <span class="fb-sub">Of Excellence</span>
              </div>
            </div>
          </div>
          
          <div class="text-col" @slideInRight>
            <span class="badge-green" style="margin-bottom: 1rem">About Our Company</span>
            <h2 class="display" style="font-size: clamp(2.5rem, 5vw, 4rem); margin-bottom: 1.5rem; text-transform: uppercase;">
              We build digital products that <br/><span style="color: var(--blue)">drive growth</span>
            </h2>
            <p>
              Founded with a vision to streamline enterprise software, we bring together the brightest design and engineering minds. We don't just write code; we solve complex business problems.
            </p>
            <ul class="skills-list">
              <li><span class="dot"></span> Agile Development Methodologies</li>
              <li><span class="dot"></span> User-Centric UI/UX Design</li>
              <li><span class="dot"></span> Scalable Cloud Infrastructures</li>
              <li><span class="dot"></span> Data-Driven Decision Making</li>
            </ul>
            
            <div class="stats-row">
              @for (stat of stats; track stat.label; let i = $index) {
                <div class="stat-item" @fadeIn>
                  <div class="stat-value display" style="font-size: 3rem; color: var(--blue)">
                    {{ displayedStats()[i] }}{{ stat.suffix }}
                  </div>
                  <div class="stat-label">{{ stat.label }}</div>
                </div>
              }
            </div>
          </div>
        }
      </div>
    </section>
  `,
  animations: [slideInLeft, slideInRight, fadeIn],
  styles: [`
    .about-grid {
      display: grid;
      gap: 4rem;
      align-items: center;
      @media (min-width: 992px) { grid-template-columns: 1fr 1fr; }
    }
    .image-col { position: relative; }
    .image-wrapper {
      position: relative;
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
    }
    img {
      width: 100%; height: auto; display: block;
      transition: transform 0.5s ease;
    }
    .image-wrapper:hover img { transform: scale(1.05); }
    .overlay-grad {
      position: absolute; inset: 0;
      background: linear-gradient(0deg, var(--blue) 0%, transparent 50%);
    }
    .floating-badge {
      position: absolute; bottom: 2rem; left: 2rem;
      background: var(--white);
      padding: 1rem 1.5rem;
      border-radius: var(--radius-lg);
      border: 1.5px solid var(--dark);
      box-shadow: 4px 4px 0 var(--dark);
    }
    .fb-title { display: block; font-weight: 700; font-family: var(--font-display); font-size: 2rem; color: var(--dark); line-height: 1; margin-bottom: 0.25rem;}
    .fb-sub { font-size: 0.875rem; color: var(--gray-text); font-family: var(--font-mono); font-weight: 700; text-transform: uppercase}
    
    p { color: var(--gray-text); font-size: 1.125rem; margin-bottom: 2rem; }
    
    .skills-list { margin-bottom: 3rem; display: grid; gap: 1rem; @media(min-width: 500px){grid-template-columns: 1fr 1fr;} }
    .skills-list li { display: flex; align-items: center; gap: 0.75rem; font-weight: 600; font-family: var(--font-body); }
    .dot { width: 12px; height: 12px; background: var(--green); border-radius: 50%; border: 2px solid var(--dark); }
    
    .stats-row { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
    .stat-value { margin-bottom: 0px; }
    .stat-label { color: var(--gray-text); font-size: 0.875rem; font-weight: 700; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.05em; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent implements AfterViewInit, OnDestroy {
  stats = STATS;
  displayedStats = signal<number[]>(STATS.map(() => 0));
  isVisible = false;

  @ViewChild('sectionRef') sectionRef!: ElementRef;
  private scrollService = inject(ScrollService);
  private cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();

  ngAfterViewInit() {
    this.scrollService.isInViewport(this.sectionRef)
      .pipe(takeUntil(this.destroy$))
      .subscribe(visible => {
        if (visible && !this.isVisible) {
          this.isVisible = true;
          this.cdr.detectChanges();
          this.animateCounters();
        }
      });
  }

  animateCounters() {
    const steps = 40;
    const duration = 2000;
    const intervalTime = duration / steps;

    interval(intervalTime).pipe(
      take(steps + 1),
      takeUntil(this.destroy$)
    ).subscribe(step => {
      const progress = step / steps;
      const currentValues = this.stats.map(s => Math.floor(s.value * progress));
      this.displayedStats.set(currentValues);
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
