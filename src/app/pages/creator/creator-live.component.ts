import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-creator-live',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">
      <div class="sticky top-0 z-40 flex items-center gap-3 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97);backdrop-filter:blur(20px);">
        <button (click)="router.navigate(['/creator'])" class="w-9 h-9 rounded-full flex items-center justify-center" style="background:var(--surface2);">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </button>
        <h1 class="text-white text-xl font-bold">{{ i18n.t('goLive') }}</h1>
        <div *ngIf="isLive()" class="ml-auto flex items-center gap-2 px-3 py-1 rounded-full"
             style="background:rgba(244,67,54,0.15);border:1px solid rgba(244,67,54,0.4);">
          <div class="w-2 h-2 rounded-full" style="background:#F44336;animation:pulseGlow 1s infinite;"></div>
          <span class="text-xs font-bold" style="color:#F44336;">{{ i18n.t('liveNow') }}</span>
        </div>
      </div>

      <div class="px-4 pt-4 space-y-4 anim-fade">

        <!-- Camera preview -->
        <div class="relative rounded-2xl overflow-hidden" style="aspect-ratio:16/9;background:#0A0A0A;">
          <div class="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <span style="font-size:48px;">🎥</span>
            <p class="text-white font-semibold">{{ isLive() ? 'Camera Active' : 'Camera Preview' }}</p>
            <p class="text-sm" style="color:var(--text-muted);">{{ isLive() ? (viewers() + ' ' + i18n.t('viewers')) : 'Ready to go live' }}</p>
          </div>
          <div *ngIf="isLive()" class="absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-full"
               style="background:rgba(244,67,54,0.9);">
            <div class="w-2 h-2 rounded-full bg-white"></div>
            <span class="text-white text-xs font-bold">LIVE</span>
          </div>
          <div *ngIf="isLive()" class="absolute top-3 right-3 px-3 py-1.5 rounded-full"
               style="background:rgba(0,0,0,0.6);backdrop-filter:blur(8px);">
            <span class="text-white text-xs font-bold">{{ viewers() }} 👁</span>
          </div>
        </div>

        <!-- Stream title -->
        <div *ngIf="!isLive()">
          <label class="text-xs uppercase tracking-widest font-bold block mb-2" style="color:#666;">{{ i18n.t('streamTitle') }}</label>
          <input type="text" [(ngModel)]="streamTitle" placeholder="What are you streaming today?"
                 class="w-full px-4 py-3.5 rounded-2xl text-white text-sm"
                 style="background:var(--surface2);border:1.5px solid var(--border);outline:none;">
        </div>

        <!-- Live chat (when live) -->
        <div *ngIf="isLive()" class="rounded-2xl overflow-hidden" style="background:var(--surface2);height:200px;">
          <div class="px-4 py-3 border-b" style="border-color:var(--border);">
            <p class="text-white text-sm font-bold">Live Chat</p>
          </div>
          <div class="p-3 space-y-2 overflow-y-auto" style="height:140px;">
            <div *ngFor="let m of chatMessages()" class="flex items-start gap-2">
              <div class="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold"
                   style="background:linear-gradient(135deg,#F562A8,#9B4FD4);color:white;">
                {{ m.user.charAt(0) }}
              </div>
              <div>
                <span class="text-xs font-bold" style="color:#9B4FD4;">{{ m.user }}</span>
                <span class="text-xs text-white ml-1">{{ m.msg }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Controls -->
        <div class="flex gap-3">
          <button *ngIf="!isLive()"
                  (click)="startLive()"
                  class="flex-1 py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2"
                  style="background:linear-gradient(135deg,#F44336,#E53935);color:white;">
            🔴 {{ i18n.t('startStream') }}
          </button>
          <button *ngIf="isLive()"
                  (click)="endLive()"
                  class="flex-1 py-4 rounded-2xl font-bold text-sm"
                  style="background:var(--surface2);color:#F44336;border:1px solid rgba(244,67,54,0.3);">
            {{ i18n.t('endStream') }}
          </button>
          <button *ngIf="isLive()" class="w-14 h-14 rounded-2xl flex items-center justify-center text-xl"
                  style="background:var(--surface2);border:1px solid var(--border);">🎤</button>
          <button *ngIf="isLive()" class="w-14 h-14 rounded-2xl flex items-center justify-center text-xl"
                  style="background:var(--surface2);border:1px solid var(--border);">📷</button>
        </div>
      </div>
    </div>
  `
})
export class CreatorLiveComponent {
  isLive       = signal(false);
  viewers      = signal(0);
  streamTitle  = '';
  chatMessages = signal<{user:string;msg:string}[]>([]);

  private chatInterval: any;

  constructor(public i18n: I18nService, public router: Router) {}

  startLive() {
    this.isLive.set(true);
    this.viewers.set(1);
    const msgs = [
      {user:'Alice', msg:'Omg you\'re live! 🔥'},
      {user:'John', msg:'So excited for this!'},
      {user:'Mia', msg:'Love your content ❤️'},
      {user:'Bob', msg:'First time watching, amazing!'},
      {user:'Sara', msg:'👑👑👑'},
    ];
    let i = 0;
    this.chatInterval = setInterval(() => {
      if (i < msgs.length) { this.chatMessages.update(c => [...c, msgs[i++]]); }
      this.viewers.update(v => v + Math.floor(Math.random()*3));
    }, 2000);
  }

  endLive() {
    this.isLive.set(false);
    clearInterval(this.chatInterval);
    alert(`Stream ended! Peak viewers: ${this.viewers()}`);
    this.router.navigate(['/creator']);
  }
}
