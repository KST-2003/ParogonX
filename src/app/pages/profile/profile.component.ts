import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { I18nService } from '../../services/i18n.service';
import { SubscriptionModalComponent } from '../../components/subscription-modal/subscription-modal.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink, SubscriptionModalComponent],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);overflow-y:auto;">

      <!-- Header -->
      <div class="relative pt-14 pb-6 px-4 overflow-hidden"
           style="background:linear-gradient(180deg,rgba(155,79,212,0.08) 0%,transparent 100%);">
        <div class="absolute inset-0 pointer-events-none"
             style="background:radial-gradient(ellipse at 50% 0%,rgba(155,79,212,0.1) 0%,transparent 60%);"></div>

        <div *ngIf="auth.currentUser() as user">
          <div class="flex items-start gap-4">
            <div class="relative flex-shrink-0">
              <div class="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold"
                   style="background:linear-gradient(135deg,#F562A8,#9B4FD4);color:white;
                          box-shadow:0 0 0 3px rgba(155,79,212,0.3),0 0 0 6px rgba(155,79,212,0.1);">
                {{ user.displayName?.charAt(0)?.toUpperCase() || '?' }}
              </div>
              <div *ngIf="user.isPremium"
                   class="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center"
                   style="background:#9B4FD4;box-shadow:0 2px 8px rgba(155,79,212,0.5);">
                <span style="font-size:14px;">👑</span>
              </div>
            </div>

            <div class="flex-1 pt-1">
              <h2 class="text-white text-xl font-bold">{{ user.displayName || user.username }}</h2>
              <p class="text-sm mt-0.5" style="color:var(--text-muted);">{{ user.email }}</p>
              <div *ngIf="user.isPremium" class="flex items-center gap-1.5 mt-2">
                <div class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                     style="background:linear-gradient(135deg,#9B4FD4,#F562A8);color:white;">
                  {{ i18n.t('premiumMember') }}
                </div>
              </div>
              <div *ngIf="user.role==='creator'" class="flex items-center gap-1.5 mt-2">
                <div class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                     style="background:linear-gradient(135deg,#F562A8,#9B4FD4);color:white;">
                  ✦ CREATOR
                </div>
              </div>
              <div *ngIf="!user.isPremium && user.role!=='creator'" class="mt-2">
                <button class="px-3 py-1 rounded-full text-xs font-bold"
                        style="background:var(--surface3);color:#9B4FD4;border:1px solid rgba(155,79,212,0.3);"
                        (click)="showSub.set(true)">
                  {{ i18n.t('upgradePremium') }}
                </button>
              </div>
            </div>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-2.5 mt-5">
            <div class="rounded-2xl p-3 text-center" style="background:var(--surface2);border:1px solid var(--border);">
              <p class="text-white font-bold text-xl">{{ user.likedContent?.length || 0 }}</p>
              <p class="text-xs mt-0.5" style="color:var(--text-muted);">{{ i18n.t('liked') }}</p>
            </div>
            <div class="rounded-2xl p-3 text-center" style="background:var(--surface2);border:1px solid var(--border);">
              <p class="text-white font-bold text-xl">{{ user.savedContent?.length || 0 }}</p>
              <p class="text-xs mt-0.5" style="color:var(--text-muted);">{{ i18n.t('saved') }}</p>
            </div>
            <div class="rounded-2xl p-3 text-center" style="background:var(--surface2);border:1px solid var(--border);">
              <p class="font-bold text-xl" style="color:#9B4FD4;">
                {{ user.isPremium ? '∞' : (user.remainingWipes || 3) }}
              </p>
              <p class="text-xs mt-0.5" style="color:var(--text-muted);">{{ i18n.t('wipes') }}</p>
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="auth.currentUser()" class="px-4 space-y-2">

        <!-- Creator Dashboard -->
        <div *ngIf="auth.currentUser()?.role==='creator'"
             class="rounded-2xl p-4 cursor-pointer"
             style="background:linear-gradient(135deg,rgba(245,98,168,0.12),rgba(155,79,212,0.08));
                    border:1px solid rgba(155,79,212,0.3);"
             (click)="go('/creator')">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                 style="background:rgba(155,79,212,0.15);">📊</div>
            <div class="flex-1">
              <p class="text-white font-bold text-sm">{{ i18n.t('creatorDashboard') }}</p>
              <p class="text-xs mt-0.5" style="color:#9B4FD4;">Upload · Live · Statistics</p>
            </div>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#9B4FD4" stroke-width="2.5">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </div>
        </div>

        <!-- Premium CTA -->
        <div *ngIf="!auth.currentUser()?.isPremium"
             class="rounded-2xl p-4 cursor-pointer"
             style="background:rgba(155,79,212,0.08);border:1px solid rgba(155,79,212,0.3);"
             (click)="showSub.set(true)">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                 style="background:rgba(155,79,212,0.15);">👑</div>
            <div class="flex-1">
              <p class="text-white font-bold text-sm">{{ i18n.t('unlockPremium') }}</p>
              <p class="text-xs mt-0.5" style="color:#888;">{{ i18n.t('unlimitedWipes') }}</p>
            </div>
            <div class="px-3 py-1.5 rounded-full text-xs font-bold"
                 style="background:linear-gradient(135deg,#9B4FD4,#F562A8);color:white;">
              65% OFF
            </div>
          </div>
        </div>

        <!-- Premium Models Button -->
        <div class="rounded-2xl p-4 cursor-pointer"
             style="background:var(--surface2);border:1px solid var(--border);"
             (click)="go('/models')">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                 style="background:rgba(245,98,168,0.15);">💎</div>
            <div class="flex-1">
              <p class="text-white font-bold text-sm">Premium Models</p>
              <p class="text-xs mt-0.5" style="color:#888;">
                {{ auth.currentUser()?.isPremium ? 'View exclusive creators & their content' : 'Subscribe to unlock creator access' }}
              </p>
            </div>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#444" stroke-width="2.5">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </div>
        </div>

        <!-- ── LANGUAGE SWITCHER ── -->
        <div class="rounded-2xl overflow-hidden" style="background:var(--surface2);border:1px solid var(--border);">
          <div class="px-4 py-3 flex items-center gap-3 border-b" style="border-color:var(--border);">
            <div class="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                 style="background:rgba(50,150,255,0.12);">🌐</div>
            <span class="text-white font-semibold text-sm">{{ i18n.t('language') }}</span>
          </div>
          <div class="flex">
            <button *ngFor="let l of i18n.langs"
                    (click)="i18n.setLang(l.code)"
                    class="flex-1 flex flex-col items-center gap-1 py-3 transition-all"
                    [style.background]="i18n.lang()===l.code ? 'rgba(155,79,212,0.15)' : 'transparent'"
                    [style.border-bottom]="i18n.lang()===l.code ? '2px solid #9B4FD4' : '2px solid transparent'">
              <span style="font-size:20px;">{{ l.flag }}</span>
              <span class="text-xs font-semibold"
                    [style.color]="i18n.lang()===l.code ? '#9B4FD4' : '#555'">
                {{ l.label }}
              </span>
            </button>
          </div>
        </div>

        <!-- ── ACCOUNT SETTINGS ── -->
        <p class="text-xs uppercase tracking-widest font-bold pt-2 pb-1 px-1"
           style="color:var(--text-subtle);">Account</p>

        <div *ngFor="let item of accountMenu"
             class="flex items-center justify-between px-4 py-4 rounded-2xl cursor-pointer"
             style="background:var(--surface2);border:1px solid var(--border);"
             (click)="go(item.route)">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                 [style.background]="item.iconBg">{{ item.icon }}</div>
            <span class="text-white text-sm font-medium">{{ i18n.t(item.key) }}</span>
          </div>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#444" stroke-width="2.5">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>

        <!-- ── LEGAL ── -->
        <p class="text-xs uppercase tracking-widest font-bold pt-3 pb-1 px-1"
           style="color:var(--text-subtle);">Legal</p>

        <div *ngFor="let item of legalMenu"
             class="flex items-center justify-between px-4 py-4 rounded-2xl cursor-pointer"
             style="background:var(--surface2);border:1px solid var(--border);"
             (click)="go(item.route)">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                 [style.background]="item.iconBg">{{ item.icon }}</div>
            <span class="text-white text-sm font-medium">{{ i18n.t(item.key) }}</span>
          </div>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#444" stroke-width="2.5">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>

        <!-- Sign out -->
        <div class="pt-3">
          <button class="w-full py-4 rounded-2xl text-sm font-semibold"
                  style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);color:#F87171;"
                  (click)="auth.logout()">
            {{ i18n.t('logout') }}
          </button>
        </div>
        <p class="text-center text-xs pb-6 pt-2" style="color:var(--text-subtle);">ParagonX v1.0.0</p>
      </div>

      <!-- Not logged in -->
      <div *ngIf="!auth.currentUser()" class="px-4 pt-20 text-center anim-fade">
        <div style="font-size:64px;margin-bottom:16px;" class="anim-float">🔒</div>
        <p class="text-white font-bold text-lg mb-2">{{ i18n.t('signIn') }}</p>
        <p class="text-sm mb-8" style="color:var(--text-muted);">
          Access your profile, saved content, and settings
        </p>
        <a [routerLink]="['/login']"
           class="inline-block px-10 py-4 rounded-2xl text-sm font-bold"
           style="background:linear-gradient(135deg,#9B4FD4,#F562A8);color:white;">
          {{ i18n.t('signIn') }}
        </a>
        <p class="mt-4 text-sm" style="color:#555;">
          {{ i18n.t('noAccount') }}
          <a [routerLink]="['/register']" style="color:#9B4FD4;font-weight:700;">
            {{ i18n.t('createAccount') }}
          </a>
        </p>
      </div>
    </div>

    <app-subscription-modal *ngIf="showSub()"
                            (close)="showSub.set(false)"
                            (subscribed)="showSub.set(false)" />
  `
})
export class ProfileComponent {
  showSub = signal(false);

  accountMenu = [
    { icon:'⚙️', key:'accountSettings',  route:'/settings/account',      iconBg:'rgba(100,100,255,0.12)' },
    { icon:'🔔', key:'notifications',     route:'/settings/notifications', iconBg:'rgba(255,150,50,0.12)'  },
    { icon:'🔒', key:'privacy',           route:'/settings/privacy',       iconBg:'rgba(100,200,100,0.12)' },
    { icon:'👥', key:'models',            route:'/models',                 iconBg:'rgba(200,100,200,0.12)' },
  ];

  legalMenu = [
    { icon:'🔞', key:'ageRestriction',  route:'/settings/terms', iconBg:'rgba(255,50,50,0.12)'  },
    { icon:'📄', key:'terms',           route:'/settings/terms', iconBg:'rgba(150,150,150,0.12)' },
    { icon:'❓', key:'helpSupport',     route:'/settings/terms', iconBg:'rgba(50,150,255,0.12)'  },
  ];

  constructor(
    public auth: AuthService,
    public i18n: I18nService,
    private router: Router
  ) {}

  go(route: string) { this.router.navigate([route]); }
}