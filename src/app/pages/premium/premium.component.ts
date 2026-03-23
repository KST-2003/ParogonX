import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SubscriptionModalComponent } from '../../components/subscription-modal/subscription-modal.component';

@Component({
  selector: 'app-premium',
  standalone: true, imports: [CommonModule, RouterLink, SubscriptionModalComponent],
  template: `
    <div class="min-h-screen pb-24 scroll-y" style="background:var(--bg);">
      <div class="sticky top-0 z-40 flex items-center gap-3 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.96); backdrop-filter:blur(20px);">
        <button [routerLink]="['/home']" class="w-9 h-9 rounded-full flex items-center justify-center"
                style="background:var(--surface2);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </button>
        <h1 class="display text-xl font-bold text-white">Premium</h1>
      </div>

      <div class="px-5 py-8 text-center anim-up">
        <div class="text-7xl mb-5 anim-float">👑</div>
        <h1 class="display text-4xl font-black text-white mb-3">Go Premium</h1>
        <p class="text-sm max-w-xs mx-auto" style="color:var(--text-muted);">
          Unlock the full experience. Unlimited reveals, zero restrictions.
        </p>
      </div>

      <div class="px-5 mb-8 space-y-2.5">
        <div *ngFor="let f of features; let i=index"
             class="flex items-center gap-3 px-4 py-3.5 rounded-xl anim-up"
             style="background:var(--surface2);"
             [style.animation-delay]="(i*0.04)+'s'">
          <div class="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
               style="background:rgba(245,166,35,0.15);">
            <span style="color:#F5A623; font-size:12px; font-weight:900;">✓</span>
          </div>
          <span class="text-white text-sm">{{ f }}</span>
        </div>
      </div>

      <div class="px-5 anim-up" style="animation-delay:.3s;">
        <button class="btn-gold w-full py-4 text-base font-bold rounded-2xl mb-3"
                (click)="showModal.set(true)">
          Get 65% Off — Spring Sale
        </button>
        <p class="text-center text-xs" style="color:var(--text-subtle);">Cancel anytime · Billed annually</p>
      </div>
    </div>

    <app-subscription-modal *ngIf="showModal()" (close)="showModal.set(false)" (subscribed)="showModal.set(false)" />
  `
})
export class PremiumComponent {
  showModal = signal(false);
  features = [
    'Unlimited wipe-to-reveal on all premium photos',
    'Full photo gallery — no locked content',
    'Remove watermarks & restrictions',
    'Download any photo or video',
    'Preview upcoming releases early',
    'Unlock all models & creators',
    'Access all interactive stories & narratives',
    'Exclusive backstage videos',
    'No ads & priority support',
  ];
}
