import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title';
import { ButtonComponent } from '../../shared/components/button/button';
import { SOCIAL_LINKS } from '../../core/constants/content.constants';
import { scaleIn } from '../../core/animations/animations';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SectionTitleComponent, ButtonComponent],
  template: `
    <section id="contact" class="section bg-secondary">
      <div class="container contact-grid">
        <div class="contact-info">
          <app-section-title 
            badge="Contact Us"
            title="Let's build something amazing together"
            align="left"
          ></app-section-title>
          
          <p class="subtitle">
            Whether you have a question about features, pricing, or anything else, our team is ready to answer all your questions.
          </p>
          
          <div class="info-items">
            <div class="info-item">
              <div class="icon-box">✉️</div>
              <div class="info-text">
                <span class="label">Email us at</span>
                <a href="mailto:hello@aura.design">hello&#64;aura.design</a>
              </div>
            </div>
            <div class="info-item">
              <div class="icon-box">📞</div>
              <div class="info-text">
                <span class="label">Call us at</span>
                <a href="tel:+15551234567">+1 (555) 123-4567</a>
              </div>
            </div>
            <div class="info-item">
              <div class="icon-box">📍</div>
              <div class="info-text">
                <span class="label">Visit us at</span>
                <span>100 Innovation Drive<br/>San Francisco, CA 94103</span>
              </div>
            </div>
          </div>
          
          <div class="social-links">
            @for (social of SOCIAL_LINKS; track social.label) {
              <a [href]="social.url" [attr.aria-label]="social.label" class="social-icon">
                {{ social.label[0] }} <!-- Using First Letter as icon placeholder -->
              </a>
            }
          </div>
        </div>
        
        <div class="contact-form-wrapper">
          @if (isSubmitted()) {
            <div class="success-message flex-center" @scaleIn>
              <div class="success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>We'll get back to you within 24 hours.</p>
              <app-button variant="secondary" (clicked)="resetForm()">Send Another</app-button>
            </div>
          } @else {
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="contact-form">
              <div class="form-group">
                <label for="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  formControlName="name" 
                  placeholder="John Doe"
                  [class.error]="isFieldInvalid('name')"
                >
                @if (isFieldInvalid('name')) {
                  <span class="error-text">Name must be at least 2 characters</span>
                }
              </div>
              
              <div class="form-group">
                <label for="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  formControlName="email" 
                  placeholder="john@example.com"
                  [class.error]="isFieldInvalid('email')"
                >
                @if (isFieldInvalid('email')) {
                  <span class="error-text">Please enter a valid email</span>
                }
              </div>
              
              <div class="form-group">
                <label for="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  formControlName="subject" 
                  placeholder="How can we help?"
                  [class.error]="isFieldInvalid('subject')"
                >
                @if (isFieldInvalid('subject')) {
                  <span class="error-text">Subject is required</span>
                }
              </div>
              
              <div class="form-group">
                <label for="message">Message</label>
                <textarea 
                  id="message" 
                  formControlName="message" 
                  rows="4" 
                  placeholder="Tell us about your project..."
                  [class.error]="isFieldInvalid('message')"
                ></textarea>
                @if (isFieldInvalid('message')) {
                  <span class="error-text">Message must be at least 10 characters</span>
                }
              </div>
              
              <app-button 
                variant="primary" 
                size="lg" 
                [loading]="isSubmitting()"
                (clicked)="onSubmit()"
              >
                Send Message
              </app-button>
            </form>
          }
        </div>
      </div>
    </section>
  `,
  animations: [scaleIn],
  styles: [`
    .bg-secondary { background-color: var(--blue); color: var(--white); }
    ::ng-deep .bg-secondary app-section-title .text-gradient { color: var(--white); background: none; -webkit-text-fill-color: var(--white); }
    ::ng-deep .bg-secondary app-section-title h2 { color: var(--white) !important; }
    .contact-grid {
      display: grid; gap: 4rem;
      @media(min-width: 992px) { grid-template-columns: 1fr 1fr; gap: 6rem; }
    }
    .subtitle { color: rgba(255,255,255,0.8); font-size: 1.125rem; margin-bottom: 3rem; }
    
    .info-items { display: flex; flex-direction: column; gap: 2rem; margin-bottom: 3rem; }
    .info-item { display: flex; align-items: flex-start; gap: 1rem; }
    .icon-box {
      width: 56px; height: 56px; border-radius: 16px;
      background: var(--green); color: var(--dark); border: 2px solid var(--dark);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.5rem; flex-shrink: 0;
      box-shadow: 4px 4px 0 rgba(0,0,0,0.2);
    }
    .info-text { display: flex; flex-direction: column; gap: 0.25rem; }
    .label { color: rgba(255,255,255,0.6); font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700; font-family: var(--font-mono); }
    .info-text a, .info-text span:not(.label) { color: var(--white); font-size: 1.5rem; font-weight: 700; font-family: var(--font-display); letter-spacing: 0.05em; transition: color 0.2s; line-height: 1.2; text-decoration: none;}
    .info-text a:hover { color: var(--green); }
    
    .social-links { display: flex; gap: 1rem; }
    .social-icon {
      width: 48px; height: 48px; border-radius: 50%;
      background: transparent; color: var(--white);
      display: flex; align-items: center; justify-content: center;
      transition: 0.2s; font-weight: 700; font-family: var(--font-mono); font-size: 1.25rem;
      border: 2px solid var(--white);
      text-decoration: none;
    }
    .social-icon:hover { background: var(--green); color: var(--dark); border-color: var(--green); transform: translateY(-3px); box-shadow: 4px 4px 0 rgba(0,0,0,0.2); }
    
    .contact-form-wrapper {
      background: var(--white);
      border: 2px solid var(--dark);
      border-radius: var(--radius-lg);
      padding: 2rem;
      box-shadow: 8px 8px 0 rgba(0,0,0,0.15);
      @media(min-width: 768px) { padding: 3rem; }
    }
    
    .form-group { margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem; }
    label { font-size: 0.875rem; font-weight: 700; font-family: var(--font-mono); color: var(--dark); text-transform: uppercase; letter-spacing: 0.05em; }
    input, textarea {
      width: 100%;
      background: var(--off-white);
      border: 2px solid var(--gray-light);
      border-radius: var(--radius-md);
      padding: 1rem;
      color: var(--dark);
      font-family: var(--font-body);
      font-weight: 500;
      font-size: 1rem;
      transition: 0.2s;
    }
    input:focus, textarea:focus {
      outline: none;
      border-color: var(--blue);
      box-shadow: 4px 4px 0 var(--blue);
      transform: translate(-2px, -2px);
    }
    input.error, textarea.error { border-color: #EF4444; }
    .error-text { color: #EF4444; font-size: 0.875rem; font-weight: 600; font-family: var(--font-mono); }
    
    .contact-form ::ng-deep .btn-primary { width: 100%; margin-top: 1rem; }
    
    .success-message {
      flex-direction: column; text-align: center; height: 100%;
      min-height: 400px; gap: 1rem; color: var(--dark);
    }
    .success-icon {
      width: 80px; height: 80px; border-radius: 50%;
      background: var(--green); color: var(--dark); border: 2px solid var(--dark); box-shadow: 4px 4px 0 var(--dark);
      display: flex; align-items: center; justify-content: center;
      font-size: 3rem; margin-bottom: 1.5rem;
    }
    .success-message h3 { font-size: 2.5rem; font-family: var(--font-display); margin: 0; text-transform: uppercase; }
    .success-message p { color: var(--gray-text); font-weight: 500; font-size: 1.125rem; margin-bottom: 2rem; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {
  SOCIAL_LINKS = SOCIAL_LINKS;

  private fb = inject(FormBuilder);

  contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  isSubmitting = signal(false);
  isSubmitted = signal(false);

  isFieldInvalid(field: string): boolean {
    const control = this.contactForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting.set(true);
      // Simulate API call
      setTimeout(() => {
        this.isSubmitting.set(false);
        this.isSubmitted.set(true);
      }, 1500);
    } else {
      this.contactForm.markAllAsTouched();
    }
  }

  resetForm() {
    this.contactForm.reset();
    this.isSubmitted.set(false);
  }
}
