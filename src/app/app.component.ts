import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';

import { NavbarComponent } from './components/navbar/navbar';
import { HeroComponent } from './components/hero/hero';
import { FeaturesComponent } from './components/features/features';
import { AboutComponent } from './components/about/about';
import { PortfolioComponent } from './components/portfolio/portfolio';
import { TestimonialsComponent } from './components/testimonials/testimonials';
import { PricingComponent } from './components/pricing/pricing';
import { FaqComponent } from './components/faq/faq';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        CommonModule,
        NavbarComponent,
        HeroComponent,
        FeaturesComponent,
        AboutComponent,
        PortfolioComponent,
        TestimonialsComponent,
        PricingComponent,
        FaqComponent,
        ContactComponent,
        FooterComponent
    ],
    template: `
    <app-navbar></app-navbar>
    <main>
      <app-hero></app-hero>
      <app-features></app-features>
      <app-about></app-about>
      <app-portfolio></app-portfolio>
      <app-testimonials></app-testimonials>
      <app-pricing></app-pricing>
      <app-faq></app-faq>
      <app-contact></app-contact>
    </main>
    <app-footer></app-footer>
  `,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements OnInit {
    private meta = inject(Meta);
    private title = inject(Title);

    ngOnInit() {
        this.title.setTitle('Aura | Next-Gen Enterprise Software Framework');
        this.meta.addTags([
            { name: 'description', content: 'Build faster with Next-Gen Architecture. Experience blazing fast performance, enterprise security, and impeccable design.' },
            { name: 'keywords', content: 'Angular, Landing Page, SaaS, Enterprise, Software' },
            { name: 'author', content: 'Aura Design' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1' }
        ]);
    }
}
