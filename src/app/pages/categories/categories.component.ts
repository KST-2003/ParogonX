import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models';

@Component({
  selector: 'app-categories',
  standalone: true, imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen pb-24 scroll-y" style="background:var(--bg);">
      <div class="sticky top-0 z-40 flex items-center gap-3 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.96); backdrop-filter:blur(20px); border-bottom:1px solid rgba(255,255,255,0.04);">
        <button [routerLink]="['/home']" class="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style="background:var(--surface2);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </button>
        <h1 class="display text-2xl font-bold text-white">Categories</h1>
        <span class="ml-auto crown text-xl">🏆</span>
      </div>

      <div *ngIf="loading()" class="px-4 pt-4 space-y-3">
        <div *ngFor="let _ of [1,2,3,4]" class="shimmer rounded-2xl" style="height:120px;"></div>
      </div>

      <div *ngIf="!loading()" class="px-4 pt-4 space-y-3 anim-fade">
        <!-- Big featured category first -->
        <div *ngIf="cats()[0]"
             [routerLink]="['/gallery']" [queryParams]="{category: cats()[0]._id}"
             class="relative rounded-2xl overflow-hidden cursor-pointer" style="height:160px;"
             [style.background]="cats()[0].color">
          <div class="absolute inset-0 card-gradient"></div>
          <div *ngIf="cats()[0].isNewCategory" class="absolute top-3 left-3"><span class="badge-new">NEW</span></div>
          <div *ngIf="cats()[0].isPremium" class="absolute top-3 right-3"><span class="crown text-xl">👑</span></div>
          <div class="absolute bottom-4 left-4">
            <h2 class="display text-2xl font-bold text-white">{{ cats()[0].name }}</h2>
            <p *ngIf="cats()[0].contentCount" class="text-xs mt-0.5" style="color:rgba(255,255,255,0.6);">{{ cats()[0].contentCount }} series</p>
          </div>
        </div>

        <!-- 2-col grid for rest -->
        <div class="grid grid-cols-2 gap-3">
          <div *ngFor="let cat of cats().slice(1); let i=index"
               [routerLink]="['/gallery']" [queryParams]="{category: cat._id}"
               class="relative rounded-2xl overflow-hidden cursor-pointer anim-up"
               style="height:110px;"
               [style.background]="cat.color || 'var(--surface2)'"
               [style.animation-delay]="(i*0.04)+'s'">
            <div class="absolute inset-0 card-gradient"></div>
            <div *ngIf="cat.isNewCategory" class="absolute top-2 left-2"><span class="badge-new">NEW</span></div>
            <div *ngIf="cat.isPremium" class="absolute top-2 right-2"><span class="crown text-sm">👑</span></div>
            <div class="absolute bottom-2 left-3">
              <p class="text-white font-bold text-sm">{{ cat.name }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`.cursor-pointer{transition:transform .15s ease;} .cursor-pointer:active{transform:scale(0.96);}`]
})
export class CategoriesComponent implements OnInit {
  loading = signal(true);
  cats = signal<Category[]>([]);

  constructor(private cs: CategoryService) {}

  ngOnInit() {
    this.cs.getAll().subscribe({
      next: cats => { this.cats.set(cats); this.loading.set(false); },
      error: () => {
        this.loading.set(false);
        this.cats.set([
          {_id:'1',name:'Arts and Pottery',slug:'arts-pottery',color:'linear-gradient(135deg,#8B6914,#C4924A)',isNewCategory:true,contentCount:8},
          {_id:'2',name:'Legs',slug:'legs',color:'linear-gradient(135deg,#6B3A2A,#C47A5A)',contentCount:5},
          {_id:'3',name:'Nostalgia',slug:'nostalgia',color:'linear-gradient(135deg,#3A2A4A,#7A5A8A)',contentCount:6},
          {_id:'4',name:'Dark',slug:'dark',color:'linear-gradient(135deg,#1A1A2A,#3A3A5A)',isPremium:true,isNewCategory:true,contentCount:7},
          {_id:'5',name:'Fashion',slug:'fashion',color:'linear-gradient(135deg,#6B1A4A,#D44A9A)',isPremium:true,isNewCategory:true,contentCount:9},
          {_id:'6',name:'Beach',slug:'beach',color:'linear-gradient(135deg,#1A4A6B,#3A8FBF)',contentCount:4},
          {_id:'7',name:'Boudoir',slug:'boudoir',color:'linear-gradient(135deg,#4A1A2A,#8A3A5A)',isPremium:true,contentCount:6},
          {_id:'8',name:'Nature',slug:'nature',color:'linear-gradient(135deg,#1A4A2A,#3A8A5A)',isNewCategory:true,contentCount:10},
          {_id:'9',name:'Vintage',slug:'vintage',color:'linear-gradient(135deg,#4A3A1A,#8A7A3A)',contentCount:5},
          {_id:'10',name:'Fantasy',slug:'fantasy',color:'linear-gradient(135deg,#2A1A4A,#6A3A9A)',isPremium:true,contentCount:4},
        ]);
      }
    });
  }
}
