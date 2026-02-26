import { Injectable, ElementRef, inject, PLATFORM_ID, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable, Subject, fromEvent } from 'rxjs';
import { map, shareReplay, distinctUntilChanged } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  private platformId = inject(PLATFORM_ID);
  private zone = inject(NgZone);

  private scrollProgressSubject = new Subject<number>();

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.zone.runOutsideAngular(() => {
        window.addEventListener('scroll', () => {
          this.calculateProgress();
        }, { passive: true });
        this.calculateProgress();
      });
    }
  }

  private calculateProgress() {
    if (isPlatformBrowser(this.platformId)) {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      this.scrollProgressSubject.next(scrolled);
    }
  }

  onScrollProgress(): Observable<number> {
    return this.scrollProgressSubject.asObservable();
  }

  scrollTo(sectionId: string): void {
    if (isPlatformBrowser(this.platformId)) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  isInViewport(element: ElementRef): Observable<boolean> {
    return new Observable<boolean>(observer => {
      if (!isPlatformBrowser(this.platformId)) {
        observer.next(true);
        observer.complete();
        return;
      }

      const io = new IntersectionObserver(([entry]) => {
        this.zone.run(() => {
          observer.next(entry.isIntersecting);
        });
      }, { threshold: 0.1 });

      io.observe(element.nativeElement);

      return () => io.disconnect();
    }).pipe(
      distinctUntilChanged(),
      shareReplay(1)
    );
  }
}
