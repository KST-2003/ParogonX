import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { SubscriptionModalComponent } from '../../components/subscription-modal/subscription-modal.component';

interface Model {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  seriesCount: number;
  totalLikes: number;
  socials: { platform: string; handle: string; url: string; icon: string; }[];
}

@Component({
  selector: 'app-models',
  standalone: true,
  imports: [CommonModule, SubscriptionModalComponent],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">
      <div class="sticky top-0 z-40 flex items-center gap-3 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97); backdrop-filter:blur(20px);">
        <button (click)="router.navigate(['/profile'])" class="w-9 h-9 rounded-full flex items-center justify-center" style="background:var(--surface2);">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </button>
        <h1 class="display text-xl font-bold text-white">Models & Creators</h1>
      </div>

      <div class="px-4 pt-4 space-y-4 anim-fade">

        <div *ngFor="let model of models; let i=index"
             class="rounded-2xl overflow-hidden anim-up"
             style="background:var(--surface2); border:1px solid var(--border);"
             [style.animation-delay]="(i*0.06)+'s'">

          <!-- Header -->
          <div class="flex items-center gap-4 p-4">
            <div class="w-16 h-16 rounded-full overflow-hidden flex-shrink-0"
                 style="border:2px solid rgba(245,166,35,0.4);">
              <img [src]="model.avatar" class="w-full h-full object-cover">
            </div>
            <div class="flex-1">
              <h3 class="text-white font-bold text-base">{{ model.name }}</h3>
              <p class="text-xs mt-0.5" style="color:var(--text-muted);">{{ model.bio }}</p>
              <div class="flex items-center gap-3 mt-1.5">
                <span class="text-xs" style="color:#F5A623; font-weight:700;">{{ model.seriesCount }} series</span>
                <span class="text-xs" style="color:var(--text-muted);">{{ formatNum(model.totalLikes) }} likes</span>
              </div>
            </div>
          </div>

          <!-- Social links -->
          <div style="border-top:1px solid var(--border); padding:12px 16px;">

            <!-- Premium locked -->
            <div *ngIf="!isPremium()" class="flex items-center gap-3 py-2">
              <span style="font-size:20px;">👑</span>
              <div class="flex-1">
                <p class="text-white text-sm font-semibold">Social Links</p>
                <p class="text-xs" style="color:var(--text-muted);">Premium subscribers only</p>
              </div>
              <button class="px-3 py-1.5 rounded-full text-xs font-bold"
                      style="background:linear-gradient(135deg,#F5A623,#FFD040); color:#000;"
                      (click)="showSub.set(true)">
                Unlock
              </button>
            </div>

            <!-- Premium visible -->
            <div *ngIf="isPremium()">
              <p class="text-xs uppercase tracking-widest font-bold mb-3" style="color:var(--text-muted);">Connect</p>
              <div class="flex flex-wrap gap-2">
                <a *ngFor="let s of model.socials"
                   [href]="s.url" target="_blank"
                   class="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold"
                   style="background:var(--surface3); color:white; text-decoration:none; transition:all 0.2s ease;"
                   (click)="$event.stopPropagation()">
                  <span style="font-size:16px;">{{ s.icon }}</span>
                  <span>{{ s.handle }}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <app-subscription-modal *ngIf="showSub()" (close)="showSub.set(false)" (subscribed)="showSub.set(false)" />
  `
})
export class ModelsComponent {
  showSub = signal(false);

  models: Model[] = [
    {
      id:'1', name:'Anastasia Mihaylova', bio:'Fine art photographer · Prague',
      avatar:'https://picsum.photos/seed/anav/200/200',
      seriesCount:6, totalLikes:11220,
      socials:[
        { platform:'Instagram', handle:'@anastasia.art', url:'https://instagram.com', icon:'📸' },
        { platform:'OnlyFans', handle:'anastasia_m', url:'https://onlyfans.com', icon:'🔞' },
        { platform:'Twitter', handle:'@anastasia_m', url:'https://twitter.com', icon:'🐦' },
      ]
    },
    {
      id:'2', name:'Luna Artiste', bio:'Dark conceptual photography · Paris',
      avatar:'https://picsum.photos/seed/lunav/200/200',
      seriesCount:5, totalLikes:4912,
      socials:[
        { platform:'Instagram', handle:'@luna.artiste', url:'https://instagram.com', icon:'📸' },
        { platform:'Patreon', handle:'lunaartiste', url:'https://patreon.com', icon:'🎨' },
      ]
    },
    {
      id:'3', name:'Sofia Valentina', bio:'Fashion & editorial · Milan',
      avatar:'https://picsum.photos/seed/sofv/200/200',
      seriesCount:6, totalLikes:18830,
      socials:[
        { platform:'Instagram', handle:'@sofia.valentina', url:'https://instagram.com', icon:'📸' },
        { platform:'TikTok', handle:'@sofiaval', url:'https://tiktok.com', icon:'🎵' },
        { platform:'OnlyFans', handle:'sofia_v', url:'https://onlyfans.com', icon:'🔞' },
      ]
    },
    {
      id:'4', name:'Natasha Kowalski', bio:'Boudoir & editorial · Warsaw',
      avatar:'https://picsum.photos/seed/natav/200/200',
      seriesCount:8, totalLikes:29200,
      socials:[
        { platform:'Instagram', handle:'@natasha.kw', url:'https://instagram.com', icon:'📸' },
        { platform:'OnlyFans', handle:'natasha_k', url:'https://onlyfans.com', icon:'🔞' },
        { platform:'Telegram', handle:'@natasha_official', url:'https://t.me', icon:'✈️' },
      ]
    },
    {
      id:'5', name:'Mia Chen', bio:'Minimalist photography · Tokyo',
      avatar:'https://picsum.photos/seed/miav/200/200',
      seriesCount:5, totalLikes:8500,
      socials:[
        { platform:'Instagram', handle:'@mia.chen.art', url:'https://instagram.com', icon:'📸' },
        { platform:'Patreon', handle:'miachenart', url:'https://patreon.com', icon:'🎨' },
      ]
    },
    {
      id:'6', name:'Isabella Rossi', bio:'Vintage & retro · Milan',
      avatar:'https://picsum.photos/seed/isav/200/200',
      seriesCount:5, totalLikes:8900,
      socials:[
        { platform:'Instagram', handle:'@isabella.rossi', url:'https://instagram.com', icon:'📸' },
        { platform:'Pinterest', handle:'isabellarossi', url:'https://pinterest.com', icon:'📌' },
      ]
    },
  ];

  constructor(public auth: AuthService, public router: Router) {}
  isPremium() { return this.auth.isPremium(); }
  formatNum(n: number) { return n >= 1000 ? (n/1000).toFixed(1)+'k' : n.toString(); }
}
