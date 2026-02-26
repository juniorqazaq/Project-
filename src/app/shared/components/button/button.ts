import { Component, input, output, ChangeDetectionStrategy, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [class]="buttonClasses()"
      [disabled]="loading()"
      (click)="onClick()"
    >
      @if (loading()) {
        <span class="spinner"></span>
      } @else {
        <ng-content></ng-content>
        @if (icon()) {
          <span class="icon" [innerHTML]="icon()"></span>
        }
      }
    </button>
  `,
  styles: [`
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      border-radius: var(--radius-pill);
      font-weight: 700;
      font-family: var(--font-mono);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }
    button:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }
    .variant-primary {
      background-color: var(--green);
      color: var(--dark);
      border: none;
    }
    .variant-primary:hover:not(:disabled) {
      transform: scale(1.04);
      box-shadow: 0 0 20px rgba(170, 255, 0, 0.5);
    }
    .variant-secondary {
      background-color: transparent;
      color: currentColor;
      border: 1.5px solid currentColor;
    }
    .variant-secondary:hover:not(:disabled) {
      background-color: rgba(128, 128, 128, 0.15);
      transform: translateY(-2px);
    }
    .variant-ghost {
      background-color: transparent;
      color: currentColor;
      border: none;
    }
    .variant-ghost:hover:not(:disabled) {
      background-color: rgba(128, 128, 128, 0.15);
    }
    .size-sm { padding: 0.6rem 1.25rem; font-size: 0.75rem; }
    .size-md { padding: 0.85rem 2rem; font-size: 0.85rem; }
    .size-lg { padding: 1.25rem 2.5rem; font-size: 1rem; }
    
    .spinner {
      width: 1.2em;
      height: 1.2em;
      border: 2px solid currentColor;
      border-bottom-color: transparent;
      border-radius: 50%;
      display: inline-block;
      box-sizing: border-box;
      animation: rotation 1s linear infinite;
    }
    @keyframes rotation {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ButtonComponent {
  variant = input<'primary' | 'secondary' | 'ghost'>('primary');
  size = input<'sm' | 'md' | 'lg'>('md');
  loading = input<boolean>(false);
  icon = input<string>();

  clicked = output<void>();

  buttonClasses = computed(() => {
    return 'variant-' + this.variant() + ' size-' + this.size();
  });

  onClick() {
    if (!this.loading()) {
      this.clicked.emit();
    }
  }
}
