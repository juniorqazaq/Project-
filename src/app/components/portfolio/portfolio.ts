import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title';
import { CardComponent } from '../../shared/components/card/card';
import { ButtonComponent } from '../../shared/components/button/button';
import { PROJECTS } from '../../core/constants/content.constants';
import { scaleIn } from '../../core/animations/animations';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [SectionTitleComponent, CardComponent, ButtonComponent],
  template: `
    <section id="portfolio" class="section bg-secondary">
      <div class="container">
        <app-section-title 
          badge="Our Work"
          title="Recent Projects"
          subtitle="Explore some of our latest case studies and success stories."
        ></app-section-title>
        
        <div class="filter-group">
          @for (filter of filters; track filter) {
            <button 
              class="filter-btn" 
              [class.active]="activeFilter() === filter"
              (click)="activeFilter.set(filter)"
            >
              {{ filter }}
            </button>
          }
        </div>
        
        <div class="portfolio-grid">
          @for (project of filteredProjects(); track project.id) {
            <div class="portfolio-item" @scaleIn>
              <app-card [hoverable]="true" padding="sm" class="full-height">
                <div class="image-wrapper">
                  <img [src]="project.image" [alt]="project.title" loading="lazy">
                  <div class="overlay flex-center">
                    <div class="overlay-content">
                      <h4>{{ project.title }}</h4>
                      <app-button variant="primary" size="sm">View Project</app-button>
                    </div>
                  </div>
                </div>
                <div class="content">
                  <span class="category">{{ project.category }}</span>
                  <h3 class="title">{{ project.title }}</h3>
                  <p class="desc">{{ project.description }}</p>
                </div>
              </app-card>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  animations: [scaleIn],
  styles: [`
    .bg-secondary {
      background-color: var(--off-white);
    }
    .filter-group {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 3rem;
    }
    .filter-btn {
      background: transparent;
      color: var(--dark);
      border: 1.5px solid rgba(0,0,0,0.2);
      padding: 0.5rem 1.5rem;
      border-radius: var(--radius-pill);
      font-weight: 700;
      font-family: var(--font-mono);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      cursor: pointer;
      transition: transform 0.2s, background 0.2s;
    }
    .filter-btn.active, .filter-btn:hover {
      background: var(--green);
      color: var(--dark);
      border-color: var(--green);
      transform: translateY(-2px);
      box-shadow: 4px 4px 0 var(--dark);
    }
    .portfolio-grid {
      display: grid;
      gap: 2rem;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    }
    .portfolio-item, .full-height {
      display: flex; height: 100%; width: 100%;
    }
    .image-wrapper {
      position: relative;
      border-radius: 8px;
      overflow: hidden;
      aspect-ratio: 16/10;
      margin-bottom: 1rem;
      border: 2px solid var(--dark);
    }
    img {
      width: 100%; height: 100%; object-fit: cover;
      transition: transform 0.5s ease;
    }
    .overlay {
      position: absolute; inset: 0;
      background: rgba(26, 53, 232, 0.85); /* var(--blue) with opacity */
      opacity: 0;
      transition: all 0.4s ease;
      backdrop-filter: blur(4px);
    }
    .overlay-content {
      text-align: center;
      transform: translateY(20px);
      transition: transform 0.4s ease;
      opacity: 0;
    }
    .overlay-content h4 { margin-bottom: 1rem; font-size: 1.5rem; font-family: var(--font-display); color: var(--white); text-transform: uppercase; }
    
    app-card:hover img { transform: scale(1.05); }
    app-card:hover .overlay { opacity: 1; }
    app-card:hover .overlay-content { transform: translateY(0); opacity: 1; }
    
    .content { padding-bottom: 0.5rem; flex: 1; text-align: left;}
    .category {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--blue);
      text-transform: uppercase;
      font-weight: 700;
      letter-spacing: 0.05em;
      border: 1.5px solid var(--blue);
      padding: 0.2rem 0.6rem;
      border-radius: var(--radius-pill);
      display: inline-block;
      margin-bottom: 1rem;
    }
    .title { font-family: var(--font-display); font-size: 2rem; margin: 0.5rem 0; color: var(--dark); line-height: 1; text-transform: uppercase}
    .desc { color: var(--gray-text); font-size: 0.95rem; line-height: 1.5; margin: 0; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PortfolioComponent {
  projects = PROJECTS;
  filters = ['All', 'Web', 'Mobile', 'Design'];
  activeFilter = signal('All');

  filteredProjects = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'All') return this.projects;
    return this.projects.filter(p => p.category === filter);
  });
}
