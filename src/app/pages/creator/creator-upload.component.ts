import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-creator-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg);">
      <div class="sticky top-0 z-40 flex items-center gap-3 px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97);backdrop-filter:blur(20px);">
        <button (click)="router.navigate(['/creator'])" class="w-9 h-9 rounded-full flex items-center justify-center" style="background:var(--surface2);">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </button>
        <h1 class="text-white text-xl font-bold">{{ i18n.t('uploadContent') }}</h1>
      </div>

      <div class="px-4 pt-4 space-y-4 anim-fade">

        <!-- Upload area -->
        <div class="rounded-2xl border-2 border-dashed flex flex-col items-center justify-center py-10 cursor-pointer"
             style="border-color:rgba(155,79,212,0.5);background:rgba(155,79,212,0.05);"
             (click)="triggerUpload()">
          <span style="font-size:48px;margin-bottom:12px;">📸</span>
          <p class="text-white font-semibold">{{ i18n.t('uploadPhoto') }}</p>
          <p class="text-sm mt-1" style="color:var(--text-muted);">Tap to select photos or videos</p>
          <input type="file" accept="image/*,video/*" multiple style="display:none;" #fileInput (change)="onFiles($event)">
        </div>

        <!-- Preview grid -->
        <div *ngIf="previews().length" class="grid grid-cols-3 gap-1">
          <div *ngFor="let p of previews(); let i=index" class="relative" style="aspect-ratio:1/1;">
            <img [src]="p" class="w-full h-full object-cover rounded-lg">
            <button (click)="removePreview(i)" class="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                    style="background:rgba(0,0,0,0.7);color:white;">✕</button>
          </div>
        </div>

        <!-- Form fields -->
        <div class="space-y-3">
          <div>
            <label class="text-xs uppercase tracking-widest font-bold block mb-2" style="color:#666;">{{ i18n.t('addTitle') }}</label>
            <input type="text" [(ngModel)]="form.title" placeholder="Enter series title..."
                   class="w-full px-4 py-3.5 rounded-2xl text-white text-sm"
                   style="background:var(--surface2);border:1.5px solid var(--border);outline:none;">
          </div>
          <div>
            <label class="text-xs uppercase tracking-widest font-bold block mb-2" style="color:#666;">{{ i18n.t('addDescription') }}</label>
            <textarea rows="3" [(ngModel)]="form.description" placeholder="Describe your content..."
                      class="w-full px-4 py-3.5 rounded-2xl text-white text-sm resize-none"
                      style="background:var(--surface2);border:1.5px solid var(--border);outline:none;"></textarea>
          </div>
          <div>
            <label class="text-xs uppercase tracking-widest font-bold block mb-2" style="color:#666;">Access Type</label>
            <div class="flex gap-2">
              <button *ngFor="let t of types"
                      (click)="form.type=t.val"
                      class="flex-1 py-3 rounded-xl text-sm font-bold transition-all"
                      [style.background]="form.type===t.val ? '#9B4FD4' : 'var(--surface2)'"
                      [style.color]="form.type===t.val ? 'white' : '#666'">
                {{ t.label }}
              </button>
            </div>
          </div>
          <div>
            <label class="text-xs uppercase tracking-widest font-bold block mb-2" style="color:#666;">Free Preview Photos</label>
            <div class="flex gap-2">
              <button *ngFor="let n of [0,1,2,3,4]"
                      (click)="form.freeCount=n"
                      class="w-10 h-10 rounded-xl text-sm font-bold transition-all"
                      [style.background]="form.freeCount===n ? '#F5A623' : 'var(--surface2)'"
                      [style.color]="form.freeCount===n ? '#000' : '#666'">
                {{ n }}
              </button>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex gap-3 pt-2">
          <button (click)="saveDraft()" class="flex-1 py-4 rounded-2xl font-bold text-sm"
                  style="background:var(--surface2);color:#888;border:1px solid var(--border);">
            {{ i18n.t('draft') }}
          </button>
          <button (click)="publish()" class="flex-1 py-4 rounded-2xl font-bold text-sm"
                  style="background:linear-gradient(135deg,#F562A8,#9B4FD4);color:white;">
            {{ i18n.t('publish') }}
          </button>
        </div>
      </div>
    </div>
  `
})
export class CreatorUploadComponent {
  previews   = signal<string[]>([]);
  form = { title:'', description:'', type:'premium', freeCount:2 };
  types = [
    { val:'free', label:'🆓 Free' },
    { val:'premium', label:'👑 Premium' },
    { val:'mixed', label:'🔓 Mixed' },
  ];
  constructor(public i18n: I18nService, public router: Router) {}
  triggerUpload() { document.querySelector<HTMLInputElement>('input[type=file]')?.click(); }
  onFiles(e: Event) {
    const files = (e.target as HTMLInputElement).files;
    if (!files) return;
    Array.from(files).forEach(f => {
      const reader = new FileReader();
      reader.onload = (ev) => this.previews.update(p => [...p, ev.target?.result as string]);
      reader.readAsDataURL(f);
    });
  }
  removePreview(i: number) { this.previews.update(p => p.filter((_,idx) => idx !== i)); }
  saveDraft()  { alert('Saved as draft!'); this.router.navigate(['/creator']); }
  publish()    { alert('Published!'); this.router.navigate(['/creator']); }
}
