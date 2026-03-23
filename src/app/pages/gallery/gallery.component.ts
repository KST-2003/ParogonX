import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ContentService } from '../../services/content.service';
import { AuthService } from '../../services/auth.service';
import { WipeService } from '../../services/wipe.service';
import { Content, WipeStatus } from '../../models';
import { SubscriptionModalComponent } from '../../components/subscription-modal/subscription-modal.component';
import { PhotoLightboxComponent } from '../../components/photo-lightbox/photo-lightbox.component';

const P = {
  a: ['https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80','https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80','https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&q=80','https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600&q=80','https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80','https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80','https://images.unsplash.com/photo-1519456264917-42d0aa2e0625?w=600&q=80','https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80'],
  l: ['https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=600&q=80','https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80','https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80','https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80','https://images.unsplash.com/photo-1485178575877-1a13bf489dfe?w=600&q=80','https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80','https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80','https://images.unsplash.com/photo-1496440737103-cd596325d314?w=600&q=80'],
  s: ['https://images.unsplash.com/photo-1523264939339-c89f9dadde2e?w=600&q=80','https://images.unsplash.com/photo-1504703395950-b89145a5425b?w=600&q=80','https://images.unsplash.com/photo-1521119989659-a83eee488004?w=600&q=80','https://images.unsplash.com/photo-1514315384763-ba401779410f?w=600&q=80','https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=600&q=80','https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80','https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80','https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80'],
  n: ['https://images.unsplash.com/photo-1554151228-14d9def656e4?w=600&q=80','https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80','https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80','https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80','https://images.unsplash.com/photo-1548142813-c348350df52b?w=600&q=80','https://images.unsplash.com/photo-1546961342-ea5f73581922?w=600&q=80','https://images.unsplash.com/photo-1564564244660-5d73c057f2d2?w=600&q=80','https://images.unsplash.com/photo-1463453091185-61582044d556?w=600&q=80'],
  m: ['https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600&q=80','https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=600&q=80','https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80','https://images.unsplash.com/photo-1516802273409-68526ee1bdd6?w=600&q=80','https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=600&q=80','https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&q=80','https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600&q=80','https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80'],
  i: ['https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&q=80','https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80','https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80','https://images.unsplash.com/photo-1592621385612-4d7129426394?w=600&q=80','https://images.unsplash.com/photo-1601412436009-d964bd02edbc?w=600&q=80','https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&q=80','https://images.unsplash.com/photo-1596215143422-f4e22a3eecea?w=600&q=80','https://images.unsplash.com/photo-1597586124394-fbd6ef244026?w=600&q=80'],
};

function ph(urls: string[], free: number): any[] {
  return urls.map((u, i) => ({
    originalUrl: i < free ? u : null,
    blurredUrl: u,
    thumbnailUrl: u.replace('w=600','w=150'),
    isLocked: i >= free,
    isPremium: i >= free,
  }));
}
function da(n: number) { return new Date(Date.now()-n*86400000).toISOString(); }

const MOCK: Content[] = [
  {_id:'a1',title:'Emerald Isle',    creatorName:'Anastasia Mihaylova',type:'photo_series',isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:1842,views:12430,createdAt:da(3), updatedAt:da(3), photos:ph(P.a,4)},
  {_id:'a2',title:'Morning Light',   creatorName:'Anastasia Mihaylova',type:'photo_series',isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:true, likes:2103,views:18920,createdAt:da(10),updatedAt:da(10),photos:ph([...P.a].reverse(),8)},
  {_id:'a3',title:'Midsummer Dream', creatorName:'Anastasia Mihaylova',type:'photo_series',isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:3241,views:28100,createdAt:da(21),updatedAt:da(21),photos:ph(P.a,3)},
  {_id:'a4',title:'Golden Hour',     creatorName:'Anastasia Mihaylova',type:'photo_series',isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:false,likes:890, views:5200, createdAt:da(2), updatedAt:da(2), photos:ph(P.a.slice(1),3)},
  {_id:'l1',title:'Dark Isle',       creatorName:'Luna Artiste',       type:'photo_series',isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:false,likes:776, views:4100, createdAt:da(0), updatedAt:da(0), photos:ph(P.l,2)},
  {_id:'l2',title:'Midnight Bloom',  creatorName:'Luna Artiste',       type:'photo_series',isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:true, likes:1234,views:8900, createdAt:da(7), updatedAt:da(7), photos:ph([...P.l].reverse(),4)},
  {_id:'l3',title:'Eclipse',         creatorName:'Luna Artiste',       type:'photo_series',isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:false,likes:445, views:2800, createdAt:da(2), updatedAt:da(2), photos:ph(P.l.slice(2),2)},
  {_id:'s1',title:'La Dolce Vita',   creatorName:'Sofia Valentina',    type:'photo_series',isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:4521,views:32000,createdAt:da(5), updatedAt:da(5), photos:ph(P.s,4)},
  {_id:'s2',title:'Riviera',         creatorName:'Sofia Valentina',    type:'photo_series',isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:true, likes:5210,views:41000,createdAt:da(4), updatedAt:da(4), photos:ph([...P.s].reverse(),3)},
  {_id:'s3',title:'Garden of Eden',  creatorName:'Sofia Valentina',    type:'photo_series',isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:false,likes:3100,views:22000,createdAt:da(30),updatedAt:da(30),photos:ph(P.s.slice(2),8)},
  {_id:'s4',title:'Venetian Nights', creatorName:'Sofia Valentina',    type:'photo_series',isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:true, likes:2890,views:19200,createdAt:da(12),updatedAt:da(12),photos:ph(P.s.slice(1),4)},
  {_id:'n1',title:'Velvet Room',     creatorName:'Natasha Kowalski',   type:'photo_series',isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:6100,views:48000,createdAt:da(6), updatedAt:da(6), photos:ph(P.n,2)},
  {_id:'n2',title:'Red Silk',        creatorName:'Natasha Kowalski',   type:'photo_series',isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:7300,views:55000,createdAt:da(15),updatedAt:da(15),photos:ph([...P.n].reverse(),2)},
  {_id:'n3',title:'Obsidian',        creatorName:'Natasha Kowalski',   type:'photo_series',isFree:false,freePhotoCount:1,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:true, likes:4400,views:35000,createdAt:da(3), updatedAt:da(3), photos:ph(P.n.slice(1),1)},
  {_id:'n4',title:'Free Spirit',     creatorName:'Natasha Kowalski',   type:'photo_series',isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:false,likes:2400,views:19800,createdAt:da(40),updatedAt:da(40),photos:ph(P.n.slice(2),8)},
  {_id:'n5',title:'White Noise',     creatorName:'Natasha Kowalski',   type:'photo_series',isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:true, isFeatured:false,isTopRated:false,likes:1800,views:12300,createdAt:da(1), updatedAt:da(1), photos:ph(P.n.slice(0,6),3)},
  {_id:'m1',title:'Zen Garden',      creatorName:'Mia Chen',           type:'photo_series',isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:true, likes:1500,views:12000,createdAt:da(20),updatedAt:da(20),photos:ph(P.m,8)},
  {_id:'m2',title:'Cherry Blossom',  creatorName:'Mia Chen',           type:'photo_series',isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:3800,views:27000,createdAt:da(8), updatedAt:da(8), photos:ph([...P.m].reverse(),3)},
  {_id:'m3',title:'Porcelain',       creatorName:'Mia Chen',           type:'photo_series',isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:true, isFeatured:false,isTopRated:false,likes:890, views:6200, createdAt:da(2), updatedAt:da(2), photos:ph(P.m.slice(1),2)},
  {_id:'i1',title:'Milano Vintage',  creatorName:'Isabella Rossi',     type:'photo_series',isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:2700,views:18500,createdAt:da(9), updatedAt:da(9), photos:ph(P.i,4)},
  {_id:'i2',title:'Roman Holiday',   creatorName:'Isabella Rossi',     type:'photo_series',isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:false,likes:2100,views:16000,createdAt:da(35),updatedAt:da(35),photos:ph([...P.i].reverse(),8)},
  {_id:'i3',title:'1970s Reborn',    creatorName:'Isabella Rossi',     type:'photo_series',isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:true, likes:1900,views:14200,createdAt:da(18),updatedAt:da(18),photos:ph(P.i.slice(2),2)},
];

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, RouterLink, SubscriptionModalComponent, PhotoLightboxComponent],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">

      <!-- Sticky header -->
      <div class="sticky top-0 z-40 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,0.04);">
        <div class="flex items-center gap-3 mb-3">
          <button [routerLink]="['/home']" class="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style="background:var(--surface2);">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          </button>
          <h1 class="display text-xl font-bold text-white">Art Gallery</h1>
          <div class="ml-auto" style="color:#F5A623;filter:drop-shadow(0 0 6px rgba(245,166,35,0.5));">🏆</div>
        </div>
        <!-- Tabs -->
        <div class="flex gap-2 overflow-x-auto pb-1" style="scrollbar-width:none;">
          <button *ngFor="let t of tabs" (click)="tab.set(t.id)"
                  class="px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap flex-shrink-0 transition-all duration-200"
                  [style.background]="tab()===t.id ? '#F5A623' : 'var(--surface2)'"
                  [style.color]="tab()===t.id ? '#000' : '#666'">{{ t.label }}</button>
        </div>
      </div>

      <!-- Banner -->
      <div class="mx-4 mt-3 mb-4 rounded-2xl overflow-hidden cursor-pointer"
           style="background:linear-gradient(135deg,#5B2089,#A44BC9);" (click)="showSub.set(true)">
        <div class="flex items-center justify-between px-4 py-3">
          <div><span class="text-[#FFD040] font-black text-lg" style="font-family:'Playfair Display',serif;">SPRING SALE</span><p class="text-white text-xs mt-0.5">Get 65% OFF</p></div>
          <span class="text-2xl">🌸</span>
        </div>
      </div>

      <!-- Skeleton -->
      <div *ngIf="loading()" class="px-4 space-y-6">
        <div *ngFor="let _ of [1,2,3]">
          <div class="shimmer h-5 w-48 rounded mb-1"></div>
          <div class="shimmer h-7 w-64 rounded mb-3"></div>
          <div class="grid grid-cols-2 gap-0.5">
            <div *ngFor="let __ of [1,2,3,4]" class="shimmer" style="aspect-ratio:1/1;"></div>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div *ngIf="!loading()">
        <div *ngIf="rows().length===0" class="text-center py-20 anim-fade">
          <span class="text-5xl block mb-4">🔍</span>
          <p class="text-white font-semibold">Nothing here yet</p>
          <button class="mt-4 px-6 py-2 rounded-full text-sm font-semibold" style="background:var(--surface2);color:#888;" (click)="tab.set('all')">See All</button>
        </div>

        <div *ngFor="let item of rows(); let idx=index" class="mb-6 anim-up" [style.animation-delay]="(idx*0.03)+'s'">

          <!-- Series header -->
          <div class="flex items-center justify-between px-4 mb-2">
            <div>
              <p class="text-xs font-bold uppercase tracking-widest" style="color:#F5A623;">{{ fmt(item.createdAt) }} · {{ item.creatorName }}</p>
              <h2 class="display text-2xl font-bold text-white leading-tight">{{ item.title }}</h2>
            </div>
            <span *ngIf="item.isPremiumSeries" style="font-size:20px;color:#F5A623;filter:drop-shadow(0 0 4px rgba(245,166,35,0.5));flex-shrink:0;">👑</span>
            <span *ngIf="item.isFree" class="px-2 py-0.5 rounded-full text-xs font-bold flex-shrink-0"
                  style="background:rgba(100,200,100,0.12);color:#6FCF97;border:1px solid rgba(100,200,100,0.3);">FREE</span>
          </div>

          <!-- Photo grid — ALL photos open lightbox inline -->
          <div class="grid grid-cols-2 gap-0.5">
            <div *ngFor="let photo of item.photos.slice(0,6); let pi=index"
                 class="relative overflow-hidden photo-cell"
                 [class.col-span-2]="item.photos.length===1"
                 style="aspect-ratio:1/1;cursor:pointer;"
                 (click)="openLightbox(item, pi)">

              <!-- Image — blurred if locked -->
              <img [src]="photo.originalUrl || photo.blurredUrl"
                   class="w-full h-full object-cover"
                   [style.filter]="photo.isLocked ? 'blur(12px)' : 'none'"
                   [style.transform]="photo.isLocked ? 'scale(1.07)' : 'none'"
                   loading="lazy"
                   style="pointer-events:none;"
                   draggable="false">

              <!-- Crown for locked only -->
              <div *ngIf="photo.isLocked" class="absolute top-2 right-2" style="pointer-events:none;">
                <span style="font-size:18px;filter:drop-shadow(0 0 4px rgba(245,166,35,0.8));">👑</span>
              </div>
            </div>
          </div>

          <!-- View all → goes to detail page -->
          <div *ngIf="item.photos.length>6" class="px-4 mt-2">
            <button [routerLink]="['/gallery', item._id]"
                    class="w-full py-2.5 rounded-xl text-sm font-semibold"
                    style="background:var(--surface2);color:#888;border:1px solid var(--border);">
              View all {{ item.photos.length }} photos →
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Inline lightbox with brush support for premium photos -->
    <app-photo-lightbox *ngIf="lbItem()"
                        [photos]="lbItem()!.photos"
                        [startIndex]="lbIdx()"
                        [isPremium]="auth.isPremium()"
                        [remainingWipes]="wipeStatus()?.remainingWipes ?? 3"
                        [maxWipes]="wipeStatus()?.maxWipes ?? 3"
                        (close)="lbItem.set(null)"
                        (wipeUsed)="onWipe($event)"
                        (upgrade)="showSub.set(true)">
    </app-photo-lightbox>

    <app-subscription-modal *ngIf="showSub()" (close)="showSub.set(false)" (subscribed)="showSub.set(false)"></app-subscription-modal>
  `,
  styles: [`.photo-cell{transition:opacity .15s ease;} .photo-cell:active{opacity:.8;}`]
})
export class GalleryComponent implements OnInit {
  loading     = signal(true);
  all         = signal<Content[]>([]);
  lbItem      = signal<Content|null>(null);
  lbIdx       = signal(0);
  showSub     = signal(false);
  tab         = signal('all');
  wipeStatus  = signal<WipeStatus|null>(null);

  tabs = [{id:'all',label:'All'},{id:'new',label:'New'},{id:'free',label:'Free'},{id:'top',label:'Top Rated'},{id:'premium',label:'Premium'}];

  rows = computed(() => {
    const a = this.all();
    switch(this.tab()) {
      case 'new':     return a.filter(c => c.isNewRelease);
      case 'free':    return a.filter(c => c.isFree);
      case 'top':     return a.filter(c => c.isTopRated);
      case 'premium': return a.filter(c => c.isPremiumSeries);
      default:        return a;
    }
  });

  constructor(
    private cs: ContentService,
    private wsSvc: WipeService,
    public router: Router,
    public auth: AuthService
  ) {}

  ngOnInit() {
    this.cs.getGallery().subscribe({
      next: (items: any) => { const arr=Array.isArray(items)?items:[]; this.all.set(arr.length?arr:MOCK); this.loading.set(false); },
      error: () => { this.all.set(MOCK); this.loading.set(false); }
    });
    if (this.auth.isLoggedIn()) {
      this.wsSvc.getStatus().subscribe({ next: s => this.wipeStatus.set(s), error: ()=>{} });
    } else {
      this.wipeStatus.set({ isPremium:false, remainingWipes:3, maxWipes:3, usedToday:0 });
    }
  }

  openLightbox(item: Content, pi: number) {
    this.lbItem.set(item);
    this.lbIdx.set(pi);
  }

  onWipe(photoIndex: number) {
    if (this.auth.isPremium()) return;
    const s = this.wipeStatus();
    if (s) this.wipeStatus.set({...s, remainingWipes: Math.max(0, s.remainingWipes-1)});
  }

  fmt(d: string): string {
    const days=Math.floor((Date.now()-new Date(d).getTime())/86400000);
    if(days===0) return 'Today'; if(days===1) return '1 day ago'; return `${days} days ago`;
  }
}
