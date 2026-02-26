import { Component, input, output, ChangeDetectionStrategy, computed } from '@angular/core';

@Component({
  selector: 'app-section-title',
  standalone: true,
  template: `
    <div [class]="'wrapper align-' + align()">
      @if (badge()) {
        <span class="badge-green">{{ badge() }}</span>
      }
      <h2 class="display" style="font-size: clamp(3rem, 6vw, 4.5rem); text-transform: uppercase;">{{ title() }}</h2>
      @if (subtitle()) {
        <p class="subtitle">{{ subtitle() }}</p>
      }
    </div>
  `,
  styles: [`
    .wrapper {
      margin-bottom: 4rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .align-left {
      align-items: flex-start;
      text-align: left;
    }
    .align-center {
      align-items: center;
      text-align: center;
    }
    h2.display {
      margin: 0;
      color: inherit;
      line-height: 0.9;
    }
    .subtitle {
      color: inherit;
      opacity: 0.7;
      font-size: 1.125rem;
      max-width: 600px;
      margin: 0;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SectionTitleComponent {
  badge = input<string>();
  title = input.required<string>();
  subtitle = input<string>();
  align = input<'left' | 'center'>('center');
}
