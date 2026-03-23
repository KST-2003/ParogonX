import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { I18nService } from '../../services/i18n.service';
import { SubscriptionModalComponent } from '../../components/subscription-modal/subscription-modal.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, SubscriptionModalComponent],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">

      <!-- Top bar -->
      <div class="flex items-center justify-between px-4 pt-14 pb-4">
        <!-- ParagonX logo -->
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center"
               style="background:linear-gradient(135deg,#F562A8,#9B4FD4,#5B6CF5);">
            <span style="color:white;font-weight:900;font-size:13px;">PX</span>
          </div>
          <h1 style="font-size:20px;font-weight:900;letter-spacing:0.12em;
                     background:linear-gradient(135deg,#F562A8,#9B4FD4,#5B6CF5);
                     -webkit-background-clip:text;-webkit-text-fill-color:transparent;
                     background-clip:text;">
            PARAGON X
          </h1>
        </div>
        <button [routerLink]="['/profile']"
                class="w-10 h-10 rounded-full flex items-center justify-center"
                style="background:var(--surface2);border:1px solid var(--border);">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#888" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
        </button>
      </div>

      <!-- Banner -->
      <div class="mx-4 mb-5 rounded-2xl overflow-hidden cursor-pointer anim-up"
           style="background:linear-gradient(135deg,#5B2089,#A44BC9,#D588EC);min-height:90px;"
           (click)="showSub.set(true)">
        <div class="flex items-center justify-between px-5 py-4">
          <div>
            <p class="text-white/70 text-[10px] font-semibold uppercase tracking-[0.2em] mb-1">
              {{ i18n.t('limitedTime') }}
            </p>
            <h2 class="text-[#FFD040] text-2xl font-black tracking-wide display">
              {{ i18n.t('springSale') }}
            </h2>
            <p class="text-white text-sm font-semibold mt-0.5">{{ i18n.t('getOff') }}</p>
          </div>
          <div class="text-4xl anim-float">🌸</div>
        </div>
      </div>

      <!-- Popular section -->
      <section class="px-4 mb-6">
        <h2 class="text-white text-xl font-bold mb-3">{{ i18n.t('popular') }}</h2>
        <div class="grid grid-cols-2 gap-3">
          <div *ngFor="let item of popular; let i=index"
               [routerLink]="item.route"
               class="feature-tile relative rounded-2xl overflow-hidden cursor-pointer anim-up"
               style="aspect-ratio:3/2;"
               [style.animation-delay]="(i*0.05)+'s'">
            <img [src]="item.photo" class="absolute inset-0 w-full h-full object-cover object-top" loading="lazy" style="pointer-events:none;">
            <div class="absolute inset-0" style="background:linear-gradient(180deg,rgba(0,0,0,0.05) 0%,rgba(0,0,0,0.65) 100%);"></div>
            <div class="absolute inset-0 opacity-30" [style.background]="item.tint"></div>
            <div *ngIf="item.isNew" class="absolute top-2 left-2"><span class="badge-new">{{ i18n.t('newBadge') }}</span></div>
            <div *ngIf="item.label==='premium'" class="absolute inset-0 flex items-center justify-center">
              <span class="text-4xl anim-float" style="filter:drop-shadow(0 4px 8px rgba(0,0,0,0.5));">👑</span>
            </div>
            <div class="absolute bottom-3 left-3">
              <p class="text-white font-bold text-sm" style="text-shadow:0 1px 4px rgba(0,0,0,0.8);">
                {{ i18n.t(item.labelKey) }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Notification -->
      <div *ngIf="showNotif" class="mx-4 mb-5 rounded-2xl p-4 flex items-center gap-3 relative anim-up"
           style="background:var(--surface2);border:1px solid var(--border);">
        <div class="flex-1">
          <p class="text-white font-semibold text-sm">{{ i18n.t('turnOnNotif') }}</p>
          <p class="text-xs mt-0.5 leading-relaxed" style="color:var(--text-muted);">{{ i18n.t('notifDesc') }}</p>
        </div>
        <span class="text-2xl flex-shrink-0">🔔</span>
        <button class="absolute top-2.5 right-2.5 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                style="background:var(--surface3);color:var(--text-muted);" (click)="showNotif=false">✕</button>
      </div>

      <!-- Features section -->
      <section class="px-4 mb-6">
        <div class="grid grid-cols-2 gap-3">
          <div *ngFor="let item of features; let i=index"
               [routerLink]="item.route"
               class="feature-tile relative rounded-2xl overflow-hidden cursor-pointer anim-up"
               style="aspect-ratio:3/2;"
               [style.animation-delay]="(i*0.04)+'s'">
            <img [src]="item.photo" class="absolute inset-0 w-full h-full object-cover object-top" loading="lazy" style="pointer-events:none;">
            <div class="absolute inset-0" style="background:linear-gradient(180deg,rgba(0,0,0,0.05) 0%,rgba(0,0,0,0.7) 100%);"></div>
            <div class="absolute inset-0 opacity-25" [style.background]="item.tint"></div>
            <div *ngIf="item.isNew" class="absolute top-2 left-2"><span class="badge-new">{{ i18n.t('newBadge') }}</span></div>
            <div class="absolute bottom-3 left-3">
              <p class="text-white font-bold text-sm" style="text-shadow:0 1px 4px rgba(0,0,0,0.8);">{{ i18n.t(item.labelKey) }}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
    <app-subscription-modal *ngIf="showSub()" (close)="showSub.set(false)" (subscribed)="showSub.set(false)" />
  `,
  styles: [`.feature-tile{transition:transform .15s ease;} .feature-tile:active{transform:scale(0.96);}`]
})
export class HomeComponent {
  showSub   = signal(false);
  showNotif = true;

  popular = [
    { labelKey:'artGallery', route:'/gallery',  photo:'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80', tint:'linear-gradient(135deg,#8B4513,#D2691E)', isNew:true,  label:'artGallery' },
    { labelKey:'stories',    route:'/stories',  photo:'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=400&q=80', tint:'linear-gradient(135deg,#1A4A6B,#2A8FBF)', isNew:true,  label:'stories' },
    { labelKey:'inspiration',route:'/stories',  photo:'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&q=80', tint:'linear-gradient(135deg,#6B4A1A,#C4924A)', isNew:true,  label:'inspiration' },
    { labelKey:'premium',    route:'/premium',  photo:'https://images.unsplash.com/photo-1519456264917-42d0aa2e0625?w=400&q=80', tint:'linear-gradient(135deg,#6B4A00,#F5A623)', isNew:false, label:'premium' },
  ];

  features = [
    { labelKey:'topRated',    route:'/gallery',  photo:'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80', tint:'linear-gradient(135deg,#1A3A6B,#2A6BD4)', isNew:true  },
    { labelKey:'liveStreams', route:'/stories',  photo:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80', tint:'linear-gradient(135deg,#6B1A3A,#D44A7A)', isNew:true  },
    { labelKey:'narratives',  route:'/stories',  photo:'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80', tint:'linear-gradient(135deg,#4A1A1A,#C44A2A)', isNew:true  },
    { labelKey:'models',      route:'/models',   photo:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80', tint:'linear-gradient(135deg,#3A4A1A,#7AC44A)', isNew:false },
    { labelKey:'creators',    route:'/models',   photo:'https://images.unsplash.com/photo-1601412436009-d964bd02edbc?w=400&q=80', tint:'linear-gradient(135deg,#4A1A6B,#8A4AD4)', isNew:false },
    { labelKey:'categories',  route:'/categories',photo:'https://images.unsplash.com/photo-1596215143422-f4e22a3eecea?w=400&q=80',tint:'linear-gradient(135deg,#2A2A4A,#4A4A8A)', isNew:false },
    { labelKey:'series',      route:'/gallery',  photo:'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&q=80', tint:'linear-gradient(135deg,#6B5A1A,#D4B44A)', isNew:true  },
    { labelKey:'comics',      route:'/stories',  photo:'https://images.unsplash.com/photo-1592621385612-4d7129426394?w=400&q=80', tint:'linear-gradient(135deg,#1A6B4A,#2AD47A)', isNew:true  },
  ];

  constructor(public auth: AuthService, public i18n: I18nService) {}
}
