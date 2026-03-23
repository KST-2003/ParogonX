import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-favorites',
  standalone: true, imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">
      <div class="sticky top-0 z-40 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.96); backdrop-filter:blur(20px);">
        <h1 class="display text-2xl font-bold text-white">Saved</h1>
      </div>
      <div class="text-center px-8 pt-20 anim-fade">
        <div class="text-6xl mb-5 anim-float">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2A2A2A" stroke-width="1.5" class="mx-auto">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
          </svg>
        </div>
        <p class="text-white font-bold text-lg">Nothing saved yet</p>
        <p class="text-sm mt-2 mb-8" style="color:var(--text-muted);">Heart content in the gallery to save it here</p>
        <a [routerLink]="['/gallery']" class="btn-gold px-8 py-3.5 text-sm font-bold rounded-2xl inline-block">
          Browse Gallery
        </a>
      </div>
    </div>
  `
})
export class FavoritesComponent {}
