import { Component, Output, EventEmitter, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubscriptionService } from '../../services/subscription.service';

@Component({
  selector: 'app-subscription-modal',
  standalone: true, imports: [CommonModule],
  template: `
    <div class="fixed inset-0 z-[200] flex flex-col justify-end"
         style="background:rgba(0,0,0,0.88); backdrop-filter:blur(10px);"
         (click)="onBg($event)">
      <div class="rounded-t-3xl overflow-hidden anim-up"
           style="background:#111; max-height:92vh; overflow-y:auto;"
           (click)="$event.stopPropagation()">

        <!-- Hero -->
        <div class="relative h-52 overflow-hidden">
          <div class="absolute inset-0" style="background:linear-gradient(135deg,#1a0800,#2d1400,#0d0d0d);"></div>
          <div class="absolute inset-0" style="background:radial-gradient(ellipse at 70% 30%,rgba(245,166,35,0.15),transparent 60%);"></div>
          <button class="absolute top-4 left-4 w-9 h-9 rounded-full flex items-center justify-center z-10"
                  style="background:rgba(255,255,255,0.08);" (click)="close.emit()">
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M1 1L13 13M13 1L1 13" stroke="white" stroke-width="2.5" stroke-linecap="round"/></svg>
          </button>
          <div class="absolute inset-0 flex items-end p-5">
            <div>
              <h2 class="display text-2xl font-bold text-white">This Spring Season 🌹</h2>
              <p class="text-xl font-black mt-0.5" style="color:#F5A623;">Get 65% off</p>
            </div>
          </div>
        </div>

        <!-- Plans -->
        <div class="px-4 pt-4 pb-2 space-y-2.5">
          <div *ngFor="let plan of plans()"
               class="relative rounded-2xl p-4 cursor-pointer transition-all duration-200"
               [style.border]="sel()===plan.id ? '2px solid #F5A623' : '2px solid #2A2A2A'"
               [style.background]="sel()===plan.id ? 'rgba(245,166,35,0.06)' : '#1A1A1A'"
               (click)="sel.set(plan.id)">
            <div *ngIf="plan.isLimitedOffer"
                 class="absolute -top-3 right-4 px-3 py-1 rounded-full text-xs font-bold"
                 style="background:#F5A623; color:#000;">Limited Offer</div>
            <div class="flex items-center justify-between">
              <div>
                <p class="text-white font-bold text-base">{{ plan.name }}</p>
                <div *ngIf="plan.originalPriceTHB" class="flex items-center gap-2 mt-0.5">
                  <span class="text-sm line-through" style="color:#444;">THB {{ plan.originalPriceTHB.toLocaleString() }}</span>
                  <span class="text-xs font-bold" style="color:#F5A623;">-{{ plan.discount }}%</span>
                </div>
              </div>
              <div class="text-right">
                <p class="text-white text-xl font-black">THB {{ plan.priceTHB }}<span class="text-sm font-normal" style="color:#666;">/mo.</span></p>
              </div>
            </div>
          </div>
        </div>

        <!-- CTA -->
        <div class="px-4 pb-4">
          <button class="btn-gold w-full py-4 text-base font-bold rounded-2xl" (click)="subscribe()">
            Get Discount
          </button>
          <p class="text-center text-xs mt-3 leading-relaxed" style="color:#333;">
            Keep your subscription active to keep this discounted price for future renewals. Cancel anytime.
          </p>
        </div>

        <!-- Feature comparison -->
        <div class="px-4 pb-2" style="border-top:1px solid #1A1A1A;">
          <h3 class="text-white font-bold text-sm text-center py-4">Premium Features</h3>
          <div class="grid grid-cols-3 mb-2">
            <div></div>
            <div class="text-center text-xs font-bold pb-2" style="color:#555;">FREE</div>
            <div class="text-center text-xs font-bold pb-2" style="color:#F5A623;">PREMIUM</div>
          </div>
          <div *ngFor="let f of features()" class="grid grid-cols-3 py-2.5" style="border-top:1px solid #1A1A1A;">
            <div class="text-xs pr-2 leading-snug" style="color:#666;">{{ f.name }}</div>
            <div class="flex justify-center items-center">
              <span *ngIf="f.free" class="text-white text-base">✓</span>
              <span *ngIf="!f.free" class="text-base" style="color:#2A2A2A;">—</span>
            </div>
            <div class="flex justify-center items-center">
              <span class="text-base" style="color:#F5A623;">✓</span>
            </div>
          </div>
        </div>
        <div class="h-8"></div>
      </div>
    </div>
  `
})
export class SubscriptionModalComponent implements OnInit {
  @Output() close = new EventEmitter<void>();
  @Output() subscribed = new EventEmitter<string>();
  plans = signal<any[]>([]);
  features = signal<any[]>([]);
  sel = signal('annual');

  constructor(private ss: SubscriptionService) {}

  ngOnInit() {
    this.ss.getPlans().subscribe({
      next: d => { this.plans.set(d.plans); this.features.set(d.features); },
      error: () => {
        this.plans.set([
          { id:'annual', name:'Annual', priceTHB:165.79, priceUSD:4.99, period:'month', discount:65, isLimitedOffer:true, isBestValue:true, originalPriceTHB:5988 },
          { id:'monthly', name:'Monthly', priceTHB:349, priceUSD:9.99, period:'month' }
        ]);
        this.features.set([
          {name:'Free Photos',free:true,premium:true},
          {name:'Free Videos & Comics',free:true,premium:true},
          {name:'Remove Watermark',free:false,premium:true},
          {name:'Unlimited Wipe Reveals',free:false,premium:true},
          {name:'Download to Device',free:false,premium:true},
          {name:'Full Photo Gallery',free:false,premium:true},
          {name:'Unlock All Models',free:false,premium:true},
          {name:'No Ads & Priority Support',free:false,premium:true},
        ]);
      }
    });
  }

  subscribe() { this.subscribed.emit(this.sel()); }
  onBg(e: MouseEvent) { if ((e.target as HTMLElement).classList.contains('fixed')) this.close.emit(); }
}
