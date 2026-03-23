import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Content } from '../../models';

@Component({
  selector: 'app-photo-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="photo-card relative overflow-hidden rounded-xl cursor-pointer group"
         [routerLink]="['/gallery', content._id]">

      <!-- Cover image -->
      <div class="relative overflow-hidden" [style.aspect-ratio]="'3/4'">
        <img [src]="coverUrl"
             [alt]="content.title"
             class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
             loading="lazy">

        <!-- Gradient overlay -->
        <div class="absolute inset-0" style="background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.9) 100%);"></div>

        <!-- NEW badge -->
        <div *ngIf="content.isNew" class="absolute top-2 left-2">
          <span class="new-badge">NEW</span>
        </div>

        <!-- Premium lock -->
        <div *ngIf="content.isPremiumSeries"
             class="absolute top-2 right-2 crown-icon text-lg">👑</div>

        <!-- Bottom info -->
        <div class="absolute bottom-0 left-0 right-0 p-3">
          <p class="text-white font-semibold text-sm leading-tight">{{ content.title }}</p>
          <p class="text-[#888] text-xs mt-1">{{ content.creatorName }}</p>
          <div class="flex items-center gap-3 mt-2">
            <span class="text-[#888] text-xs flex items-center gap-1">
              <span class="text-xs">♥</span> {{ content.likes }}
            </span>
            <span class="text-[#888] text-xs flex items-center gap-1">
              <span class="text-xs">◉</span> {{ content.photos?.length || 0 }} photos
            </span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .photo-card { background: #1A1A1A; }
    .photo-card:active { transform: scale(0.97); }
  `]
})
export class PhotoCardComponent {
  @Input() content!: Content;

  get coverUrl(): string {
    if (this.content.coverImage) return this.content.coverImage;
    if (this.content.photos?.length) return this.content.photos[0].blurredUrl || this.content.photos[0].originalUrl || '';
    return 'https://via.placeholder.com/300x400/1A1A1A/F5A623?text=EXCLUSIVR';
  }
}
