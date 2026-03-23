import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true, imports: [CommonModule, FormsModule, RouterLink],
  styles: [`.field:focus{border-color:#F5A623 !important;box-shadow:0 0 0 3px rgba(245,166,35,0.1);}`],
  template: `
    <div class="min-h-screen flex flex-col" style="background:var(--bg);">
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute w-[500px] h-[500px] rounded-full opacity-[0.05]"
             style="background:radial-gradient(circle,#F5A623,transparent);top:-150px;left:50%;transform:translateX(-50%);"></div>
      </div>
      <div class="flex-1 flex flex-col items-center justify-center px-6 py-12 relative z-10">
        <div class="text-center mb-10 anim-up">
          <div class="text-5xl mb-4 anim-float">✨</div>
          <h1 class="display text-4xl font-bold tracking-[0.25em] uppercase"
              style="background:linear-gradient(135deg,#fff,#F5A623,#fff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
            EXCLUSIVR
          </h1>
          <p class="text-xs tracking-[0.4em] uppercase mt-2" style="color:rgba(255,255,255,0.3);">Create account</p>
        </div>
        <div class="w-full max-w-sm anim-up space-y-4" style="animation-delay:.1s;">
          <div>
            <label class="text-xs uppercase tracking-widest font-semibold block mb-2" style="color:#666;">Username</label>
            <input type="text" [ngModel]="username" (ngModelChange)="username=$event" name="username"
                   placeholder="yourusername"
                   class="field w-full px-4 py-4 rounded-2xl text-white text-sm"
                   style="background:var(--surface2);border:1.5px solid var(--border);outline:none;">
          </div>
          <div>
            <label class="text-xs uppercase tracking-widest font-semibold block mb-2" style="color:#666;">Email</label>
            <input type="email" [ngModel]="email" (ngModelChange)="email=$event" name="email"
                   placeholder="you@example.com"
                   class="field w-full px-4 py-4 rounded-2xl text-white text-sm"
                   style="background:var(--surface2);border:1.5px solid var(--border);outline:none;">
          </div>
          <div>
            <label class="text-xs uppercase tracking-widest font-semibold block mb-2" style="color:#666;">Password</label>
            <input type="password" [ngModel]="password" (ngModelChange)="password=$event" name="password"
                   placeholder="Min 6 characters"
                   class="field w-full px-4 py-4 rounded-2xl text-white text-sm"
                   style="background:var(--surface2);border:1.5px solid var(--border);outline:none;">
          </div>
          <div *ngIf="error()" class="px-4 py-3 rounded-xl text-sm anim-scale"
               style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);color:#FCA5A5;">
            {{ error() }}
          </div>
          <button class="btn-gold w-full py-4 text-base font-bold rounded-2xl"
                  [disabled]="loading()" (click)="register()">
            <span *ngIf="!loading()">Create Account</span>
            <span *ngIf="loading()">Creating...</span>
          </button>
          <div class="text-center">
            <p class="text-sm" style="color:#555;">
              Already have an account?
              <a [routerLink]="['/login']" class="font-bold ml-1" style="color:#F5A623;">Sign In</a>
            </p>
          </div>
          <p class="text-center text-xs leading-relaxed" style="color:#333;">
            By creating an account you confirm you are 18+ and agree to our Terms of Service.
          </p>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  username=''; email=''; password='';
  loading=signal(false); error=signal('');
  constructor(private auth: AuthService, private router: Router) {}
  register() {
    if(!this.username||!this.email||!this.password){this.error.set('Please fill all fields');return;}
    if(this.password.length<6){this.error.set('Password must be at least 6 characters');return;}
    this.loading.set(true); this.error.set('');
    this.auth.register({username:this.username,email:this.email,password:this.password}).subscribe({
      next:()=>{this.loading.set(false);this.router.navigate(['/home']);},
      error:(e)=>{this.loading.set(false);this.error.set(e.error?.message||'Registration failed');}
    });
  }
}
