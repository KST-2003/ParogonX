import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">
      <div class="sticky top-0 z-40 flex items-center gap-3 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97); backdrop-filter:blur(20px);">
        <button (click)="router.navigate(['/profile'])" class="w-9 h-9 rounded-full flex items-center justify-center" style="background:var(--surface2);">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </button>
        <h1 class="text-white text-xl font-bold">{{ title }}</h1>
      </div>
      <div class="px-4 pt-4">
        <ng-content></ng-content>
      </div>
    </div>
  `
})
export class SettingsLayoutComponent {
  title = 'Settings';
  constructor(public router: Router) {}
}
