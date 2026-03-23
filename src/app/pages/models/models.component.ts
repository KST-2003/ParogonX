import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { I18nService } from '../../services/i18n.service';
import { SubscriptionModalComponent } from '../../components/subscription-modal/subscription-modal.component';

interface Model {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  location: string;
  seriesCount: number;
  totalLikes: number;
  followers: number;
  isSubscribed: boolean;
  socials: { platform: string; handle: string; url: string; icon: string }[];
  recentPhotos: string[];
}

@Component({
  selector: 'app-models',
  standalone: true,
  imports: [CommonModule, SubscriptionModalComponent],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">

      <!-- Header -->
      <div class="sticky top-0 z-40 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97);backdrop-filter:blur(20px);
                  border-bottom:1px solid rgba(255,255,255,0.04);">
        <div class="flex items-center gap-3">
          <button (click)="router.navigate(['/profile'])"
                  class="w-9 h-9 rounded-full flex items-center justify-center"
                  style="background:var(--surface2);">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white"
                 stroke-width="2.5" stroke-linecap="round">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
          </button>
          <div>
            <h1 class="display text-xl font-bold text-white">{{ i18n.t('models') }}</h1>
            <p class="text-xs" style="color:var(--text-muted);">{{ i18n.t('creators') }} & Exclusive Content</p>
          </div>
        </div>

        <!-- Filter tabs -->
        <div class="flex gap-2 mt-3 overflow-x-auto pb-1" style="scrollbar-width:none;">
          <button *ngFor="let f of filters"
                  (click)="activeFilter.set(f.id)"
                  class="px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap flex-shrink-0 transition-all"
                  [style.background]="activeFilter()===f.id ? '#9B4FD4' : 'var(--surface2)'"
                  [style.color]="activeFilter()===f.id ? 'white' : '#666'">
            {{ f.label }}
          </button>
        </div>
      </div>

      <!-- Premium lock for non-premium users -->
      <div *ngIf="!isPremium()" class="mx-4 mt-4 rounded-2xl p-5 text-center"
           style="background:linear-gradient(135deg,rgba(155,79,212,0.12),rgba(245,98,168,0.08));
                  border:1px solid rgba(155,79,212,0.3);">
        <span style="font-size:40px;display:block;margin-bottom:12px;">👑</span>
        <p class="text-white font-bold text-base mb-2">Premium Access Required</p>
        <p class="text-sm mb-4" style="color:var(--text-muted);">
          Subscribe to view creator profiles, social links, and exclusive content
        </p>
        <button (click)="showSub.set(true)"
                class="px-8 py-3 rounded-2xl font-bold text-sm"
                style="background:linear-gradient(135deg,#9B4FD4,#F562A8);color:white;">
          Unlock Premium — 65% OFF
        </button>
      </div>

      <!-- Models list -->
      <div *ngIf="isPremium()" class="px-4 pt-4 space-y-4">

        <div *ngFor="let model of filteredModels(); let i=index"
             class="rounded-2xl overflow-hidden anim-up"
             style="background:var(--surface2);border:1px solid var(--border);"
             [style.animation-delay]="(i*0.06)+'s'">

          <!-- Model header -->
          <div class="p-4">
            <div class="flex items-center gap-3">
              <div class="w-16 h-16 rounded-full overflow-hidden flex-shrink-0"
                   style="border:2px solid rgba(155,79,212,0.4);">
                <img [src]="model.avatar" class="w-full h-full object-cover"
                     onerror="this.style.display='none'">
              </div>
              <div class="flex-1">
                <h3 class="text-white font-bold text-base">{{ model.name }}</h3>
                <p class="text-xs mt-0.5" style="color:var(--text-muted);">
                  {{ model.bio }}
                </p>
                <p class="text-xs mt-0.5" style="color:#9B4FD4;">📍 {{ model.location }}</p>
              </div>
              <button (click)="toggleSubscribe(model)"
                      class="px-3 py-1.5 rounded-full text-xs font-bold transition-all"
                      [style.background]="model.isSubscribed ? 'var(--surface3)' : 'linear-gradient(135deg,#9B4FD4,#F562A8)'"
                      [style.color]="model.isSubscribed ? '#888' : 'white'"
                      [style.border]="model.isSubscribed ? '1px solid var(--border)' : 'none'">
                {{ model.isSubscribed ? 'Following' : 'Follow' }}
              </button>
            </div>

            <!-- Stats row -->
            <div class="flex gap-4 mt-3 pt-3 border-t" style="border-color:var(--border);">
              <div class="text-center">
                <p class="text-white font-bold text-sm">{{ fmt(model.followers) }}</p>
                <p class="text-xs" style="color:var(--text-muted);">{{ i18n.t('followers') }}</p>
              </div>
              <div class="text-center">
                <p class="text-white font-bold text-sm">{{ model.seriesCount }}</p>
                <p class="text-xs" style="color:var(--text-muted);">Series</p>
              </div>
              <div class="text-center">
                <p class="text-white font-bold text-sm">{{ fmt(model.totalLikes) }}</p>
                <p class="text-xs" style="color:var(--text-muted);">{{ i18n.t('liked') }}</p>
              </div>
            </div>
          </div>

          <!-- Recent photos preview -->
          <div class="grid grid-cols-3 gap-0.5">
            <div *ngFor="let photo of model.recentPhotos.slice(0,3)"
                 class="relative overflow-hidden cursor-pointer"
                 style="aspect-ratio:1/1;"
                 (click)="router.navigate(['/gallery'])">
              <img [src]="photo" class="w-full h-full object-cover"
                   style="transition:transform .2s;">
            </div>
          </div>

          <!-- Social links -->
          <div class="p-4 border-t" style="border-color:var(--border);">
            <p class="text-xs uppercase tracking-widest font-bold mb-3" style="color:var(--text-muted);">
              Social Links
            </p>
            <div class="flex flex-wrap gap-2">
              <a *ngFor="let s of model.socials"
                 [href]="s.url" target="_blank"
                 class="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold"
                 style="background:var(--surface3);color:white;text-decoration:none;"
                 (click)="$event.stopPropagation()">
                <span style="font-size:16px;">{{ s.icon }}</span>
                <span>{{ s.handle }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <app-subscription-modal *ngIf="showSub()"
                            (close)="showSub.set(false)"
                            (subscribed)="showSub.set(false)" />
  `
})
export class ModelsComponent {
  showSub     = signal(false);
  activeFilter = signal('all');

  filters = [
    { id:'all',       label:'All Creators' },
    { id:'following', label:'Following' },
    { id:'new',       label:'New' },
    { id:'top',       label:'Top Rated' },
  ];

  models: Model[] = [
    {
      id:'1', name:'Anastasia Mihaylova', bio:'Fine art photographer',
      location:'Prague, Czech Republic', avatar:'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&q=80',
      seriesCount:6, totalLikes:11220, followers:8400, isSubscribed:true,
      socials:[
        {platform:'Instagram',handle:'@anastasia.art',url:'https://instagram.com',icon:'📸'},
        {platform:'OnlyFans', handle:'anastasia_m',   url:'https://onlyfans.com',  icon:'🔞'},
        {platform:'Twitter',  handle:'@anastasia_m',  url:'https://twitter.com',   icon:'🐦'},
      ],
      recentPhotos:[
        'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&q=80',
        'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&q=80',
        'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=300&q=80',
      ]
    },
    {
      id:'2', name:'Luna Artiste', bio:'Dark conceptual photography',
      location:'Paris, France', avatar:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      seriesCount:6, totalLikes:4912, followers:3200, isSubscribed:false,
      socials:[
        {platform:'Instagram',handle:'@luna.artiste',url:'https://instagram.com',icon:'📸'},
        {platform:'Patreon',  handle:'lunaartiste',  url:'https://patreon.com',  icon:'🎨'},
      ],
      recentPhotos:[
        'https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=300&q=80',
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80',
      ]
    },
    {
      id:'3', name:'Sofia Valentina', bio:'Fashion & editorial photography',
      location:'Milan, Italy', avatar:'https://images.unsplash.com/photo-1504703395950-b89145a5425b?w=200&q=80',
      seriesCount:6, totalLikes:18830, followers:24000, isSubscribed:true,
      socials:[
        {platform:'Instagram',handle:'@sofia.valentina',url:'https://instagram.com',icon:'📸'},
        {platform:'TikTok',   handle:'@sofiaval',       url:'https://tiktok.com',   icon:'🎵'},
        {platform:'OnlyFans', handle:'sofia_v',          url:'https://onlyfans.com', icon:'🔞'},
      ],
      recentPhotos:[
        'https://images.unsplash.com/photo-1523264939339-c89f9dadde2e?w=300&q=80',
        'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=300&q=80',
        'https://images.unsplash.com/photo-1514315384763-ba401779410f?w=300&q=80',
      ]
    },
    {
      id:'4', name:'Natasha Kowalski', bio:'Boudoir & editorial photography',
      location:'Warsaw, Poland', avatar:'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=200&q=80',
      seriesCount:7, totalLikes:29200, followers:41000, isSubscribed:true,
      socials:[
        {platform:'Instagram',handle:'@natasha.kw',      url:'https://instagram.com',icon:'📸'},
        {platform:'OnlyFans', handle:'natasha_k',         url:'https://onlyfans.com', icon:'🔞'},
        {platform:'Telegram', handle:'@natasha_official', url:'https://t.me',         icon:'✈️'},
      ],
      recentPhotos:[
        'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=300&q=80',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80',
      ]
    },
    {
      id:'5', name:'Mia Chen', bio:'Minimalist photography',
      location:'Tokyo, Japan', avatar:'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&q=80',
      seriesCount:5, totalLikes:8500, followers:6800, isSubscribed:false,
      socials:[
        {platform:'Instagram',handle:'@mia.chen.art',url:'https://instagram.com',icon:'📸'},
        {platform:'Patreon',  handle:'miachenart',   url:'https://patreon.com',  icon:'🎨'},
      ],
      recentPhotos:[
        'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&q=80',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80',
        'https://images.unsplash.com/photo-1516802273409-68526ee1bdd6?w=300&q=80',
      ]
    },
    {
      id:'6', name:'Isabella Rossi', bio:'Vintage & retro editorial',
      location:'Milan, Italy', avatar:'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
      seriesCount:5, totalLikes:8900, followers:7200, isSubscribed:false,
      socials:[
        {platform:'Instagram',handle:'@isabella.rossi',url:'https://instagram.com',icon:'📸'},
        {platform:'Pinterest',handle:'isabellarossi',  url:'https://pinterest.com',icon:'📌'},
      ],
      recentPhotos:[
        'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=300&q=80',
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80',
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80',
      ]
    },
  ];

  filteredModels() {
    const f = this.activeFilter();
    if (f === 'following') return this.models.filter(m => m.isSubscribed);
    if (f === 'top')       return [...this.models].sort((a,b) => b.followers - a.followers);
    if (f === 'new')       return this.models.slice(-3).reverse();
    return this.models;
  }

  toggleSubscribe(model: Model) { model.isSubscribed = !model.isSubscribed; }
  isPremium() { return this.auth.isPremium(); }
  fmt(n: number) { return n >= 1000 ? (n/1000).toFixed(1)+'k' : n.toString(); }

  constructor(public auth: AuthService, public i18n: I18nService, public router: Router) {}
}