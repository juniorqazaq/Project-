import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title';
import { ButtonComponent } from '../../shared/components/button/button';
import { PRICING_PLANS } from '../../core/constants/content.constants';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [SectionTitleComponent, ButtonComponent],
  template: `
    <section id="pricing" class="section pricing-section">
      <div class="container">
        <app-section-title 
          badge="Pricing"
          title="Simple, Transparent Pricing"
          subtitle="Choose the plan that fits your needs. Scale seamlessly as your business grows."
        ></app-section-title>
        
        <div class="billing-toggle flex-center">
          <span [class.active]="!isAnnual()">Monthly</span>
          <div class="toggle-switch" (click)="isAnnual.set(!isAnnual())" [class.on]="isAnnual()">
            <div class="knob"></div>
          </div>
          <span [class.active]="isAnnual()">Annually <span class="discount">-20%</span></span>
        </div>
        
        <div class="pricing-grid">
          @for (plan of PRICING_PLANS; track plan.name) {
            <div class="pricing-card-wrapper" [class.highlighted]="plan.highlighted">
              <div class="pricing-card">
                @if (plan.highlighted) {
                  <div class="popular-badge">Most Popular</div>
                }
                
                <h3 class="plan-name">{{ plan.name }}</h3>
                <div class="price-box">
                  <span class="currency">$</span>
                  <span class="price">{{ calculatePrice(plan.price) }}</span>
                  <span class="period">{{ plan.period }}</span>
                </div>
                
                <ul class="features-list">
                  @for (feature of plan.features; track feature) {
                    <li>
                      <svg class="check" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {{ feature }}
                    </li>
                  }
                </ul>
                
                <div class="cta-wrapper">
                  <app-button 
                    [variant]="plan.highlighted ? 'primary' : 'secondary'" 
                    size="lg"
                  >
                    {{ plan.cta }}
                  </app-button>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .pricing-section { background: var(--dark); color: var(--white); }
    .billing-toggle { gap: 1rem; margin-bottom: 4rem; font-weight: 700; font-family: var(--font-mono); text-transform: uppercase;}
    .billing-toggle span { transition: color 0.2s; color: rgba(255, 255, 255, 0.5); }
    .billing-toggle span.active { color: var(--white); }
    .discount { font-size: 0.75rem; color: var(--dark); background: var(--green); padding: 0.2rem 0.5rem; border-radius: var(--radius-pill); margin-left: 0.5rem; font-weight: 700; }
    
    .toggle-switch {
      width: 56px; height: 32px; background: rgba(255,255,255,0.15);
      border-radius: var(--radius-pill); position: relative; cursor: pointer;
      transition: background 0.2s;
      border: 2px solid rgba(255,255,255,0.4);
    }
    .toggle-switch.on { background: var(--green); border-color: var(--green); }
    .knob {
      width: 20px; height: 20px; background: var(--white); border-radius: 50%;
      position: absolute; top: 4px; left: 4px;
      transition: transform 0.2s;
    }
    .toggle-switch.on .knob { transform: translateX(24px); background: var(--dark); }
    
    .pricing-grid {
      display: grid; gap: 2rem;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      align-items: stretch;
    }
    .pricing-card-wrapper {
      transition: transform 0.2s;
    }
    .pricing-card-wrapper.highlighted {
      transform: scale(1.04); position: relative; z-index: 2;
    }
    @media(max-width: 991px) { .pricing-card-wrapper.highlighted { transform: scale(1); } }
    
    .pricing-card {
      background: var(--white);
      border: 2px solid var(--dark);
      border-radius: var(--radius-lg);
      padding: 2rem;
      display: flex; flex-direction: column;
      height: 100%; position: relative;
      color: var(--dark);
      overflow: hidden;
    }
    .highlighted .pricing-card {
      border: 3px solid var(--green);
      box-shadow: 6px 6px 0 var(--green);
    }
    
    .popular-badge {
      position: absolute; top: -1px; left: 50%; transform: translateX(-50%);
      background: var(--green);
      color: var(--dark); font-size: 0.75rem; font-weight: 700; text-transform: uppercase; font-family: var(--font-mono);
      padding: 0.35rem 1.25rem; border-radius: 0 0 var(--radius-pill) var(--radius-pill); letter-spacing: 0.05em; border: 2px solid var(--dark); border-top: none;
      white-space: nowrap;
    }
    
    .plan-name { font-size: 2rem; margin-bottom: 0.75rem; margin-top: 1.5rem; text-align: center; font-family: var(--font-display); text-transform: uppercase; line-height: 1; }
    .price-box { text-align: center; margin-bottom: 1.5rem; display: flex; align-items: baseline; justify-content: center; gap: 0.25rem; }
    .currency { font-size: 1.25rem; color: var(--gray-text); font-family: var(--font-mono); font-weight: 700; }
    .price { font-size: 3.5rem; font-weight: 800; font-family: var(--font-display); line-height: 1; color: var(--dark); }
    .period { color: var(--gray-text); font-family: var(--font-mono); font-size: 0.8rem; }
    
    .features-list { margin-bottom: 2rem; flex: 1; list-style: none; padding: 0; border-top: 1.5px solid rgba(0,0,0,0.08); padding-top: 1.5rem; }
    .features-list li { display: flex; align-items: flex-start; gap: 0.75rem; margin-bottom: 0.85rem; color: var(--gray-text); font-weight: 500; font-size: 0.95rem; line-height: 1.4; }
    .check { width: 20px; height: 20px; color: var(--green); flex-shrink: 0; margin-top: 2px; }
    
    .cta-wrapper { margin-top: auto; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PricingComponent {
  PRICING_PLANS = PRICING_PLANS;
  isAnnual = signal(false);

  calculatePrice(basePrice: number): number {
    return this.isAnnual() ? Math.floor(basePrice * 0.8) : basePrice;
  }
}
