import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title';
import { FAQ_ITEMS } from '../../core/constants/content.constants';
import { expandCollapse } from '../../core/animations/animations';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [SectionTitleComponent],
  template: `
    <section class="section">
      <div class="container faq-container">
        <app-section-title 
          badge="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our services, pricing, and integrations."
        ></app-section-title>
        
        <div class="accordion">
          @for (item of faqItems(); track item.question; let i = $index) {
            <div class="accordion-item" [class.open]="openIndex() === i">
              <button class="accordion-header" (click)="toggle(i)" [attr.aria-expanded]="openIndex() === i">
                <h3>{{ item.question }}</h3>
                <span class="chevron">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              
              <div 
                class="accordion-body-wrapper"
                [@expandCollapse]="openIndex() === i ? 'expanded' : 'collapsed'"
              >
                <div class="accordion-body">
                  <p>{{ item.answer }}</p>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  animations: [expandCollapse],
  styles: [`
    .faq-container {
      max-width: 800px;
    }
    .accordion {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .accordion-item {
      background: var(--white);
      border: 2px solid var(--dark);
      border-radius: var(--radius-lg);
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .accordion-item:hover {
      box-shadow: 4px 4px 0 var(--dark);
      transform: translate(-2px, -2px);
    }
    .accordion-header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem 2rem;
      background: none;
      border: none;
      color: var(--dark);
      cursor: pointer;
      text-align: left;
    }
    h3 {
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0;
      font-family: var(--font-display);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .chevron {
      width: 28px; height: 28px;
      color: var(--blue);
      transition: transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1);
    }
    .chevron svg { width: 100%; height: 100%; }
    
    .open .chevron {
      transform: rotate(-180deg);
      color: var(--dark);
    }
    .open {
      background: var(--green);
      border-color: var(--dark);
    }
    
    .accordion-body-wrapper {
      /* Padding and hidden handled by Angular animations to avoid stutter */
    }
    .accordion-body p {
      margin: 0;
      color: var(--dark);
      font-family: var(--font-body);
      font-weight: 500;
      line-height: 1.6;
      font-size: 1.1rem;
      padding: 0 2rem 1.5rem;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FaqComponent {
  faqItems = signal(FAQ_ITEMS);
  openIndex = signal<number | null>(0); // First item open by default

  toggle(index: number) {
    this.openIndex.update(current => current === index ? null : index);
  }
}
