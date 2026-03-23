import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { I18nService, Lang } from '../../services/i18n.service';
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
                {{ getInitial(user.displayName) }}
              </div>
              <div *ngIf="user.isPremium" class="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center"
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
              <p class="font-bold text-xl" style="color:#9B4FD4;">{{ user.isPremium ? '∞' : (user.remainingWipes || 3) }}</p>
              <p class="text-xs mt-0.5" style="color:var(--text-muted);">{{ i18n.t('wipes') }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Rest of your template remains unchanged -->
      <div *ngIf="auth.currentUser()" class="px-4 space-y-2">
        <!-- ... your existing content ... -->
      </div>

      <div *ngIf="!auth.currentUser()" class="px-4 pt-20 text-center anim-fade">
        <!-- ... your existing content ... -->
      </div>

      <app-subscription-modal *ngIf="showSub()" (close)="showSub.set(false)" (subscribed)="showSub.set(false)" />
    </div>
  `
})
export class ProfileComponent {
  showSub = signal(false);

  accountMenu = [
    { icon:'⚙️', key:'accountSettings', route:'/settings/account', iconBg:'rgba(100,100,255,0.15)' },
    { icon:'🔔', key:'notifications', route:'/settings/notifications', iconBg:'rgba(255,150,50,0.15)' },
    { icon:'🔒', key:'privacy', route:'/settings/privacy', iconBg:'rgba(100,200,100,0.15)' },
    { icon:'👥', key:'models', route:'/models', iconBg:'rgba(200,100,200,0.15)' },
  ];

  legalMenu = [
    { icon:'🔞', key:'ageRestriction', route:'/settings/terms', iconBg:'rgba(255,50,50,0.15)' },
    { icon:'📄', key:'terms', route:'/settings/terms', iconBg:'rgba(150,150,150,0.15)' },
    { icon:'❓', key:'helpSupport', route:'/settings/terms', iconBg:'rgba(50,150,255,0.15)' },
  ];

  constructor(
    public auth: AuthService,
    public i18n: I18nService,
    private router: Router
  ) {}

  navigate(route: string) {
    this.router.navigate([route]);
  }

  /** Safely get the first letter as uppercase */
  getInitial(displayName?: string | null): string {
    if (!displayName || displayName.trim() === '') {
      return '?';
    }
    return displayName.trim().charAt(0).toUpperCase();
  }
}