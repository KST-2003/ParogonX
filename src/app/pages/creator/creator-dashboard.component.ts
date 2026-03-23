import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-creator-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">

      <!-- Header -->
      <div class="sticky top-0 z-40 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97);backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,0.06);">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs uppercase tracking-widest font-bold" style="color:#F5A623;">PARAGON X</p>
            <h1 class="text-white text-xl font-bold">{{ i18n.t('creatorDashboard') }}</h1>
          </div>
          <button [routerLink]="['/creator/upload']"
                  class="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold"
                  style="background:linear-gradient(135deg,#F562A8,#9B4FD4);color:white;">
            <span>+</span>{{ i18n.t('uploadContent') }}
          </button>
        </div>
      </div>

      <div class="px-4 pt-4 space-y-4 anim-fade">

        <!-- Creator card -->
        <div class="rounded-2xl p-4 relative overflow-hidden"
             style="background:linear-gradient(135deg,rgba(91,32,137,0.3),rgba(245,98,168,0.15));border:1px solid rgba(155,79,212,0.3);">
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-full flex-shrink-0 overflow-hidden"
                 style="border:2px solid #9B4FD4;">
              <div class="w-full h-full flex items-center justify-center text-2xl font-black"
                   style="background:linear-gradient(135deg,#F562A8,#9B4FD4);color:white;">
                {{ auth.currentUser()?.displayName?.charAt(0) || 'C' }}
              </div>
            </div>
            <div>
              <h2 class="text-white font-bold text-lg">{{ auth.currentUser()?.displayName }}</h2>
              <p class="text-sm" style="color:#9B4FD4;">{{ i18n.t('creator') }}</p>
              <div class="flex items-center gap-1 mt-1">
                <span class="w-2 h-2 rounded-full" style="background:#4CAF50;"></span>
                <span class="text-xs" style="color:#4CAF50;">Active Creator</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Stats grid -->
        <div class="grid grid-cols-2 gap-3">
          <div *ngFor="let s of stats" class="rounded-2xl p-4" style="background:var(--surface2);border:1px solid var(--border);">
            <p class="text-xs font-bold uppercase tracking-widest mb-1" style="color:var(--text-muted);">{{ i18n.t(s.key) }}</p>
            <p class="text-white font-black text-2xl">{{ s.value }}</p>
            <p class="text-xs mt-1" [style.color]="s.up ? '#4CAF50' : '#F44336'">
              {{ s.up ? '▲' : '▼' }} {{ s.change }}
            </p>
          </div>
        </div>

        <!-- Revenue this month -->
        <div class="rounded-2xl p-4" style="background:linear-gradient(135deg,rgba(245,166,35,0.1),rgba(245,166,35,0.03));border:1px solid rgba(245,166,35,0.3);">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-xs font-bold uppercase tracking-widest" style="color:#F5A623;">{{ i18n.t('earnings') }} · {{ i18n.t('thisMonth') }}</p>
              <p class="text-white font-black text-3xl mt-1">$1,284.50</p>
              <p class="text-xs mt-1" style="color:#4CAF50;">▲ 23% from last month</p>
            </div>
            <span style="font-size:36px;">💰</span>
          </div>
        </div>

        <!-- Quick actions -->
        <div>
          <p class="text-xs font-bold uppercase tracking-widest mb-3" style="color:var(--text-muted);">Quick Actions</p>
          <div class="grid grid-cols-2 gap-3">
            <button *ngFor="let a of actions"
                    [routerLink]="a.route"
                    class="flex flex-col items-center gap-2 p-4 rounded-2xl cursor-pointer"
                    style="background:var(--surface2);border:1px solid var(--border);">
              <span style="font-size:28px;">{{ a.icon }}</span>
              <span class="text-white text-xs font-semibold text-center">{{ i18n.t(a.key) }}</span>
            </button>
          </div>
        </div>

        <!-- Recent content -->
        <div>
          <div class="flex items-center justify-between mb-3">
            <p class="text-xs font-bold uppercase tracking-widest" style="color:var(--text-muted);">{{ i18n.t('myContent') }}</p>
            <button [routerLink]="['/creator/content']" class="text-xs font-bold" style="color:#9B4FD4;">{{ i18n.t('seeAll') }}</button>
          </div>
          <div class="space-y-2">
            <div *ngFor="let item of recentContent" class="flex items-center gap-3 p-3 rounded-xl" style="background:var(--surface2);">
              <img [src]="item.thumb" class="w-14 h-14 rounded-lg object-cover flex-shrink-0">
              <div class="flex-1 min-w-0">
                <p class="text-white font-semibold text-sm truncate">{{ item.title }}</p>
                <p class="text-xs mt-0.5" style="color:var(--text-muted);">{{ item.views }} views · {{ item.likes }} likes</p>
              </div>
              <div class="px-2 py-1 rounded-full text-xs font-bold" [style.background]="item.status==='Published'?'rgba(76,175,80,0.15)':'rgba(255,152,0,0.15)'" [style.color]="item.status==='Published'?'#4CAF50':'#FF9800'">
                {{ item.status }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CreatorDashboardComponent {
  stats = [
    { key:'followers', value:'12.4K', change:'340 this week', up:true },
    { key:'totalViews', value:'284K', change:'12K this week', up:true },
    { key:'totalLikes', value:'48.2K', change:'2.1K this week', up:true },
    { key:'revenue', value:'$4,820', change:'$120 this week', up:true },
  ];

  actions = [
    { icon:'📸', key:'uploadPhoto', route:'/creator/upload' },
    { icon:'🎥', key:'goLive', route:'/creator/live' },
    { icon:'📊', key:'statistics', route:'/creator/stats' },
    { icon:'⚙️', key:'accountSettings', route:'/settings/account' },
  ];

  recentContent = [
    { title:'Emerald Isle', thumb:'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&q=80', views:'12.4K', likes:'1.8K', status:'Published' },
    { title:'Golden Hour', thumb:'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&q=80', views:'8.2K', likes:'920', status:'Published' },
    { title:'Midsummer Dream', thumb:'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150&q=80', views:'0', likes:'0', status:'Draft' },
  ];

  constructor(public auth: AuthService, public i18n: I18nService, private router: Router) {}
}
