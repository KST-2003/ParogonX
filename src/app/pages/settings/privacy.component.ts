import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">
      <div class="sticky top-0 z-40 flex items-center gap-3 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97);backdrop-filter:blur(20px);">
        <button (click)="router.navigate(['/profile'])"
                class="w-9 h-9 rounded-full flex items-center justify-center"
                style="background:var(--surface2);">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white"
               stroke-width="2.5" stroke-linecap="round">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
        </button>
        <h1 class="text-white text-xl font-bold">{{ i18n.t('privacy') }}</h1>
      </div>

      <div class="px-4 pt-4 space-y-3 anim-fade">

        <p class="text-xs uppercase tracking-widest font-bold mb-1 px-1"
           style="color:var(--text-muted);">Privacy</p>

        <div *ngFor="let item of privacyItems"
             class="flex items-center justify-between px-4 py-4 rounded-2xl"
             style="background:var(--surface2);">
          <div>
            <p class="text-white font-semibold text-sm">{{ item.label }}</p>
            <p class="text-xs mt-0.5" style="color:var(--text-muted);">{{ item.desc }}</p>
          </div>
          <div class="relative cursor-pointer flex-shrink-0" (click)="item.on=!item.on">
            <div class="w-12 h-6 rounded-full transition-all duration-200"
                 [style.background]="item.on ? '#9B4FD4' : '#2A2A2A'">
              <div class="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-200"
                   [style.left]="item.on ? '26px' : '2px'">
              </div>
            </div>
          </div>
        </div>

        <p class="text-xs uppercase tracking-widest font-bold mt-4 mb-1 px-1"
           style="color:var(--text-muted);">Data</p>

        <div *ngFor="let item of dataItems"
             class="flex items-center justify-between px-4 py-4 rounded-2xl cursor-pointer"
             style="background:var(--surface2);">
          <p class="text-white font-semibold text-sm">{{ item }}</p>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#555" stroke-width="2.5">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>
    </div>
  `
})
export class PrivacyComponent {
  privacyItems = [
    { label:'Private Profile',    desc:"Hide your activity from other users",       on:false },
    { label:'Hide Watch History', desc:"Don't save what you've viewed",             on:false },
    { label:'Two-Factor Auth',    desc:'Require code on new device login',          on:true  },
    { label:'Anonymous Analytics',desc:'Help improve the app anonymously',          on:true  },
  ];
  dataItems = ['Download My Data', 'Clear Watch History', 'Manage Data Preferences'];

  constructor(public i18n: I18nService, public router: Router) {}
}