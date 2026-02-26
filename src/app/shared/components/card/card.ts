import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
    <div 
      class="card" 
      [class.hoverable]="hoverable()"
      [class]="'pad-' + padding()"
    >
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .card {
      background: var(--white);
      border: 1px solid rgba(0,0,0,0.05);
      border-radius: var(--radius-lg);
      transition: transform 0.2s, box-shadow 0.2s;
      overflow: hidden;
      position: relative;
    }
    .pad-sm { padding: 1rem; }
    .pad-md { padding: 1.5rem; }
    .pad-lg { padding: 2rem; }
    
    .hoverable { cursor: pointer; }
    .hoverable:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CardComponent {
  hoverable = input<boolean>(false);
  padding = input<'sm' | 'md' | 'lg'>('md');
}
