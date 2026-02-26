import { Component, input } from '@angular/core';

@Component({
    selector: 'app-spin-badge',
    standalone: true,
    template: `
    <div class="spin-badge" (click)="onClick()">
      <div class="spin-text">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path id="circlePath" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="none" />
          <text font-family="var(--font-mono)" font-weight="700" font-size="11" fill="currentColor" letter-spacing="2">
            <textPath href="#circlePath" startOffset="0%">
              {{ text() }} • {{ text() }} • 
            </textPath>
          </text>
        </svg>
      </div>
      <div class="spin-arrow">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M7 17l9.2-9.2M17 16.8V7H7.2"/>
        </svg>
      </div>
    </div>
  `,
    styles: [`
    .spin-badge {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: var(--green);
      color: var(--dark);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      cursor: pointer;
      transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    .spin-badge:hover {
      transform: scale(1.1);
    }
    .spin-text {
      position: absolute;
      width: 100%;
      height: 100%;
      animation: spin 8s linear infinite;
    }
    .spin-text svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .spin-arrow {
      font-size: 1.5rem;
      font-weight: 900;
      z-index: 2;
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
  `]
})
export class SpinBadgeComponent {
    text = input<string>('GET STARTED FREE');

    onClick() {
        // optional click handler
    }
}
