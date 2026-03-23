import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-account-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">
      <div class="sticky top-0 z-40 flex items-center gap-3 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97); backdrop-filter:blur(20px);">
        <button (click)="router.navigate(['/profile'])" class="w-9 h-9 rounded-full flex items-center justify-center" style="background:var(--surface2);">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </button>
        <h1 class="text-white text-xl font-bold">Account Settings</h1>
      </div>

      <div class="px-4 pt-4 space-y-4 anim-fade">

        <!-- Avatar -->
        <div class="flex flex-col items-center py-4">
          <div class="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold mb-3 relative"
               style="background:linear-gradient(135deg,#F5A623,#C47800); color:#000;">
            {{ auth.currentUser()?.displayName?.charAt(0) || '?' }}
            <div class="absolute bottom-0 right-0 w-8 h-8 rounded-full flex items-center justify-center"
                 style="background:#F5A623;">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round">
                <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
            </div>
          </div>
          <p style="color:var(--text-muted); font-size:13px;">Tap to change photo</p>
        </div>

        <!-- Fields -->
        <div class="space-y-3">
          <div>
            <label class="text-xs uppercase tracking-widest font-semibold block mb-2" style="color:#666;">Display Name</label>
            <input type="text" [ngModel]="displayName" (ngModelChange)="displayName=$event"
                   class="w-full px-4 py-3.5 rounded-2xl text-white text-sm"
                   style="background:var(--surface2); border:1.5px solid var(--border); outline:none;">
          </div>
          <div>
            <label class="text-xs uppercase tracking-widest font-semibold block mb-2" style="color:#666;">Email</label>
            <input type="email" [ngModel]="email" (ngModelChange)="email=$event"
                   class="w-full px-4 py-3.5 rounded-2xl text-white text-sm"
                   style="background:var(--surface2); border:1.5px solid var(--border); outline:none;">
          </div>
          <div>
            <label class="text-xs uppercase tracking-widest font-semibold block mb-2" style="color:#666;">Bio</label>
            <textarea rows="3" [ngModel]="bio" (ngModelChange)="bio=$event"
                      class="w-full px-4 py-3.5 rounded-2xl text-white text-sm resize-none"
                      style="background:var(--surface2); border:1.5px solid var(--border); outline:none;"
                      placeholder="Tell us about yourself..."></textarea>
          </div>
        </div>

        <button class="btn-gold w-full py-4 text-sm font-bold rounded-2xl" (click)="save()">
          Save Changes
        </button>

        <div style="border-top:1px solid var(--border); padding-top:16px; margin-top:8px;">
          <p class="text-sm font-semibold text-white mb-3">Change Password</p>
          <div class="space-y-2">
            <input type="password" placeholder="Current password"
                   class="w-full px-4 py-3.5 rounded-2xl text-white text-sm"
                   style="background:var(--surface2); border:1.5px solid var(--border); outline:none;">
            <input type="password" placeholder="New password"
                   class="w-full px-4 py-3.5 rounded-2xl text-white text-sm"
                   style="background:var(--surface2); border:1.5px solid var(--border); outline:none;">
          </div>
          <button class="w-full py-3.5 mt-3 rounded-2xl text-sm font-semibold"
                  style="background:var(--surface2); color:white; border:1px solid var(--border);">
            Update Password
          </button>
        </div>

        <button class="w-full py-3.5 rounded-2xl text-sm font-semibold mt-2"
                style="background:rgba(239,68,68,0.08); border:1px solid rgba(239,68,68,0.2); color:#F87171;"
                (click)="deleteAccount()">
          Delete Account
        </button>
      </div>
    </div>
  `
})
export class AccountSettingsComponent {
  displayName = this.auth.currentUser()?.displayName || '';
  email = this.auth.currentUser()?.email || '';
  bio = this.auth.currentUser()?.bio || '';

  constructor(public auth: AuthService, public router: Router) {}

  save() { alert('Saved! (Connect to API to persist)'); }
  deleteAccount() { if (confirm('Delete account? This cannot be undone.')) this.auth.logout(); }
}
