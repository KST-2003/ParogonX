import { Component, Input, ViewChild, ElementRef, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-video-player',
  standalone: true, imports: [CommonModule],
  template: `
    <div class="video-wrap relative rounded-2xl overflow-hidden"
         [style.background]="'#000'" [style.aspect-ratio]="'16/9'">

      <!-- Thumbnail / poster -->
      <img *ngIf="!playing()" [src]="thumbnail"
           class="absolute inset-0 w-full h-full object-cover"
           style="transition:opacity .3s;" alt="">

      <!-- Video element -->
      <video #vid class="absolute inset-0 w-full h-full object-cover"
             [src]="src" preload="metadata"
             playsinline webkit-playsinline
             [style.opacity]="playing() ? '1' : '0'"
             style="transition:opacity .3s;"
             (ended)="playing.set(false)"
             (timeupdate)="onProgress()">
      </video>

      <!-- Gradient overlay -->
      <div class="absolute inset-0 pointer-events-none"
           style="background:linear-gradient(180deg,rgba(0,0,0,0.3) 0%,transparent 40%,rgba(0,0,0,0.6) 100%);">
      </div>

      <!-- Play/Pause button -->
      <div class="absolute inset-0 flex items-center justify-center"
           (click)="togglePlay()">
        <div class="play-circle transition-all duration-200"
             [style.opacity]="playing() ? '0' : '1'"
             style="width:64px;height:64px;border-radius:50%;background:rgba(0,0,0,0.6);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;border:2px solid rgba(255,255,255,0.3);">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <polygon points="5,3 19,12 5,21"/>
          </svg>
        </div>
      </div>

      <!-- Duration badge -->
      <div *ngIf="duration && !playing()" class="absolute bottom-3 right-3">
        <span class="px-2 py-0.5 rounded text-xs font-bold"
              style="background:rgba(0,0,0,0.7); color:white;">{{ duration }}</span>
      </div>

      <!-- Premium badge -->
      <div *ngIf="isPremium" class="absolute top-3 right-3">
        <span class="badge-premium">PREMIUM</span>
      </div>

      <!-- REC indicator -->
      <div *ngIf="showRec" class="absolute top-3 left-3 flex items-center gap-1.5">
        <div class="w-2 h-2 rounded-full bg-red-500" style="animation:pulse 1s ease-in-out infinite;"></div>
        <span class="text-white text-xs font-bold tracking-widest">REC</span>
      </div>

      <!-- Progress bar -->
      <div *ngIf="playing()" class="absolute bottom-0 left-0 right-0 h-0.5"
           style="background:rgba(255,255,255,0.2);">
        <div class="h-full" style="background:#F5A623; transition:width .5s linear;"
             [style.width.%]="progressPct"></div>
      </div>
    </div>
  `,
  styles: [`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`]
})
export class VideoPlayerComponent {
  @ViewChild('vid') vidRef!: ElementRef<HTMLVideoElement>;
  @Input() src = '';
  @Input() thumbnail = '';
  @Input() duration = '';
  @Input() isPremium = false;
  @Input() showRec = true;

  playing = signal(false);
  progressPct = 0;

  togglePlay() {
    const v = this.vidRef.nativeElement;
    if (this.playing()) { v.pause(); this.playing.set(false); }
    else { v.play(); this.playing.set(true); }
  }

  onProgress() {
    const v = this.vidRef.nativeElement;
    if (v.duration) this.progressPct = (v.currentTime / v.duration) * 100;
  }
}
