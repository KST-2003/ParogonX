import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router, NavigationEnd, NavigationStart } from '@angular/router';
import { filter } from 'rxjs/operators';
import { LoadingScreenComponent } from './components/loading-screen/loading-screen.component';
import { BottomNavComponent } from './components/bottom-nav/bottom-nav.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, LoadingScreenComponent, BottomNavComponent],
  template: `
    <app-loading-screen *ngIf="showLoading()" (done)="onLoaded()" />

    <div *ngIf="!showLoading()"
         class="app-shell"
         [style.opacity]="transitioning() ? '0' : '1'"
         style="transition: opacity 0.2s ease; min-height:100vh; background:#0D0D0D;">
      <router-outlet />
      <app-bottom-nav *ngIf="showNav()" />
    </div>
  `
})
export class AppComponent implements OnInit {
  showLoading = signal(true);
  showNav = signal(true);
  transitioning = signal(false);

  private noNav = ['/login', '/register'];

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events.pipe(filter(e => e instanceof NavigationStart)).subscribe(() => {
      this.transitioning.set(true);
    });
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: any) => {
      this.showNav.set(!this.noNav.some(r => e.url.startsWith(r)));
      setTimeout(() => this.transitioning.set(false), 50);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    });
  }

  onLoaded() { this.showLoading.set(false); }
}
