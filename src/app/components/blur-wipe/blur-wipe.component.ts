import {
  Component, Input, Output, EventEmitter,
  ElementRef, ViewChild, AfterViewInit, OnChanges,
  OnDestroy, NgZone, SimpleChanges
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blur-wipe',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative w-full h-full overflow-hidden"
         style="touch-action:none;user-select:none;-webkit-user-select:none;
                overscroll-behavior:none;-webkit-touch-callout:none;">

      <!-- LAYER 0: CSS-blurred image — always visible underneath -->
      <img [src]="blurredUrl || originalUrl" alt=""
           class="absolute inset-0 w-full h-full object-cover pointer-events-none"
           style="z-index:0; filter:blur(18px); transform:scale(1.08);">

      <!-- LAYER 1: Canvas — transparent, brush paints original image onto it -->
      <canvas #canvas class="absolute inset-0 w-full h-full"
              style="z-index:1; touch-action:none; pointer-events:auto;">
      </canvas>

      <!-- Hidden original image — source for drawImage only, never shown -->
      <img #origImg [src]="originalUrl || blurredUrl" alt=""
           style="position:absolute;opacity:0;width:1px;height:1px;pointer-events:none;top:0;left:0;"
           (load)="onImgLoad()">

      <!-- Premium: show original directly -->
      <div *ngIf="isPremium && originalUrl"
           class="absolute inset-0 pointer-events-none" style="z-index:2;">
        <img [src]="originalUrl" class="w-full h-full object-cover" alt="">
      </div>

      <!-- Limit toast -->
      <div *ngIf="showToast" class="absolute inset-x-3"
           style="top:12px;z-index:10;animation:sld .3s ease both;">
        <div style="background:rgba(0,0,0,0.92);backdrop-filter:blur(16px);
                    border:1px solid rgba(245,166,35,0.35);border-radius:16px;
                    padding:14px 16px;text-align:center;">
          <p style="color:white;font-size:13px;font-weight:600;line-height:1.5;margin:0 0 10px;">
            You can reveal a Premium picture only
            <span style="color:#F5A623;font-weight:800;">{{ maxWipes }} times</span> per day
          </p>
          <button (click)="showToast=false;upgrade.emit()"
                  style="background:#F5A623;color:#000;border:none;border-radius:999px;
                         padding:8px 24px;font-size:12px;font-weight:800;cursor:pointer;">
            Upgrade to Unlimited
          </button>
        </div>
      </div>

      <!-- Lock overlay -->
      <div *ngIf="showLock" class="absolute inset-0 flex items-center justify-center"
           style="background:rgba(0,0,0,0.72);backdrop-filter:blur(6px);z-index:5;">
        <div class="text-center px-6"
             style="animation:sci .3s cubic-bezier(0.34,1.56,0.64,1) both;">
          <div style="font-size:48px;margin-bottom:12px;">👑</div>
          <p style="color:white;font-weight:700;font-size:15px;margin-bottom:6px;">Premium Content</p>
          <p style="color:#888;font-size:12px;margin-bottom:18px;">Upgrade for unlimited reveals</p>
          <button (click)="upgrade.emit()"
                  style="background:linear-gradient(135deg,#F5A623,#FFD040);color:#000;
                         font-weight:800;border:none;border-radius:999px;
                         padding:11px 28px;font-size:13px;cursor:pointer;">
            Go Premium
          </button>
        </div>
      </div>

      <!-- Swipe hint -->
      <div *ngIf="showHintAnim && !wiped && !isPremium && !showLock && !showToast"
           class="absolute inset-0 flex items-center justify-center pointer-events-none"
           style="z-index:4;">
        <div style="background:rgba(0,0,0,0.72);backdrop-filter:blur(8px);
                    border-radius:999px;padding:10px 20px;
                    display:flex;align-items:center;gap:8px;
                    border:1px solid rgba(245,166,35,0.25);">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
               stroke="#F5A623" stroke-width="2.5" stroke-linecap="round">
            <path d="M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/>
            <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02
                     1 1 2.48 1.02 3.5 1.02 2.19 0 4-1.56 4-3.86
                     0-1.56-1.15-2.2-2.5-2.2z"/>
          </svg>
          <span style="color:white;font-size:12px;font-weight:600;">Swipe to reveal</span>
          <span style="color:#F5A623;font-size:11px;font-weight:800;">{{ remainingWipes }}/{{ maxWipes }}</span>
        </div>
      </div>

      <!-- Reveal % -->
      <div *ngIf="wiped && pct > 0 && pct < 96 && !isPremium"
           class="absolute"
           style="top:8px;right:8px;z-index:6;background:rgba(0,0,0,0.72);border-radius:999px;padding:3px 10px;">
        <span style="color:#F5A623;font-size:11px;font-weight:800;">{{ pct }}%</span>
      </div>
    </div>
  `,
  styles: [`
    @keyframes sci { from{transform:scale(0.8);opacity:0} to{transform:scale(1);opacity:1} }
    @keyframes sld { from{transform:translateY(-8px);opacity:0} to{transform:translateY(0);opacity:1} }
  `]
})
export class BlurWipeComponent implements AfterViewInit, OnChanges, OnDestroy {
  @ViewChild('canvas')  cvRef!:  ElementRef<HTMLCanvasElement>;
  @ViewChild('origImg') origRef!: ElementRef<HTMLImageElement>;

  @Input() blurredUrl     = '';
  @Input() originalUrl:   string | null = null;
  @Input() isPremium      = false;
  @Input() remainingWipes = 3;
  @Input() maxWipes       = 3;
  @Input() showHintAnim   = true;
  @Input() brushRadius    = 54;

  @Output() wipeUsed     = new EventEmitter<void>();
  @Output() upgrade      = new EventEmitter<void>();
  @Output() limitReached = new EventEmitter<void>();

  private ctx!:    CanvasRenderingContext2D;
  private ro!:     ResizeObserver;
  private active   = false;
  private used     = false;
  private lx       = 0;
  private ly       = 0;
  private pts:     {x:number;y:number}[] = [];

  private _ts!: (e:TouchEvent)=>void;
  private _tm!: (e:TouchEvent)=>void;
  private _te!: (e:TouchEvent)=>void;
  private _md!: (e:MouseEvent)=>void;
  private _mm!: (e:MouseEvent)=>void;
  private _mu!: ()=>void;

  wiped     = false;
  pct       = 0;
  showToast = false;
  showLock  = false;

  constructor(private zone: NgZone) {}

  ngAfterViewInit() {
    const cv = this.cvRef.nativeElement;
    this.ctx = cv.getContext('2d')!;

    this._ts = (e:TouchEvent) => {
      e.preventDefault();
      this.zone.run(() => { if(e.touches.length) this.begin(e.touches[0].clientX, e.touches[0].clientY); });
    };
    this._tm = (e:TouchEvent) => {
      e.preventDefault();
      this.zone.run(() => { if(e.touches.length) this.stroke(e.touches[0].clientX, e.touches[0].clientY); });
    };
    this._te = ()             => this.zone.run(() => this.end());
    this._md = (e:MouseEvent) => this.zone.run(() => this.begin(e.clientX, e.clientY));
    this._mm = (e:MouseEvent) => this.zone.run(() => this.stroke(e.clientX, e.clientY));
    this._mu = ()             => this.zone.run(() => this.end());

    const passive = {passive:false} as EventListenerOptions;
    cv.addEventListener('touchstart',  this._ts, passive);
    cv.addEventListener('touchmove',   this._tm, passive);
    cv.addEventListener('touchend',    this._te, passive);
    cv.addEventListener('touchcancel', this._te, passive);
    cv.addEventListener('mousedown',   this._md);
    cv.addEventListener('mousemove',   this._mm);
    cv.addEventListener('mouseup',     this._mu);
    cv.addEventListener('mouseleave',  this._mu);

    this.ro = new ResizeObserver(() => this.zone.run(() => this.resize()));
    this.ro.observe(cv.parentElement!);
    this.resize();
  }

  ngOnChanges(c: SimpleChanges) {
    if (this.ctx && (c['blurredUrl'] || c['isPremium'])) {
      this.ctx.clearRect(0, 0, this.cvRef.nativeElement.width, this.cvRef.nativeElement.height);
      this.pts   = [];
      this.pct   = 0;
      this.wiped = false;
    }
  }

  ngOnDestroy() {
    this.ro?.disconnect();
    const cv = this.cvRef?.nativeElement;
    if (!cv) return;
    cv.removeEventListener('touchstart',  this._ts);
    cv.removeEventListener('touchmove',   this._tm);
    cv.removeEventListener('touchend',    this._te);
    cv.removeEventListener('touchcancel', this._te);
    cv.removeEventListener('mousedown',   this._md);
    cv.removeEventListener('mousemove',   this._mm);
    cv.removeEventListener('mouseup',     this._mu);
    cv.removeEventListener('mouseleave',  this._mu);
  }

  onImgLoad() { /* original image ready for drawImage — no action needed */ }

  private resize() {
    const cv = this.cvRef.nativeElement;
    const p  = cv.parentElement!;
    if (!p.offsetWidth || !p.offsetHeight) return;
    cv.width  = p.offsetWidth;
    cv.height = p.offsetHeight;
    // Transparent — CSS blur shows underneath
    this.pts = [];
    this.pct = 0;
  }

  private getPos(clientX: number, clientY: number) {
    const cv   = this.cvRef.nativeElement;
    const rect = cv.getBoundingClientRect();
    return {
      x: (clientX - rect.left) * (cv.width  / rect.width),
      y: (clientY - rect.top)  * (cv.height / rect.height),
    };
  }

  // Paint original image onto canvas in a circle at (ix, iy)
  // Simple clip + drawImage — NO destination-out, NO rings
  private paintCircle(ix: number, iy: number) {
    const cv  = this.cvRef.nativeElement;
    const ctx = this.ctx;
    const r   = this.brushRadius;
    const img = this.origRef?.nativeElement;
    if (!img || !img.complete || !img.naturalWidth) return;

    ctx.save();
    ctx.beginPath();
    ctx.arc(ix, iy, r, 0, Math.PI * 2);
    ctx.clip();
    // source-over: paints original on top of whatever is on canvas
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    ctx.restore();

    this.pts.push({ x: ix, y: iy });
  }

  private paintStroke(x: number, y: number, px?: number, py?: number) {
    const r = this.brushRadius;
    if (px !== undefined && py !== undefined) {
      const dx = x - px, dy = y - py;
      const d  = Math.sqrt(dx*dx + dy*dy);
      // Step size = 30% of radius for smooth coverage with no gaps
      const n  = Math.max(1, Math.floor(d / (r * 0.3)));
      for (let i = 0; i <= n; i++) {
        const t = n === 0 ? 0 : i / n;
        this.paintCircle(px + dx*t, py + dy*t);
      }
    } else {
      this.paintCircle(x, y);
    }
    this.calcPct();
  }

  private calcPct() {
    const cv = this.cvRef.nativeElement;
    const r  = this.brushRadius * 0.65;
    const s  = 24;
    let cov  = 0, tot = 0;
    for (let gx = 0; gx < cv.width; gx += s) {
      for (let gy = 0; gy < cv.height; gy += s) {
        tot++;
        for (const p of this.pts) {
          const dx = gx - p.x, dy = gy - p.y;
          if (dx*dx + dy*dy < r*r) { cov++; break; }
        }
      }
    }
    this.pct = tot > 0 ? Math.min(100, Math.round((cov/tot)*100)) : 0;
  }

  private canStart(): boolean {
    if (this.isPremium) return true;
    if (this.remainingWipes <= 0) {
      this.showToast = true;
      this.limitReached.emit();
      return false;
    }
    return true;
  }

  private begin(cx: number, cy: number) {
    if (!this.canStart()) return;
    this.active = true;
    this.wiped  = true;
    this.used   = false;
    const p     = this.getPos(cx, cy);
    this.lx     = p.x;
    this.ly     = p.y;
    this.paintStroke(p.x, p.y);
  }

  private stroke(cx: number, cy: number) {
    if (!this.active) return;
    const p = this.getPos(cx, cy);
    this.paintStroke(p.x, p.y, this.lx, this.ly);
    this.lx = p.x;
    this.ly = p.y;
    if (!this.used && !this.isPremium) {
      this.used           = true;
      this.remainingWipes = Math.max(0, this.remainingWipes - 1);
      this.wipeUsed.emit();
    }
  }

  private end() {
    this.active = false;
    this.used   = false;
  }
}