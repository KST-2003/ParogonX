import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-notifications',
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
        <h1 class="text-white text-xl font-bold">{{ i18n.t('notifications') }}</h1>
      </div>

      <div class="px-4 pt-4 space-y-3 anim-fade">
        <div *ngFor="let item of notifs"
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
      </div>
    </div>
  `
})
export class NotificationsComponent {
  notifs = [
    { label:'New Releases',      desc:'Get notified when new content is published',  on:true  },
    { label:'Stories & Narratives', desc:'New stories from your favourite creators', on:true  },
    { label:'Promotions & Offers',  desc:'Sales, discounts, and special deals',      on:false },
    { label:'Likes & Comments',     desc:'When someone interacts with your activity', on:true  },
    { label:'Premium Expiry',       desc:'Reminders before your subscription ends',   on:true  },
    { label:'Live Streams',         desc:'When a creator you follow goes live',       on:true  },
    { label:'Email Digest',         desc:'Weekly highlights sent to your email',      on:false },
  ];

  constructor(public i18n: I18nService, public router: Router) {}
}