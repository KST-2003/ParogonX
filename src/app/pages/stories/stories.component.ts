import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../services/content.service';
import { AuthService } from '../../services/auth.service';
import { Content } from '../../models';
import { VideoPlayerComponent } from '../../components/video-player/video-player.component';
import { SubscriptionModalComponent } from '../../components/subscription-modal/subscription-modal.component';

@Component({
  selector: 'app-stories',
  standalone: true,
  imports: [CommonModule, RouterLink, VideoPlayerComponent, SubscriptionModalComponent],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg); overflow-y:auto;">
      <div class="sticky top-0 z-40 flex items-center gap-3 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97); backdrop-filter:blur(20px); border-bottom:1px solid rgba(255,255,255,0.04);">
        <button [routerLink]="['/home']" class="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style="background:var(--surface2);">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </button>
        <h1 class="display text-xl font-bold text-white flex-1">Inspiration</h1>
        <span style="color:#F5A623; filter:drop-shadow(0 0 6px rgba(245,166,35,0.6));">🏆</span>
      </div>

      <div *ngIf="loading()" class="px-4 pt-4 space-y-6">
        <div *ngFor="let _ of [1,2]">
          <div class="shimmer h-4 w-48 rounded mb-1"></div>
          <div class="shimmer h-6 w-32 rounded mb-3"></div>
          <div class="flex gap-3 overflow-hidden">
            <div *ngFor="let __ of [1,2]" class="shimmer rounded-2xl flex-shrink-0" style="width:280px;aspect-ratio:16/9;"></div>
          </div>
        </div>
      </div>

      <!-- Backstage Videos -->
      <section *ngIf="!loading() && videos().length > 0" class="pt-5 mb-8">
        <div class="flex items-center justify-between px-4 mb-3">
          <div>
            <p class="text-xs font-bold uppercase tracking-widest" style="color:var(--text-muted);">Watch Exclusive Behind-The-Scenes</p>
            <h2 class="display text-2xl font-bold text-white">Backstage</h2>
          </div>
          <button class="w-8 h-8 rounded-full flex items-center justify-center" style="background:var(--surface2);">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#888" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
        <div class="flex gap-3 overflow-x-auto px-4 pb-2" style="scrollbar-width:none; -webkit-overflow-scrolling:touch;">
          <div *ngFor="let v of videos(); let i=index"
               class="flex-shrink-0 rounded-2xl overflow-hidden anim-up"
               style="width:290px; background:var(--surface2);"
               [style.animation-delay]="(i*0.06)+'s'">
            <app-video-player [src]="v.videoUrl||''" [thumbnail]="v.videoThumbnail||v.coverImage||''"
                              [duration]="v.videoDuration||''" [isPremium]="v.isPremiumSeries" [showRec]="true">
            </app-video-player>
            <div class="p-3">
              <p class="text-xs font-bold uppercase tracking-widest" style="color:var(--text-muted);">BACKSTAGE</p>
              <p class="text-white font-bold text-sm mt-0.5">{{ v.title }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Collections -->
      <section *ngIf="!loading() && collections().length > 0" class="mb-8">
        <div class="flex items-center justify-between px-4 mb-3">
          <div>
            <p class="text-xs font-bold uppercase tracking-widest" style="color:var(--text-muted);">Featured Artistic Creations</p>
            <h2 class="display text-2xl font-bold text-white">Collections</h2>
          </div>
        </div>
        <div class="flex gap-3 overflow-x-auto px-4 pb-2" style="scrollbar-width:none; -webkit-overflow-scrolling:touch;">
          <div *ngFor="let item of collections(); let i=index"
               [routerLink]="['/gallery', item._id]"
               class="flex-shrink-0 rounded-2xl overflow-hidden cursor-pointer anim-up"
               style="width:260px; background:var(--surface2);"
               [style.animation-delay]="(i*0.05)+'s'">
            <div class="relative overflow-hidden" style="aspect-ratio:4/3;">
              <img [src]="item.coverImage||item.thumbnailUrl" class="w-full h-full object-cover">
              <div class="absolute inset-0" style="background:linear-gradient(180deg,transparent 40%,rgba(0,0,0,0.7) 100%);"></div>
              <div class="absolute inset-0 flex items-center justify-center">
                <div style="width:48px;height:48px;border-radius:50%;background:rgba(0,0,0,0.55);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;border:1.5px solid rgba(255,255,255,0.25);">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="white"><polygon points="5,3 19,12 5,21"/></svg>
                </div>
              </div>
              <div *ngIf="item.isPremiumSeries" class="absolute top-3 right-3"><span class="badge-premium">PREMIUM</span></div>
              <div class="absolute bottom-2 right-2">
                <span class="px-1.5 py-0.5 rounded text-xs font-bold" style="background:rgba(0,0,0,0.7);color:#fff;">05:00</span>
              </div>
            </div>
            <div class="p-3">
              <p class="text-xs" style="color:var(--text-muted);">{{ daysAgo(item.createdAt) }}</p>
              <p class="text-white font-bold text-sm mt-0.5">{{ item.title }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Narratives -->
      <section *ngIf="!loading() && narratives().length > 0" class="mb-8">
        <div class="px-4 mb-3">
          <p class="text-xs font-bold uppercase tracking-widest" style="color:var(--text-muted);">All Narratives</p>
          <h2 class="display text-2xl font-bold text-white">Stories</h2>
        </div>
        <div class="px-4 space-y-3">
          <div *ngFor="let n of narratives(); let i=index"
               [routerLink]="['/narrative', n._id]"
               class="relative rounded-2xl overflow-hidden cursor-pointer anim-up"
               style="min-height:220px; background:var(--surface2);"
               [style.animation-delay]="(i*0.06)+'s'">
            <img [src]="n.coverImage" class="absolute inset-0 w-full h-full object-cover opacity-75" style="object-position:top;">
            <div class="absolute inset-0" style="background:linear-gradient(180deg,rgba(0,0,0,0.1) 0%,rgba(0,0,0,0.8) 100%);"></div>
            <div class="absolute top-3 right-3 flex gap-2">
              <span *ngIf="n.isLastRelease" class="badge-last">LAST RELEASE</span>
              <span *ngIf="n.isPremiumSeries" class="badge-premium">PREMIUM</span>
            </div>
            <div class="absolute top-3 left-3">
              <div class="w-9 h-9 rounded-full flex items-center justify-center" style="background:rgba(255,255,255,0.12); backdrop-filter:blur(8px);">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
              </div>
            </div>
            <div class="absolute bottom-0 left-0 right-0 p-4">
              <h3 class="display text-2xl font-bold text-white leading-tight">{{ n.title }}</h3>
              <p class="text-xs font-bold uppercase tracking-widest mt-1" style="color:rgba(255,255,255,0.45);">{{ n.narrativeSubtitle }}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
    <app-subscription-modal *ngIf="showSub()" (close)="showSub.set(false)" (subscribed)="showSub.set(false)" />
  `
})
export class StoriesComponent implements OnInit {
  loading = signal(true);
  videos = signal<Content[]>([]);
  narratives = signal<Content[]>([]);
  collections = signal<Content[]>([]);
  showSub = signal(false);

  constructor(private cs: ContentService, public auth: AuthService) {}

  ngOnInit() {
    this.cs.getAll({ limit: 50 }).subscribe({
      next: (res: any) => {
        const items: Content[] = res.content || res || [];
        this.videos.set(items.filter((c: Content) => c.type === 'video'));
        this.narratives.set(items.filter((c: Content) => c.type === 'narrative'));
        this.collections.set(items.filter((c: Content) => c.type === 'photo_series' && c.isFeatured).slice(0, 6));
        this.loading.set(false);
      },
      error: () => { this.loading.set(false); this.loadMock(); }
    });
  }

  loadMock() {
    this.videos.set([
      { _id:'v1', title:'Endless Lagoon BTS', creatorName:'Sofia Valentina', type:'video', videoUrl:'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', videoThumbnail:'https://picsum.photos/seed/bts3/600/400', videoDuration:'01:22', isPremiumSeries:true, isFree:false, freePhotoCount:0, likes:1200, views:9800, createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), photos:[] },
      { _id:'v2', title:'Behind Dark Isle', creatorName:'Luna Artiste', type:'video', videoUrl:'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', videoThumbnail:'https://picsum.photos/seed/bts2/600/400', videoDuration:'02:15', isPremiumSeries:true, isFree:false, freePhotoCount:0, likes:445, views:3100, createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), photos:[] },
      { _id:'v3', title:'Warsaw Studio Session', creatorName:'Natasha Kowalski', type:'video', videoUrl:'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4', videoThumbnail:'https://picsum.photos/seed/bts5/600/400', videoDuration:'03:30', isPremiumSeries:true, isFree:false, freePhotoCount:0, likes:3400, views:24000, createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), photos:[] },
    ] as Content[]);
    this.narratives.set([
      { _id:'n1', title:'Praline', creatorName:'Sofia Valentina', type:'narrative', coverImage:'https://picsum.photos/seed/nar1/600/900', narrativeSubtitle:'SOMETIMES A LITTLE BIT GOES A LONG WAY', isPremiumSeries:false, isFree:true, freePhotoCount:0, isLastRelease:true, likes:3200, views:21000, createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), photos:[] },
      { _id:'n2', title:'Twist', creatorName:'Luna Artiste', type:'narrative', coverImage:'https://picsum.photos/seed/nar2/600/900', narrativeSubtitle:'RISK EVERYTHING FOR A GREATER', isPremiumSeries:true, isFree:false, freePhotoCount:0, likes:2800, views:18000, createdAt:new Date(Date.now()-7*86400000).toISOString(), updatedAt:new Date().toISOString(), photos:[] },
      { _id:'n3', title:'Would You Like Some Coffee?', creatorName:'Natasha Kowalski', type:'narrative', coverImage:'https://picsum.photos/seed/nar3/600/900', narrativeSubtitle:'NOT EVERYTHING THAT MEETS THE EYE REFLECTS...', isPremiumSeries:true, isFree:false, freePhotoCount:0, likes:1900, views:12000, createdAt:new Date(Date.now()-14*86400000).toISOString(), updatedAt:new Date().toISOString(), photos:[] },
      { _id:'n4', title:'Fragrance', creatorName:'Anastasia Mihaylova', type:'narrative', coverImage:'https://picsum.photos/seed/nar4/600/900', narrativeSubtitle:'SOME THINGS ARE BETTER LEFT UNEXPLAINED', isPremiumSeries:false, isFree:true, freePhotoCount:0, likes:1400, views:9800, createdAt:new Date(Date.now()-14*86400000).toISOString(), updatedAt:new Date().toISOString(), photos:[] },
    ] as Content[]);
    this.collections.set([
      { _id:'c1', title:'Emerald Isle', creatorName:'Anastasia Mihaylova', type:'photo_series', coverImage:'https://picsum.photos/seed/for1/600/400', isPremiumSeries:true, isFree:false, freePhotoCount:4, isFeatured:true, likes:1842, views:12430, createdAt:new Date(Date.now()-3*86400000).toISOString(), updatedAt:new Date().toISOString(), photos:[] },
      { _id:'c2', title:'La Dolce Vita', creatorName:'Sofia Valentina', type:'photo_series', coverImage:'https://picsum.photos/seed/nat1/600/400', isPremiumSeries:true, isFree:false, freePhotoCount:4, isFeatured:true, likes:4521, views:32000, createdAt:new Date(Date.now()-5*86400000).toISOString(), updatedAt:new Date().toISOString(), photos:[] },
      { _id:'c3', title:'Velvet Room', creatorName:'Natasha Kowalski', type:'photo_series', coverImage:'https://picsum.photos/seed/vnt1/600/400', isPremiumSeries:true, isFree:false, freePhotoCount:2, isFeatured:true, likes:6100, views:48000, createdAt:new Date(Date.now()-6*86400000).toISOString(), updatedAt:new Date().toISOString(), photos:[] },
    ] as Content[]);
  }

  daysAgo(d: string) {
    const days = Math.floor((Date.now()-new Date(d).getTime())/86400000);
    if(days===0) return 'Today'; if(days===1) return '1 day ago'; return `${days} days ago`;
  }
}
