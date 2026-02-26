import { Component, ElementRef, ViewChild, AfterViewInit, inject, ChangeDetectorRef, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollService } from '../../core/services/scroll';
import { staggerChildren, fadeInUp } from '../../core/animations/animations';
import { Subject, takeUntil } from 'rxjs';
import { SVG_DECORATIONS } from '../../shared/svgs/decorations';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="services" class="section">
      <div class="container" #sectionRef>
        
        @if (isVisible) {
          <div class="features-wrapper" @staggerChildren>
            <!-- Card 1 -->
            <div class="info-card" @fadeInUp>
              <h3 class="card-title">SUBSCRIBE<br>TO CREATORS</h3>
              <p class="card-subtitle">you will receive $CLUB every second</p>
              <div class="mock-widget subscribe-widget">
                <div class="blue-btn">
                  <div class="avatar"><img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=base" alt="Avatar"></div>
                  <div class="user-info">
                    <span class="uid">baseclub.eth</span>
                    <span class="pts">23 422 points</span>
                  </div>
                </div>
                <div class="green-pill">20.24 $CLUB</div>
              </div>
            </div>
            
            <div class="black-arrow arrow-1" @fadeInUp [innerHTML]="svgs.ARROW_CURVED"></div>

            <!-- Card 2 -->
            <div class="info-card" @fadeInUp>
              <h3 class="card-title">CHOOSE HIGHT<br>$CLUB REWARDS</h3>
              <p class="card-subtitle">each account has a different of $CLUB</p>
              <div class="mock-widget input-widget">
                <div class="blue-input">
                  <span class="val">20.4220</span>
                  <span class="currency">$CLUB</span>
                </div>
                <div class="green-circle-btn">→</div>
              </div>
            </div>
            
            <div class="black-arrow arrow-2" @fadeInUp [innerHTML]="svgs.ARROW_SQUIGGLE"></div>

            <!-- Card 3 -->
            <div class="info-card" @fadeInUp>
              <h3 class="card-title">STAKE $CLUB<br>FOR CREATORS</h3>
              <p class="card-subtitle">you will receive $CLUB every month</p>
              <div class="mock-widget earn-widget">
                <div class="green-bubble">
                  <span class="label">EST. Monthly $CLUB</span>
                  <span class="amount">188.34257</span>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    </section>
  `,
  animations: [staggerChildren, fadeInUp],
  styles: [`
    #services {
      background: var(--off-white);
      color: var(--dark);
    }
    .features-wrapper {
      display: flex;
      flex-direction: column;
      gap: 2rem;
      align-items: center;
      position: relative;
    }
    @media (min-width: 992px) {
      .features-wrapper {
        flex-direction: row;
        justify-content: space-between;
        align-items: stretch;
      }
    }
    .info-card {
      background: var(--white);
      border-radius: var(--radius-lg);
      padding: 3rem 2rem;
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      position: relative;
      z-index: 2;
      width: 100%;
      border: 1px solid rgba(0,0,0,0.05);
    }
    .card-title {
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
    }
    .card-subtitle {
      color: var(--gray-text);
      margin-bottom: 3rem;
      font-size: 0.95rem;
    }
    
    /* Mock Widgets */
    .mock-widget {
      margin-top: auto;
      width: 100%;
      display: flex;
      justify-content: center;
    }
    
    /* Widget 1 */
    .subscribe-widget { position: relative; }
    .blue-btn {
      background: var(--blue);
      color: var(--white);
      border-radius: var(--radius-lg);
      padding: 0.75rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding-right: 2.5rem; 
      transform: translateX(-1rem);
    }
    .blue-btn .avatar {
      width: 40px; height: 40px; border-radius: 50%; background: var(--dark);
    }
    .blue-btn .avatar img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; }
    .blue-btn .user-info { display: flex; flex-direction: column; align-items: flex-start; }
    .blue-btn .uid { font-weight: 700; font-size: 0.8rem; font-family: var(--font-body); }
    .blue-btn .pts { font-size: 0.65rem; opacity: 0.8; font-family: var(--font-mono); }
    .green-pill {
      background: var(--green);
      color: var(--dark);
      font-family: var(--font-mono);
      font-weight: 700;
      padding: 0.6rem 1rem;
      border-radius: var(--radius-pill);
      position: absolute;
      right: -1.5rem;
      top: 50%;
      transform: translateY(-50%);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      font-size: 0.85rem;
    }

    /* Widget 2 */
    .input-widget { position: relative; display: flex; align-items: center; gap: 0.5rem; justify-content: center; width: 100%;}
    .blue-input {
      background: var(--blue);
      color: var(--white);
      border-radius: var(--radius-pill);
      padding: 0.75rem 1.25rem;
      display: flex;
      gap: 1.5rem;
      align-items: center;
      font-family: var(--font-mono);
      font-weight: 700;
    }
    .green-circle-btn {
      background: var(--green);
      width: 50px; height: 50px;
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      color: var(--dark);
      transform: rotate(45deg); 
    }
    .green-circle-btn span { width: 30px; height: 30px; display: block; transform: scaleX(-1) rotate(-40deg); }
    
    /* Widget 3 */
    .earn-widget { display: flex; justify-content: center; }
    .green-bubble {
      background: var(--green);
      color: var(--dark);
      padding: 1.5rem 2rem;
      border-radius: var(--radius-lg);
      border-bottom-left-radius: 0; 
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
    }
    .green-bubble::after {
      content: '';
      position: absolute;
      bottom: -15px; left: 0;
      border-top: 15px solid var(--green);
      border-right: 15px solid transparent;
    }
    .green-bubble .label { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; margin-bottom: 0.25rem; font-family: var(--font-body); }
    .green-bubble .amount { font-family: var(--font-display); font-size: 2.5rem; line-height: 1; margin-top: 5px; }
    
    .black-arrow {
      color: var(--dark);
      width: 100px; height: 100px;
      position: absolute;
      z-index: 10;
      pointer-events: none;
    }
    
    @media (min-width: 992px) {
      .arrow-1 {
        left: 31%;
        top: 60%;
        transform: rotate(-120deg) scaleX(-1);
      }
      .arrow-2 {
        left: 64%;
        top: 55%;
        transform: rotate(70deg);
      }
    }
    @media (max-width: 991px) {
      .black-arrow { display: none; }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FeaturesComponent implements AfterViewInit, OnDestroy {
  isVisible = false;

  @ViewChild('sectionRef') sectionRef!: ElementRef;
  private scrollService = inject(ScrollService);
  private cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();
  private sanitizer = inject(DomSanitizer);

  svgs = {
    ARROW_CURVED: this.sanitizer.bypassSecurityTrustHtml(SVG_DECORATIONS.ARROW_CURVED),
    ARROW_SQUIGGLE: this.sanitizer.bypassSecurityTrustHtml(SVG_DECORATIONS.ARROW_SQUIGGLE)
  };

  ngAfterViewInit() {
    this.scrollService.isInViewport(this.sectionRef)
      .pipe(takeUntil(this.destroy$))
      .subscribe(visible => {
        if (visible && !this.isVisible) {
          this.isVisible = true;
          this.cdr.detectChanges();
        }
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
