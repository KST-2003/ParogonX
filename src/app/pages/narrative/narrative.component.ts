import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ContentService } from '../../services/content.service';
import { Content } from '../../models';
import { SubscriptionModalComponent } from '../../components/subscription-modal/subscription-modal.component';

@Component({
  selector: 'app-narrative',
  standalone: true,
  imports: [CommonModule, SubscriptionModalComponent],
  template: `
    <div class="min-h-screen pb-24" style="background:var(--bg); overflow-y:auto;">
      <div class="sticky top-0 z-40 flex items-center justify-between px-4 pt-14 pb-3"
           style="background:rgba(13,13,13,0.97); backdrop-filter:blur(20px);">
        <button (click)="router.navigate(['/stories'])" class="w-9 h-9 rounded-full flex items-center justify-center" style="background:var(--surface2);">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </button>
        <h1 class="text-white text-base font-semibold truncate mx-3 flex-1 text-center">{{ story()?.title }}</h1>
        <button class="w-9 h-9 rounded-full flex items-center justify-center" style="background:var(--surface2);">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#888" stroke-width="2"><circle cx="12" cy="5" r="1.5" fill="#888"/><circle cx="12" cy="12" r="1.5" fill="#888"/><circle cx="12" cy="19" r="1.5" fill="#888"/></svg>
        </button>
      </div>

      <div *ngIf="loading()" class="px-4 pt-4">
        <div class="shimmer" style="height:320px; border-radius:0;"></div>
        <div class="px-5 pt-4 space-y-2">
          <div *ngFor="let _ of [1,2,3,4,5]" class="shimmer h-4 rounded" style="width:70%;"></div>
        </div>
      </div>

      <div *ngIf="!loading() && story()" class="anim-fade">
        <div class="relative overflow-hidden" style="height:340px;">
          <img [src]="story()!.coverImage" class="w-full h-full object-cover" style="object-position:top;">
          <div class="absolute inset-0" style="background:linear-gradient(180deg,transparent 45%,var(--bg) 100%);"></div>
          <div class="absolute bottom-0 left-0 right-0 px-5 pb-5">
            <h1 class="display text-3xl font-bold text-white leading-tight">{{ story()!.title }}</h1>
            <p class="text-xs font-bold uppercase tracking-widest mt-1.5" style="color:rgba(255,255,255,0.45);">{{ story()!.narrativeSubtitle }}</p>
          </div>
        </div>

        <div class="px-5 py-5">
          <div class="narrative-text">
            <p *ngFor="let para of paragraphs()" style="margin-bottom:1.5em;">{{ para }}</p>
          </div>
          <div *ngIf="!story()!.narrativeText && story()!.isPremiumSeries" class="text-center py-10">
            <span style="font-size:48px; display:block; margin-bottom:12px;">👑</span>
            <p class="text-white font-bold">Premium Content</p>
            <p class="text-sm mt-1 mb-5" style="color:var(--text-muted);">Upgrade to read the full story</p>
            <button class="btn-gold px-8 py-3 font-bold rounded-2xl" (click)="showSub.set(true)">Go Premium</button>
          </div>
        </div>

        <div class="mx-5 rounded-2xl p-4 mb-4" style="background:var(--surface2);">
          <div class="flex flex-col items-center gap-2 text-center">
            <div class="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold" style="background:linear-gradient(135deg,#F5A623,#E08800);color:#000;">
              {{ story()!.creatorName.charAt(0) }}
            </div>
            <p class="text-xs uppercase tracking-widest" style="color:var(--text-muted);">Creator</p>
            <p class="text-white font-bold">{{ story()!.creatorName }}</p>
          </div>
        </div>

        <div class="mx-5 rounded-2xl p-4 mb-4" style="background:var(--surface2);">
          <h3 class="text-white font-bold text-lg mb-3">Information</h3>
          <div class="space-y-3">
            <div><p class="text-sm font-semibold text-white">Age restrictions</p><p class="text-sm" style="color:var(--text-muted);">18+</p></div>
            <div><p class="text-sm font-semibold text-white">Release</p><p class="text-sm" style="color:var(--text-muted);">{{ releaseYear() }}</p></div>
            <div><p class="text-sm font-semibold text-white">Author</p><p class="text-sm" style="color:var(--text-muted);">{{ story()!.creatorName }}</p></div>
            <div><p class="text-sm font-semibold text-white">Content Statement</p><p class="text-xs mt-1 leading-relaxed" style="color:var(--text-muted);">This service complies with 18 U.S.C. §§2257, 2257A. All individuals depicted were 18+ at time of production.</p></div>
          </div>
        </div>

        <div class="px-5 mb-4">
          <p class="text-center text-sm mb-3" style="color:var(--text-muted);">Like the story? Share with friends</p>
          <button class="w-full py-3 rounded-2xl font-semibold text-sm mb-3" style="background:var(--surface2);border:1px solid var(--border);color:white;">Share</button>
          <button class="btn-gold w-full py-4 text-base font-bold rounded-2xl" (click)="window.scrollTo({top:0,behavior:'smooth'})">Read Again</button>
        </div>
      </div>
    </div>
    <app-subscription-modal *ngIf="showSub()" (close)="showSub.set(false)" (subscribed)="showSub.set(false)" />
  `
})
export class NarrativeComponent implements OnInit {
  loading = signal(true);
  story = signal<Content | null>(null);
  showSub = signal(false);
  window = window;

  constructor(private route: ActivatedRoute, public router: Router, private cs: ContentService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.cs.getById(id).subscribe({
        next: c => { this.story.set(c); this.loading.set(false); },
        error: () => { this.loading.set(false); this.loadMock(id); }
      });
    }
  }

  loadMock(id: string) {
    const stories: Record<string, Partial<Content>> = {
      n1: { title:'Praline', creatorName:'Sofia Valentina', coverImage:'https://picsum.photos/seed/nar1/600/900', narrativeSubtitle:'SOMETIMES A LITTLE BIT GOES A LONG WAY', isPremiumSeries:false, isFree:true, narrativeText:`She walked into the patisserie like she owned it. The light caught her hair just right — that impossible gold that only exists in late afternoon.\n\nHe was behind the counter, pretending to arrange macarons. She knew. They always pretend.\n\n"One praline," she said, placing her hand on the cold glass case. She could feel the distance between them measured in centimeters.\n\nHe wrapped it slowly. Too slowly. She watched his hands.\n\n"You come here every Saturday," he said. Not a question.\n\n"The pralines are good."\n\nHe smiled. She took the small paper bag and left without looking back. But she would return next Saturday. And the one after.\n\nSometimes a little bit goes a long way. And sometimes, a praline is not just a praline.`, isLastRelease:true },
      n2: { title:'Twist', creatorName:'Luna Artiste', coverImage:'https://picsum.photos/seed/nar2/600/900', narrativeSubtitle:'RISK EVERYTHING FOR A GREATER', isPremiumSeries:true, isFree:false, narrativeText:`Risk everything for a greater reward. She had always played it safe. Until the night she didn't.\n\nThe bar was closing. He was still there. She picked up her coat — slowly — giving him time to say something. He said nothing.\n\nShe was at the door when she heard his chair scrape back.\n\n"Wait."\n\nShe turned. He was standing now. Taller than she remembered.\n\n"I've been trying to forget you for six months."\n\nShe smiled. Slipped her coat back onto the barstool. "Then stop trying."\n\nSome twists you don't see coming. Some you walk right into, eyes open, heart first.` },
      n3: { title:'Would You Like Some Coffee?', creatorName:'Natasha Kowalski', coverImage:'https://picsum.photos/seed/nar3/600/900', narrativeSubtitle:'NOT EVERYTHING THAT MEETS THE EYE REFLECTS THE TRUTH', isPremiumSeries:true, isFree:false, narrativeText:`Not everything that meets the eye reflects the truth.\n\nShe made coffee for the whole office every morning. Nobody asked why. Nobody asked much about her at all.\n\nThe new one did.\n\n"You always make it too strong," he said, appearing at her shoulder.\n\n"I like it strong."\n\n"So do I." He reached past her for a cup. She didn't move. Their arms touched for exactly one second.\n\nHe took his coffee back to his desk. She stared at the machine for a long time.\n\nThat afternoon, she made a second pot. Stronger.\n\nHe was the only one who drank it.` },
      n4: { title:'Fragrance', creatorName:'Anastasia Mihaylova', coverImage:'https://picsum.photos/seed/nar4/600/900', narrativeSubtitle:'SOME THINGS ARE BETTER LEFT UNEXPLAINED', isPremiumSeries:false, isFree:true, narrativeText:`Some things are better left unexplained.\n\nShe found the bottle in her grandmother's drawer. No label. Deep amber glass, sealed with wax.\n\nShe held it up to the window. The liquid caught the light and held it prisoner.\n\nShe opened it.\n\nIt smelled like 1962. Like a summer that ended too fast and was never properly mourned. Like someone had bottled the exact moment before a goodbye.\n\nShe put the stopper back. Placed it in her bag.\n\nSome things you carry with you not because you understand them, but because they understand you.` },
    };
    const s = stories[id] || stories['n1'];
    this.story.set({
      _id: id, type: 'narrative', freePhotoCount: 0, likes: 1500, views: 10000,
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), photos: [],
      ...s
    } as Content);
  }

  paragraphs() { return (this.story()?.narrativeText || '').split('\n').filter((p: string) => p.trim()); }
  releaseYear() { return new Date(this.story()?.createdAt || '').getFullYear(); }
}
