import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex flex-col" style="background:var(--bg);">
      <div class="flex-1 flex flex-col justify-center px-6 py-12">

        <!-- Logo -->
        <div class="text-center mb-10">
          <div class="inline-flex items-center gap-2 mb-3">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                 style="background:linear-gradient(135deg,#F562A8,#9B4FD4,#5B6CF5);">
              <span style="color:white;font-weight:900;font-size:16px;">PX</span>
            </div>
          </div>
          <h1 class="text-3xl font-black tracking-[0.15em]"
              style="background:linear-gradient(135deg,#F562A8,#9B4FD4,#5B6CF5);
                     -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
            PARAGON X
          </h1>
          <p class="mt-2 text-sm" style="color:var(--text-muted);">{{ i18n.t('welcomeBack') }}</p>
        </div>

        <!-- Language switcher -->
        <div class="flex justify-center gap-2 mb-8">
          <button *ngFor="let l of i18n.langs" (click)="i18n.setLang(l.code)"
                  class="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                  [style.background]="i18n.lang()===l.code ? 'rgba(155,79,212,0.2)' : 'var(--surface2)'"
                  [style.color]="i18n.lang()===l.code ? '#9B4FD4' : '#666'"
                  [style.border]="i18n.lang()===l.code ? '1px solid rgba(155,79,212,0.5)' : '1px solid transparent'">
            {{ l.flag }} {{ l.label }}
          </button>
        </div>

        <!-- Error -->
        <div *ngIf="error()" class="mb-4 px-4 py-3 rounded-xl text-sm text-center"
             style="background:rgba(239,68,68,0.1);color:#F87171;border:1px solid rgba(239,68,68,0.2);">
          {{ i18n.t('loginFail') }}
        </div>

        <!-- Form -->
        <div class="space-y-3">
          <div>
            <label class="text-xs uppercase tracking-widest font-bold block mb-2" style="color:#666;">{{ i18n.t('email') }}</label>
            <input type="email" [(ngModel)]="email" [placeholder]="i18n.t('email')"
                   class="w-full px-4 py-4 rounded-2xl text-white text-sm"
                   style="background:var(--surface2);border:1.5px solid var(--border);outline:none;">
          </div>
          <div>
            <label class="text-xs uppercase tracking-widest font-bold block mb-2" style="color:#666;">{{ i18n.t('password') }}</label>
            <input type="password" [(ngModel)]="password" [placeholder]="i18n.t('password')"
                   class="w-full px-4 py-4 rounded-2xl text-white text-sm"
                   style="background:var(--surface2);border:1.5px solid var(--border);outline:none;"
                   (keydown.enter)="login()">
          </div>
          <div class="text-right">
            <a href="#" class="text-xs font-semibold" style="color:#9B4FD4;">{{ i18n.t('forgotPassword') }}</a>
          </div>
        </div>

        <button (click)="login()" [disabled]="loading()"
                class="w-full py-4 rounded-2xl font-bold text-sm mt-6 flex items-center justify-center gap-2"
                style="background:linear-gradient(135deg,#F562A8,#9B4FD4);color:white;">
          <span *ngIf="loading()" class="animate-spin">⟳</span>
          {{ loading() ? i18n.t('loading') : i18n.t('signIn') }}
        </button>

        <p class="text-center text-sm mt-6" style="color:#555;">
          {{ i18n.t('noAccount') }}
          <a [routerLink]="['/register']" class="font-bold" style="color:#9B4FD4;">{{ i18n.t('createAccount') }}</a>
        </p>

        <!-- Demo accounts -->
        <div class="mt-8 p-4 rounded-2xl" style="background:var(--surface2);border:1px solid var(--border);">
          <p class="text-xs font-bold uppercase tracking-widest mb-3 text-center" style="color:var(--text-muted);">Demo Accounts</p>
          <div class="space-y-2">
            <button *ngFor="let d of demos" (click)="fillDemo(d)"
                    class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-all"
                    style="background:var(--surface3);">
              <span class="text-white font-semibold">{{ d.label }}</span>
              <span style="color:var(--text-muted);">{{ d.email }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  email    = '';
  password = '';
  error    = signal(false);
  loading  = signal(false);

  demos = [
    { label:'👤 Free User',    email:'john@test.com',        pass:'test123' },
    { label:'👑 Premium',      email:'alice@test.com',       pass:'test123' },
    { label:'✦ Creator',       email:'natasha@exclusivr.com',pass:'creator123' },
    { label:'🛡️ Admin',        email:'admin@exclusivr.com',  pass:'admin123' },
  ];

  constructor(private auth: AuthService, private router: Router, public i18n: I18nService) {}

  fillDemo(d: any) { this.email = d.email; this.password = d.pass; }

  async login() {
    if (!this.email || !this.password) return;
    this.loading.set(true); this.error.set(false);
    this.auth.login(this.email, this.password).subscribe({
      next: () => { this.loading.set(false); this.router.navigate(['/home']); },
      error: () => { this.loading.set(false); this.error.set(true); }
    });
  }
}
