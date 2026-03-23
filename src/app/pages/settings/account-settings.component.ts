import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-account-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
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
        <h1 class="text-white text-xl font-bold">{{ i18n.t('accountSettings') }}</h1>
      </div>

      <div class="px-4 pt-4 space-y-4 anim-fade">

        <!-- Avatar -->
        <div class="flex flex-col items-center py-4">
          <div class="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold relative mb-3"
               style="background:linear-gradient(135deg,#F562A8,#9B4FD4);color:white;">
            {{ auth.currentUser()?.displayName?.charAt(0) || '?' }}
            <div class="absolute bottom-0 right-0 w-8 h-8 rounded-full flex items-center justify-center"
                 style="background:#9B4FD4;">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="white"
                   stroke-width="2.5" stroke-linecap="round">
                <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
            </div>
          </div>
          <p style="color:var(--text-muted);font-size:13px;">Tap to change photo</p>
        </div>

        <!-- Fields -->
        <div class="space-y-3">
          <div>
            <label class="text-xs uppercase tracking-widest font-bold block mb-2"
                   style="color:#666;">{{ i18n.t('displayName') }}</label>
            <input type="text" [(ngModel)]="displayName"
                   class="w-full px-4 py-3.5 rounded-2xl text-white text-sm"
                   style="background:var(--surface2);border:1.5px solid var(--border);outline:none;">
          </div>
          <div>
            <label class="text-xs uppercase tracking-widest font-bold block mb-2"
                   style="color:#666;">{{ i18n.t('email') }}</label>
            <input type="email" [(ngModel)]="email"
                   class="w-full px-4 py-3.5 rounded-2xl text-white text-sm"
                   style="background:var(--surface2);border:1.5px solid var(--border);outline:none;">
          </div>
          <div>
            <label class="text-xs uppercase tracking-widest font-bold block mb-2"
                   style="color:#666;">{{ i18n.t('bio') }}</label>
            <textarea rows="3" [(ngModel)]="bio"
                      class="w-full px-4 py-3.5 rounded-2xl text-white text-sm resize-none"
                      style="background:var(--surface2);border:1.5px solid var(--border);outline:none;"
                      placeholder="Tell us about yourself..."></textarea>
          </div>
        </div>

        <button (click)="save()"
                class="w-full py-4 rounded-2xl font-bold text-sm"
                style="background:linear-gradient(135deg,#9B4FD4,#F562A8);color:white;">
          {{ i18n.t('saveChanges') }}
        </button>

        <!-- Change password -->
        <div style="border-top:1px solid var(--border);padding-top:16px;margin-top:8px;">
          <p class="text-sm font-semibold text-white mb-3">{{ i18n.t('updatePassword') }}</p>
          <div class="space-y-2">
            <input type="password" [placeholder]="i18n.t('currentPassword')"
                   class="w-full px-4 py-3.5 rounded-2xl text-white text-sm"
                   style="background:var(--surface2);border:1.5px solid var(--border);outline:none;">
            <input type="password" [placeholder]="i18n.t('newPassword')"
                   class="w-full px-4 py-3.5 rounded-2xl text-white text-sm"
                   style="background:var(--surface2);border:1.5px solid var(--border);outline:none;">
          </div>
          <button class="w-full py-3.5 mt-3 rounded-2xl text-sm font-semibold"
                  style="background:var(--surface2);color:white;border:1px solid var(--border);">
            {{ i18n.t('updatePassword') }}
          </button>
        </div>

        <!-- Social links (for creators) -->
        <div *ngIf="auth.currentUser()?.role==='creator'"
             style="border-top:1px solid var(--border);padding-top:16px;">
          <p class="text-sm font-semibold text-white mb-3">{{ i18n.t('socialLinks') }}</p>
          <div class="space-y-2">
            <div *ngFor="let s of socials" class="flex items-center gap-2">
              <span class="text-xl flex-shrink-0">{{ s.icon }}</span>
              <input type="text" [(ngModel)]="s.handle" [placeholder]="s.placeholder"
                     class="flex-1 px-4 py-3 rounded-xl text-white text-sm"
                     style="background:var(--surface2);border:1.5px solid var(--border);outline:none;">
            </div>
          </div>
          <button class="w-full py-3.5 mt-3 rounded-2xl text-sm font-semibold"
                  style="background:var(--surface2);color:white;border:1px solid var(--border);"
                  (click)="saveSocials()">
            Save Social Links
          </button>
        </div>

        <!-- Delete account -->
        <button class="w-full py-3.5 rounded-2xl text-sm font-semibold mt-2"
                style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);color:#F87171;"
                (click)="deleteAccount()">
          {{ i18n.t('deleteAccount') }}
        </button>
      </div>
    </div>
  `
})
export class AccountSettingsComponent {
  displayName = this.auth.currentUser()?.displayName || '';
  email       = this.auth.currentUser()?.email || '';
  bio         = this.auth.currentUser()?.bio || '';

  socials = [
    { icon:'📸', platform:'Instagram', handle:'', placeholder:'@yourhandle' },
    { icon:'🔞', platform:'OnlyFans',  handle:'', placeholder:'username' },
    { icon:'🐦', platform:'Twitter',   handle:'', placeholder:'@yourhandle' },
    { icon:'✈️', platform:'Telegram',  handle:'', placeholder:'@yourhandle' },
    { icon:'🎨', platform:'Patreon',   handle:'', placeholder:'username' },
  ];

  constructor(public auth: AuthService, public i18n: I18nService, public router: Router) {}

  save()        { alert(this.i18n.t('saveChanges') + ' ✓'); }
  saveSocials() { alert('Social links saved!'); }
  deleteAccount() {
    if (confirm('Delete your account? This cannot be undone.')) {
      this.auth.logout();
    }
  }
}