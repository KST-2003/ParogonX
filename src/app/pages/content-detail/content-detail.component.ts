import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ContentService } from '../../services/content.service';
import { WipeService } from '../../services/wipe.service';
import { AuthService } from '../../services/auth.service';
import { Content, WipeStatus } from '../../models';
import { PhotoLightboxComponent } from '../../components/photo-lightbox/photo-lightbox.component';
import { SubscriptionModalComponent } from '../../components/subscription-modal/subscription-modal.component';

const P = {
  a: ['https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80','https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80','https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&q=80','https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600&q=80','https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80','https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80','https://images.unsplash.com/photo-1519456264917-42d0aa2e0625?w=600&q=80','https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80'],
  l: ['https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=600&q=80','https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80','https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80','https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80','https://images.unsplash.com/photo-1485178575877-1a13bf489dfe?w=600&q=80','https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80','https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80','https://images.unsplash.com/photo-1496440737103-cd596325d314?w=600&q=80'],
  s: ['https://images.unsplash.com/photo-1523264939339-c89f9dadde2e?w=600&q=80','https://images.unsplash.com/photo-1504703395950-b89145a5425b?w=600&q=80','https://images.unsplash.com/photo-1521119989659-a83eee488004?w=600&q=80','https://images.unsplash.com/photo-1514315384763-ba401779410f?w=600&q=80','https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=600&q=80','https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80','https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80','https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80'],
  n: ['https://images.unsplash.com/photo-1554151228-14d9def656e4?w=600&q=80','https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80','https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80','https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80','https://images.unsplash.com/photo-1548142813-c348350df52b?w=600&q=80','https://images.unsplash.com/photo-1546961342-ea5f73581922?w=600&q=80','https://images.unsplash.com/photo-1564564244660-5d73c057f2d2?w=600&q=80','https://images.unsplash.com/photo-1463453091185-61582044d556?w=600&q=80'],
  m: ['https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600&q=80','https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=600&q=80','https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80','https://images.unsplash.com/photo-1516802273409-68526ee1bdd6?w=600&q=80','https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=600&q=80','https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&q=80','https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600&q=80','https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80'],
  i: ['https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&q=80','https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80','https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80','https://images.unsplash.com/photo-1592621385612-4d7129426394?w=600&q=80','https://images.unsplash.com/photo-1601412436009-d964bd02edbc?w=600&q=80','https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&q=80','https://images.unsplash.com/photo-1596215143422-f4e22a3eecea?w=600&q=80','https://images.unsplash.com/photo-1597586124394-fbd6ef244026?w=600&q=80'],
};
function ph(urls: string[], free: number) {
  return urls.map((u,i)=>({originalUrl:i<free?u:null,blurredUrl:u,thumbnailUrl:u.replace('w=600','w=150'),isLocked:i>=free,isPremium:i>=free}));
}
function da(n: number){return new Date(Date.now()-n*86400000).toISOString();}

const MOCK_MAP: Record<string,Content> = {
  a1:{_id:'a1',title:'Emerald Isle',   creatorName:'Anastasia Mihaylova',description:'Shot in the wild grass fields of Bohemia.',             type:'photo_series',isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:1842,views:12430,createdAt:da(3), updatedAt:da(3), tags:['nature','portrait'],photos:ph(P.a,4)},
  a2:{_id:'a2',title:'Morning Light',  creatorName:'Anastasia Mihaylova',description:'Golden hour meets soft skin.',                           type:'photo_series',isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:true, likes:2103,views:18920,createdAt:da(10),updatedAt:da(10),tags:['morning'],photos:ph([...P.a].reverse(),8)},
  a3:{_id:'a3',title:'Midsummer Dream',creatorName:'Anastasia Mihaylova',description:'Inspired by Klimt. Floral crowns and golden light.',     type:'photo_series',isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:3241,views:28100,createdAt:da(21),updatedAt:da(21),tags:['floral'],photos:ph(P.a,3)},
  a4:{_id:'a4',title:'Golden Hour',    creatorName:'Anastasia Mihaylova',description:'The magic of golden hour.',                              type:'photo_series',isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:false,likes:890, views:5200, createdAt:da(2), updatedAt:da(2), tags:['golden'],photos:ph(P.a.slice(1),3)},
  l1:{_id:'l1',title:'Dark Isle',      creatorName:'Luna Artiste',       description:'A monochromatic journey into shadow and light.',         type:'photo_series',isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:false,likes:776, views:4100, createdAt:da(0), updatedAt:da(0), tags:['dark'],photos:ph(P.l,2)},
  l2:{_id:'l2',title:'Midnight Bloom', creatorName:'Luna Artiste',       description:'Surreal photography under blue moonlight.',             type:'photo_series',isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:true, likes:1234,views:8900, createdAt:da(7), updatedAt:da(7), tags:['midnight'],photos:ph([...P.l].reverse(),4)},
  l3:{_id:'l3',title:'Eclipse',        creatorName:'Luna Artiste',       description:'When light disappears, beauty remains.',                type:'photo_series',isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:false,likes:445, views:2800, createdAt:da(2), updatedAt:da(2), tags:['eclipse'],photos:ph(P.l.slice(2),2)},
  s1:{_id:'s1',title:'La Dolce Vita',  creatorName:'Sofia Valentina',    description:'Sun-kissed Italian summers. Fashion meets fine art.',   type:'photo_series',isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:4521,views:32000,createdAt:da(5), updatedAt:da(5), tags:['italy'],photos:ph(P.s,4)},
  s2:{_id:'s2',title:'Riviera',        creatorName:'Sofia Valentina',    description:'Azure waters, white sands, golden skin.',              type:'photo_series',isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:true, likes:5210,views:41000,createdAt:da(4), updatedAt:da(4), tags:['beach'],photos:ph([...P.s].reverse(),3)},
  s3:{_id:'s3',title:'Garden of Eden', creatorName:'Sofia Valentina',    description:'A free series. Beauty unrestricted.',                   type:'photo_series',isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:false,likes:3100,views:22000,createdAt:da(30),updatedAt:da(30),tags:['garden'],photos:ph(P.s.slice(2),8)},
  s4:{_id:'s4',title:'Venetian Nights',creatorName:'Sofia Valentina',    description:'Venice at dusk. Bridges, canals, and timeless beauty.',type:'photo_series',isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:true, likes:2890,views:19200,createdAt:da(12),updatedAt:da(12),tags:['venice'],photos:ph(P.s.slice(1),4)},
  n1:{_id:'n1',title:'Velvet Room',    creatorName:'Natasha Kowalski',   description:'Intimate and sensual. A premium boudoir series.',       type:'photo_series',isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:6100,views:48000,createdAt:da(6), updatedAt:da(6), tags:['boudoir'],photos:ph(P.n,2)},
  n2:{_id:'n2',title:'Red Silk',       creatorName:'Natasha Kowalski',   description:'Power, beauty, and silk.',                             type:'photo_series',isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:7300,views:55000,createdAt:da(15),updatedAt:da(15),tags:['silk'],photos:ph([...P.n].reverse(),2)},
  n3:{_id:'n3',title:'Obsidian',       creatorName:'Natasha Kowalski',   description:'Black on black. The most exclusive.',                  type:'photo_series',isFree:false,freePhotoCount:1,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:true, likes:4400,views:35000,createdAt:da(3), updatedAt:da(3), tags:['dark'],photos:ph(P.n.slice(1),1)},
  n4:{_id:'n4',title:'Free Spirit',    creatorName:'Natasha Kowalski',   description:'A free welcome series.',                               type:'photo_series',isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:false,likes:2400,views:19800,createdAt:da(40),updatedAt:da(40),tags:['free'],photos:ph(P.n.slice(2),8)},
  n5:{_id:'n5',title:'White Noise',    creatorName:'Natasha Kowalski',   description:'Minimalist boudoir. White linen, soft light.',         type:'photo_series',isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:true, isFeatured:false,isTopRated:false,likes:1800,views:12300,createdAt:da(1), updatedAt:da(1), tags:['minimal'],photos:ph(P.n.slice(0,6),3)},
  m1:{_id:'m1',title:'Zen Garden',     creatorName:'Mia Chen',           description:'Minimalist art. Tranquility through form.',            type:'photo_series',isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:true, likes:1500,views:12000,createdAt:da(20),updatedAt:da(20),tags:['zen'],photos:ph(P.m,8)},
  m2:{_id:'m2',title:'Cherry Blossom', creatorName:'Mia Chen',           description:'Sakura season in Tokyo.',                              type:'photo_series',isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:3800,views:27000,createdAt:da(8), updatedAt:da(8), tags:['sakura'],photos:ph([...P.m].reverse(),3)},
  m3:{_id:'m3',title:'Porcelain',      creatorName:'Mia Chen',           description:'Fine ceramic arts and the female form.',               type:'photo_series',isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:true, isFeatured:false,isTopRated:false,likes:890, views:6200, createdAt:da(2), updatedAt:da(2), tags:['art'],photos:ph(P.m.slice(1),2)},
  i1:{_id:'i1',title:'Milano Vintage', creatorName:'Isabella Rossi',     description:'Old Milan. Retro-inspired editorial on film.',         type:'photo_series',isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:2700,views:18500,createdAt:da(9), updatedAt:da(9), tags:['milan'],photos:ph(P.i,4)},
  i2:{_id:'i2',title:'Roman Holiday',  creatorName:'Isabella Rossi',     description:'A free series. Summer in Rome.',                       type:'photo_series',isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:false,likes:2100,views:16000,createdAt:da(35),updatedAt:da(35),tags:['rome'],photos:ph([...P.i].reverse(),8)},
  i3:{_id:'i3',title:'1970s Reborn',   creatorName:'Isabella Rossi',     description:'The decade that defined fashion.',                     type:'photo_series',isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:true, likes:1900,views:14200,createdAt:da(18),updatedAt:da(18),tags:['retro'],photos:ph(P.i.slice(2),2)},
};

@Component({
  selector: 'app-content-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, PhotoLightboxComponent, SubscriptionModalComponent],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">

      <!-- Header — SIMPLE, no brush button anywhere here -->
      <div class="sticky top-0 z-40 flex items-center justify-between px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);">
        <button (click)="goBack()"
                class="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style="background:var(--surface2);">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
        </button>
        <h1 class="text-white text-base font-semibold truncate mx-3 flex-1 text-center">
          {{ content()?.title }}
        </h1>
        <!-- Always trophy, no brush here -->
        <div class="w-9 h-9 flex items-center justify-center">
          <span style="color:#F5A623;filter:drop-shadow(0 0 6px rgba(245,166,35,0.6));">🏆</span>
        </div>
      </div>

      <!-- Skeleton -->
      <div *ngIf="loading()" class="px-4 pt-4">
        <div class="shimmer h-4 w-40 rounded mb-1"></div>
        <div class="shimmer h-7 w-64 rounded mb-4"></div>
        <div class="grid grid-cols-2 gap-0.5">
          <div *ngFor="let _ of [1,2,3,4]" class="shimmer" style="aspect-ratio:1/1;"></div>
        </div>
      </div>

      <div *ngIf="!loading() && content()" class="anim-fade">

        <!-- Meta -->
        <div class="px-4 pt-3 pb-3">
          <p class="text-xs font-bold uppercase tracking-widest mb-1" style="color:#F5A623;">
            {{ fmt(content()!.createdAt) }} · {{ content()!.creatorName }}
          </p>
          <h2 class="display text-3xl font-bold text-white leading-tight">{{ content()!.title }}</h2>

          <div class="flex items-center gap-4 mt-3">
            <button class="flex items-center gap-1.5" [class.liked]="animLike" (click)="toggleLike()">
              <svg viewBox="0 0 24 24" width="20" height="20"
                   [attr.fill]="liked() ? '#F5453D' : 'none'"
                   [attr.stroke]="liked() ? '#F5453D' : '#666'"
                   stroke-width="2" stroke-linecap="round" style="transition:all .2s;flex-shrink:0;">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              <span class="text-sm font-semibold" [style.color]="liked() ? '#F5453D' : '#666'">{{ content()!.likes }}</span>
            </button>
            <span class="text-sm" style="color:var(--text-muted);">{{ content()!.views.toLocaleString() }} views</span>
            <div class="ml-auto flex items-center gap-1.5">
              <span *ngIf="isPremium()" style="color:#F5A623;font-size:13px;">👑</span>
              <span class="text-xs font-bold" style="color:#F5A623;">
                {{ isPremium() ? 'Unlimited' : ((ws()?.remainingWipes??3)+'/'+(ws()?.maxWipes??3)+' wipes') }}
              </span>
            </div>
          </div>
        </div>

        <!-- Photo grid — ALL tap to open lightbox (brush is inside lightbox) -->
        <div *ngIf="content()!.photos?.length" class="grid grid-cols-2 gap-0.5">
          <div *ngFor="let photo of content()!.photos; let i=index"
               class="relative overflow-hidden photo-cell"
               [class.col-span-2]="content()!.photos.length===1"
               style="aspect-ratio:1/1;cursor:pointer;"
               (click)="openLb(i)">

            <img [src]="photo.originalUrl||photo.blurredUrl"
                 class="w-full h-full object-cover"
                 [style.filter]="photo.isLocked ? 'blur(14px)' : 'none'"
                 [style.transform]="photo.isLocked ? 'scale(1.07)' : 'none'"
                 loading="lazy" style="pointer-events:none;" draggable="false">

            <div *ngIf="photo.isLocked" class="absolute top-2 right-2" style="pointer-events:none;">
              <span style="font-size:18px;filter:drop-shadow(0 0 4px rgba(245,166,35,0.8));">👑</span>
            </div>
          </div>
        </div>

        <!-- Creator card -->
        <div class="mx-4 mt-5 rounded-2xl p-4" style="background:var(--surface2);">
          <div class="flex flex-col items-center text-center gap-2">
            <div class="w-16 h-16 rounded-full overflow-hidden" style="border:2px solid rgba(245,166,35,0.4);">
              <img *ngIf="content()!.creatorAvatar" [src]="content()!.creatorAvatar" class="w-full h-full object-cover">
              <div *ngIf="!content()!.creatorAvatar" class="w-full h-full flex items-center justify-center text-2xl font-bold"
                   style="background:linear-gradient(135deg,#F5A623,#E08800);color:#000;">
                {{ content()!.creatorName.charAt(0) }}
              </div>
            </div>
            <p class="text-xs font-bold uppercase tracking-widest" style="color:var(--text-muted);">Creator</p>
            <p class="text-white font-bold text-base">{{ content()!.creatorName }}</p>
          </div>
        </div>

        <div *ngIf="content()!.description" class="px-4 mt-4">
          <p class="text-sm leading-relaxed" style="color:var(--text-muted);">{{ content()!.description }}</p>
        </div>
        <div *ngIf="content()!.tags?.length" class="px-4 mt-3 flex flex-wrap gap-2 pb-4">
          <span *ngFor="let tag of content()!.tags" class="px-3 py-1 rounded-full text-xs"
                style="background:var(--surface2);color:var(--text-muted);">#{{ tag }}</span>
        </div>
      </div>
    </div>

    <!-- Lightbox — brush button is INSIDE the lightbox for premium photos -->
    <app-photo-lightbox *ngIf="lbOpen()"
                        [photos]="content()!.photos"
                        [startIndex]="lbIdx()"
                        [isPremium]="isPremium()"
                        [remainingWipes]="ws()?.remainingWipes ?? 3"
                        [maxWipes]="ws()?.maxWipes ?? 3"
                        (close)="lbOpen.set(false)"
                        (wipeUsed)="onWipe($any($event))"
                        (upgrade)="showSub.set(true)">
    </app-photo-lightbox>

    <app-subscription-modal *ngIf="showSub()" (close)="showSub.set(false)" (subscribed)="showSub.set(false)">
    </app-subscription-modal>
  `,
  styles: [`.photo-cell{transition:opacity .15s ease;} .photo-cell:active{opacity:.8;} .liked{animation:hpop .35s cubic-bezier(0.34,1.56,0.64,1)} @keyframes hpop{0%{transform:scale(1)} 30%{transform:scale(1.45)} 60%{transform:scale(0.9)} 100%{transform:scale(1)}}`]
})
export class ContentDetailComponent implements OnInit {
  loading    = signal(true);
  content    = signal<Content|null>(null);
  wipeStatus = signal<WipeStatus|null>(null);
  showSub    = signal(false);
  lbOpen     = signal(false);
  lbIdx      = signal(0);
  animLike   = false;
  ws         = this.wipeStatus;

  constructor(
    private route: ActivatedRoute, private router: Router,
    private cs: ContentService, private wsSvc: WipeService, public auth: AuthService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) { this.router.navigate(['/gallery']); return; }
    this.cs.getById(id).subscribe({
      next: c => { this.content.set(c); this.loading.set(false); },
      error: () => {
        const mock = MOCK_MAP[id];
        this.content.set(mock || {_id:id,title:'Series',creatorName:'Creator',type:'photo_series',isFree:false,freePhotoCount:0,isPremiumSeries:true,likes:0,views:0,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),photos:[]} as Content);
        this.loading.set(false);
      }
    });
    if (this.auth.isLoggedIn()) {
      this.wsSvc.getStatus().subscribe({ next: s => this.wipeStatus.set(s), error: ()=>{} });
    } else {
      this.wipeStatus.set({isPremium:false,remainingWipes:3,maxWipes:3,usedToday:0});
    }
  }

  isPremium() { return this.auth.isPremium(); }
  liked()     { return this.auth.currentUser()?.likedContent?.includes(this.content()?._id||'')||false; }

  toggleLike() {
    if (!this.auth.isLoggedIn()) { this.router.navigate(['/login']); return; }
    const c = this.content(); if (!c) return;
    this.animLike = true; setTimeout(()=>this.animLike=false,400);
    const was = this.liked();
    this.content.set({...c,likes:was?c.likes-1:c.likes+1});
    const u = this.auth.currentUser();
    if(u) u.likedContent = was?(u.likedContent||[]).filter((x:string)=>x!==c._id):[...(u.likedContent||[]),c._id];
    this.cs.toggleLike(c._id).subscribe({error:()=>{}});
  }

  onWipe(photoIndex: number) {
    if (this.isPremium()) return;
    const s = this.wipeStatus();
    if (s) this.wipeStatus.set({...s,remainingWipes:Math.max(0,s.remainingWipes-1)});
    if (!this.auth.isLoggedIn()) return;
    this.wsSvc.useWipe(this.content()?._id||'',photoIndex).subscribe({
      next: r=>{const s=this.wipeStatus();if(s)this.wipeStatus.set({...s,remainingWipes:r.remainingWipes??0});},
      error:()=>{}
    });
  }

  openLb(i: number) { this.lbIdx.set(i); this.lbOpen.set(true); }
  goBack() { window.history.length>1?window.history.back():this.router.navigate(['/gallery']); }
  fmt(d: string) {
    const days=Math.floor((Date.now()-new Date(d).getTime())/86400000);
    if(days===0) return 'Today'; if(days===1) return '1 day ago'; return `${days} days ago`;
  }
}
