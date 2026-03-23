import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="fixed bottom-0 left-0 right-0 z-50"
         style="padding-bottom:env(safe-area-inset-bottom,0px);">
      <div class="flex items-center justify-around"
           style="height:64px;background:rgba(8,8,8,0.97);backdrop-filter:blur(24px);
                  -webkit-backdrop-filter:blur(24px);
                  border-top:1px solid rgba(255,255,255,0.06);">

        <a [routerLink]="'/home'" routerLinkActive="active"
           [routerLinkActiveOptions]="{exact:true}"
           class="nav-item flex flex-col items-center justify-center gap-0.5 flex-1 py-2">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <span class="nav-label">{{ i18n.t('home') }}</span>
        </a>

        <a [routerLink]="'/gallery'" routerLinkActive="active"
           class="nav-item flex flex-col items-center justify-center gap-0.5 flex-1 py-2">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1"/>
            <rect x="14" y="3" width="7" height="7" rx="1"/>
            <rect x="14" y="14" width="7" height="7" rx="1"/>
            <rect x="3" y="14" width="7" height="7" rx="1"/>
          </svg>
          <span class="nav-label">{{ i18n.t('gallery') }}</span>
        </a>

        <a [routerLink]="'/stories'" routerLinkActive="active"
           class="nav-item flex flex-col items-center justify-center gap-0.5 flex-1 py-2">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
          <span class="nav-label">{{ i18n.t('stories') }}</span>
        </a>

        <a [routerLink]="'/favorites'" routerLinkActive="active"
           class="nav-item flex flex-col items-center justify-center gap-0.5 flex-1 py-2">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <span class="nav-label">{{ i18n.t('saved') }}</span>
        </a>

        <a [routerLink]="'/profile'" routerLinkActive="active"
           class="nav-item flex flex-col items-center justify-center gap-0.5 flex-1 py-2">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <span class="nav-label">{{ i18n.t('profile') }}</span>
        </a>
      </div>
    </nav>
  `,
  styles: [`
    .nav-item { color:#3D3D3D; text-decoration:none; transition:color 0.2s ease; -webkit-tap-highlight-color:transparent; }
    .nav-item:active { transform:scale(0.88); }
    .nav-label { font-size:10px; font-weight:600; letter-spacing:0.02em; color:inherit; }
    .nav-item.active { color:#F5A623; }
    .nav-item.active svg { filter:drop-shadow(0 0 8px rgba(245,166,35,0.8)); }
  `]
})
export class BottomNavComponent {
  constructor(public i18n: I18nService) {}
}
