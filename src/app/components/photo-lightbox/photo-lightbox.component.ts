import {
  Component, Input, Output, EventEmitter,
  OnInit, HostListener, signal, ChangeDetectionStrategy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Photo } from '../../models';
import { BlurWipeComponent } from '../blur-wipe/blur-wipe.component';

@Component({
  selector: 'app-photo-lightbox',
  standalone: true,
  imports: [CommonModule, BlurWipeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fixed inset-0 z-[500] flex flex-col" style="background:#000;overscroll-behavior:none;">

      <!-- Top bar -->
      <div class="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 pt-12 pb-3"
           style="background:linear-gradient(to bottom,rgba(0,0,0,0.8),transparent);">
        <button class="w-10 h-10 rounded-full flex items-center justify-center"
                style="background:rgba(255,255,255,0.15);backdrop-filter:blur(8px);"
                (click)="close.emit()">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1L13 13M13 1L1 13" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
        </button>
        <div style="background:rgba(0,0,0,0.5);backdrop-filter:blur(8px);border-radius:999px;padding:4px 14px;">
          <span style="color:white;font-size:13px;font-weight:600;">{{ idx()+1 }} / {{ photos.length }}</span>
        </div>
        <button class="w-10 h-10 rounded-full flex items-center justify-center"
                style="background:rgba(255,255,255,0.15);backdrop-filter:blur(8px);"
                (click)="showOpts=!showOpts;$event.stopPropagation()">
          <svg width="4" height="16" viewBox="0 0 4 20" fill="white">
            <circle cx="2" cy="2" r="2"/><circle cx="2" cy="10" r="2"/><circle cx="2" cy="18" r="2"/>
          </svg>
        </button>
      </div>

      <!-- Options menu -->
      <div *ngIf="showOpts" class="absolute right-4 z-50"
           style="top:96px;background:#1A1A1A;border:1px solid #2A2A2A;border-radius:16px;overflow:hidden;min-width:190px;box-shadow:0 8px 32px rgba(0,0,0,0.8);"
           (click)="$event.stopPropagation()">
        <div *ngFor="let opt of menuOptions()"
             class="flex items-center gap-3 px-4 py-3 cursor-pointer"
             style="border-bottom:1px solid #2A2A2A;color:white;font-size:14px;"
             (click)="doOpt(opt.action)">
          <span style="font-size:18px;">{{ opt.icon }}</span>
          <span>{{ opt.label }}</span>
        </div>
      </div>

      <!-- Swipe strip -->
      <div class="absolute inset-0"
           (touchstart)="ts($event)" (touchmove)="tm($event)" (touchend)="te($event)"
           (mousedown)="md($event)" (mousemove)="mm($event)" (mouseup)="mu($event)">

        <div class="absolute inset-0 flex"
             [style.transform]="strip"
             [style.transition]="dragging ? 'none' : 'transform 0.28s cubic-bezier(0.25,0.46,0.45,0.94)'"
             style="will-change:transform;">

          <div *ngFor="let photo of photos; let i=index"
               class="flex-shrink-0 relative"
               style="width:100vw;height:100%;">

            <!-- FREE photo -->
            <ng-container *ngIf="!photo.isLocked">
              <div class="absolute inset-0 flex items-center justify-center" style="padding:60px 0 140px;">
                <img [src]="photo.originalUrl||photo.blurredUrl"
                     style="max-width:100%;max-height:100%;object-fit:contain;user-select:none;-webkit-user-select:none;pointer-events:none;display:block;"
                     draggable="false">
              </div>
            </ng-container>

            <!-- LOCKED + brush active on this photo -->
            <ng-container *ngIf="photo.isLocked && brushPhotoIdx()===i">
              <div class="absolute inset-0" style="padding:60px 0 140px;">
                <app-blur-wipe
                  [blurredUrl]="photo.blurredUrl"
                  [originalUrl]="photo.originalUrl"
                  [isPremium]="isPremium"
                  [remainingWipes]="remainingWipes"
                  [maxWipes]="maxWipes"
                  [showHintAnim]="true"
                  [brushRadius]="60"
                  (wipeUsed)="wipeUsed.emit(i)"
                  (upgrade)="upgrade.emit()"
                  (limitReached)="showLimitToast=true">
                </app-blur-wipe>
              </div>
            </ng-container>

            <!-- LOCKED + brush NOT active -->
            <ng-container *ngIf="photo.isLocked && brushPhotoIdx()!==i">
              <div class="absolute inset-0 flex items-center justify-center" style="padding:60px 0 140px;">
                <img [src]="photo.blurredUrl"
                     style="max-width:100%;max-height:100%;object-fit:contain;filter:blur(12px);transform:scale(1.04);pointer-events:none;display:block;"
                     draggable="false">
              </div>
              <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                   style="padding-bottom:140px;">
                <span style="font-size:40px;margin-bottom:8px;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.5));">👑</span>
                <p style="color:white;font-weight:700;font-size:15px;text-shadow:0 2px 8px rgba(0,0,0,0.8);">Premium Only</p>
                <p style="color:rgba(255,255,255,0.5);font-size:12px;margin-top:4px;">
                  Tap the brush below to reveal
                </p>
              </div>
            </ng-container>

          </div>
        </div>
      </div>

      <!-- ══════════════════════════════════════════════
           BRUSH BUTTON — only for locked/premium photos
           Positioned ABOVE the thumbnail strip
           ══════════════════════════════════════════════ -->
      <button *ngIf="currentIsLocked()"
              class="absolute flex items-center justify-center rounded-full"
              style="bottom:156px;right:16px;width:56px;height:56px;z-index:50;transition:all .2s ease;"
              [style.background]="brushPhotoIdx()===idx() ? '#F5A623' : 'rgba(15,15,15,0.95)'"
              [style.border]="brushPhotoIdx()===idx() ? '3px solid #FFD040' : '2.5px solid rgba(245,166,35,0.9)'"
              [style.box-shadow]="brushPhotoIdx()===idx()
                ? '0 0 28px rgba(245,166,35,0.9), 0 4px 16px rgba(0,0,0,0.7)'
                : '0 0 16px rgba(245,166,35,0.5), 0 4px 16px rgba(0,0,0,0.7)'"
              (click)="toggleBrush();$event.stopPropagation()">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none"
             [attr.stroke]="brushPhotoIdx()===idx() ? '#000' : '#F5A623'"
             stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/>
          <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1 1 2.48 1.02 3.5 1.02 2.19 0 4-1.56 4-3.86 0-1.56-1.15-2.2-2.5-2.2z"/>
        </svg>
        <!-- Wipe count badge -->
        <div *ngIf="brushPhotoIdx()!==idx() && !isPremium"
             class="absolute flex items-center justify-center rounded-full"
             style="top:-6px;right:-6px;width:22px;height:22px;background:#F5A623;font-size:10px;font-weight:900;color:#000;border:2px solid #000;box-shadow:0 2px 6px rgba(0,0,0,0.5);">
          {{ remainingWipes }}
        </div>
      </button>

      <!-- Dot indicators -->
      <div class="absolute left-0 right-0 flex justify-center gap-1.5 z-10" style="bottom:118px;">
        <div *ngFor="let p of photos; let i=index"
             style="height:4px;border-radius:999px;transition:all .25s ease;"
             [style.width]="i===idx() ? '20px' : '6px'"
             [style.background]="i===idx() ? '#F5A623' : 'rgba(255,255,255,0.3)'">
        </div>
      </div>

      <!-- Thumbnail strip — fixed height 100px from bottom -->
      <div class="absolute bottom-0 left-0 right-0 z-10 px-4 pb-6 pt-2"
           style="background:linear-gradient(to top,rgba(0,0,0,0.95) 70%,transparent);">
        <div class="flex gap-2 overflow-x-auto justify-center"
             style="scrollbar-width:none;-webkit-overflow-scrolling:touch;">
          <div *ngFor="let photo of photos; let i=index"
               class="flex-shrink-0 rounded-lg overflow-hidden cursor-pointer relative"
               style="width:52px;height:52px;transition:all .2s ease;"
               [style.opacity]="i===idx() ? '1' : '0.45'"
               [style.transform]="i===idx() ? 'scale(1.12)' : 'scale(1)'"
               [style.border]="i===idx() ? '2px solid #F5A623' : '2px solid transparent'"
               (click)="goTo(i);$event.stopPropagation()">
            <img [src]="photo.thumbnailUrl||photo.blurredUrl"
                 class="w-full h-full object-cover" draggable="false">
            <div *ngIf="photo.isLocked" class="absolute inset-0 flex items-center justify-center"
                 style="background:rgba(0,0,0,0.4);">
              <span style="font-size:13px;">👑</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Limit toast -->
      <div *ngIf="showLimitToast" class="absolute left-4 right-4 z-50"
           style="bottom:200px;animation:sld .3s ease both;">
        <div style="background:rgba(0,0,0,0.95);backdrop-filter:blur(20px);border:1px solid rgba(245,166,35,0.4);border-radius:18px;padding:16px;text-align:center;">
          <p style="color:white;font-size:13px;font-weight:600;margin:0 0 10px;">
            Daily limit of <span style="color:#F5A623;font-weight:800;">{{ maxWipes }}</span> wipes reached
          </p>
          <button (click)="upgrade.emit();showLimitToast=false"
                  style="background:linear-gradient(135deg,#F5A623,#FFD040);color:#000;border:none;border-radius:999px;padding:9px 28px;font-size:13px;font-weight:800;cursor:pointer;">
            Upgrade to Unlimited
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`@keyframes sld{from{transform:translateY(-8px);opacity:0}to{transform:translateY(0);opacity:1}}`]
})
export class PhotoLightboxComponent implements OnInit {
  @Input() photos:        Photo[]  = [];
  @Input() startIndex      = 0;
  @Input() isPremium       = false;
  @Input() remainingWipes  = 3;
  @Input() maxWipes        = 3;

  @Output() close      = new EventEmitter<void>();
  @Output() wipeUsed   = new EventEmitter<number>();
  @Output() upgrade    = new EventEmitter<void>();

  idx           = signal(0);
  brushPhotoIdx = signal(-1);
  showOpts      = false;
  showLimitToast = false;

  private tx0=0; private ty0=0; private dx=0;
  dragging=false;
  private horiz: boolean|null=null;

  get strip() { return `translateX(calc(${-this.idx()*100}vw + ${this.dragging?this.dx:0}px))`; }

  currentIsLocked() { return this.photos[this.idx()]?.isLocked || false; }

  ngOnInit() { this.idx.set(this.startIndex); this.brushPhotoIdx.set(-1); }

  toggleBrush() {
    this.brushPhotoIdx.set(this.brushPhotoIdx()===this.idx() ? -1 : this.idx());
  }

  menuOptions() {
    const locked = this.photos[this.idx()]?.isLocked;
    return [
      ...(locked ? [] : [{icon:'💾',label:'Save Image',action:'save'}]),
      ...(locked ? [] : [{icon:'⬇️',label:'Download',  action:'dl'  }]),
      {icon:'🔗',label:'Share Link',action:'share'},
      {icon:'🚩',label:'Report',    action:'report'},
    ];
  }

  prev() { if(this.idx()>0){this.idx.set(this.idx()-1);this.brushPhotoIdx.set(-1);} }
  next() { if(this.idx()<this.photos.length-1){this.idx.set(this.idx()+1);this.brushPhotoIdx.set(-1);} }
  goTo(i:number){this.idx.set(i);this.brushPhotoIdx.set(-1);this.showOpts=false;}

  ts(e:TouchEvent){this.tx0=e.touches[0].clientX;this.ty0=e.touches[0].clientY;this.dx=0;this.dragging=true;this.horiz=null;}
  tm(e:TouchEvent){
    if(!this.dragging)return;
    const dx=e.touches[0].clientX-this.tx0,dy=e.touches[0].clientY-this.ty0;
    if(this.horiz===null)this.horiz=Math.abs(dx)>Math.abs(dy);
    if(!this.horiz){this.dragging=false;return;}
    e.preventDefault();
    const edge=(this.idx()===0&&dx>0)||(this.idx()===this.photos.length-1&&dx<0);
    this.dx=edge?dx*0.25:dx;
  }
  te(e:TouchEvent){
    if(!this.dragging){this.dragging=false;this.dx=0;return;}
    this.dragging=false;
    if(this.dx<-window.innerWidth*0.28)this.next();
    else if(this.dx>window.innerWidth*0.28)this.prev();
    this.dx=0;
  }
  private mx0=0;
  md(e:MouseEvent){this.mx0=e.clientX;this.dragging=true;this.dx=0;}
  mm(e:MouseEvent){if(!this.dragging)return;this.dx=e.clientX-this.mx0;}
  mu(e:MouseEvent){
    if(!this.dragging)return;this.dragging=false;
    const d=e.clientX-this.mx0;
    if(d<-80)this.next();else if(d>80)this.prev();
    this.dx=0;
  }

  doOpt(action:string){
    this.showOpts=false;
    const photo=this.photos[this.idx()];
    if(photo?.isLocked)return;
    const url=photo?.originalUrl||photo?.blurredUrl||'';
    if(action==='save'||action==='dl'){
      const a=document.createElement('a');a.href=url;a.download=`exclusivr-${this.idx()+1}.jpg`;a.target='_blank';a.click();
    } else if(action==='share'){
      if(navigator.share)navigator.share({title:'EXCLUSIVR',url:window.location.href});
      else{navigator.clipboard.writeText(window.location.href);alert('Link copied!');}
    }
  }

  @HostListener('document:keydown',['$event'])
  onKey(e:KeyboardEvent){
    if(e.key==='ArrowLeft')this.prev();
    if(e.key==='ArrowRight')this.next();
    if(e.key==='Escape')this.close.emit();
  }
}