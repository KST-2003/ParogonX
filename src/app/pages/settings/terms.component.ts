import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">
      <div class="sticky top-0 z-40 flex items-center gap-3 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97); backdrop-filter:blur(20px);">
        <button (click)="router.navigate(['/profile'])" class="w-9 h-9 rounded-full flex items-center justify-center" style="background:var(--surface2);">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </button>
        <h1 class="text-white text-xl font-bold">Terms & Privacy Policy</h1>
      </div>

      <div class="px-4 pt-4 space-y-4 anim-fade">

        <!-- Age restriction -->
        <div class="rounded-2xl p-5" style="background:rgba(245,166,35,0.07); border:1px solid rgba(245,166,35,0.25);">
          <div class="flex items-center gap-3 mb-3">
            <span style="font-size:32px;">🔞</span>
            <div>
              <p class="text-white font-bold text-base">Age Restriction: 18+</p>
              <p class="text-xs mt-0.5" style="color:var(--text-muted);">Adult content platform</p>
            </div>
          </div>
          <p class="text-xs leading-relaxed" style="color:var(--text-muted);">
            This platform contains adult content intended for users 18 years of age or older. By using this service you confirm you are at least 18 years old and it is legal to access such content in your jurisdiction.
          </p>
        </div>

        <!-- Sections -->
        <div *ngFor="let section of sections" class="rounded-2xl p-4" style="background:var(--surface2);">
          <p class="text-white font-bold mb-2">{{ section.title }}</p>
          <p class="text-xs leading-relaxed" style="color:var(--text-muted);">{{ section.text }}</p>
        </div>

        <!-- Content Statement -->
        <div class="rounded-2xl p-4" style="background:var(--surface2);">
          <p class="text-white font-bold mb-2">Content Statement</p>
          <p class="text-xs leading-relaxed" style="color:var(--text-muted);">
            This service complies with the requirements of 18 U.S.C. §§2257, 2257A and 28 C.F.R. §75. All individuals depicted were 18+ at the time of production and appropriate consents have been obtained.
          </p>
        </div>

        <p class="text-center text-xs pb-4" style="color:var(--text-subtle);">
          © {{ year }} EXCLUSIVR. All rights reserved.
        </p>
      </div>
    </div>
  `
})
export class TermsComponent {
  year = new Date().getFullYear();
  sections = [
    { title:'Terms of Service', text:'By accessing EXCLUSIVR you agree to our terms. Content is for personal use only. Redistribution, downloading without permission, and sharing of premium content is strictly prohibited and may result in account termination and legal action.' },
    { title:'Privacy Policy', text:'We collect minimal data necessary to provide the service. We do not sell your personal information to third parties. Your email and usage data are stored securely and used only to improve your experience.' },
    { title:'Copyright', text:'All artistic content (photographs, videos, illustrations, text materials) published on EXCLUSIVR remains the exclusive property of the independent authors and content creators. All rights reserved.' },
    { title:'Refund Policy', text:'Subscriptions are non-refundable after the billing period has started. You may cancel your subscription at any time to prevent future charges. Access continues until the end of the paid period.' },
  ];
  constructor(public router: Router) {}
}
