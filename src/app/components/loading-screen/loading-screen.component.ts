import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-screen',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed inset-0 z-[1000] flex flex-col items-center justify-center"
         style="background:#080808;">

      <!-- Animated gradient logo -->
      <div class="relative mb-6" style="animation:scaleIn .6s cubic-bezier(0.34,1.56,0.64,1) both;">
        <div class="w-24 h-24 rounded-3xl flex items-center justify-center"
             style="background:linear-gradient(135deg,#F562A8,#9B4FD4,#5B6CF5);
                    box-shadow:0 0 60px rgba(155,79,212,0.6);">
          <span style="color:white;font-weight:900;font-size:32px;letter-spacing:-1px;">PX</span>
        </div>
        <!-- Orbiting ring -->
        <div class="absolute inset-0 rounded-3xl"
             style="border:2px solid rgba(155,79,212,0.4);animation:spin 3s linear infinite;scale:1.2;"></div>
      </div>

      <h1 class="text-3xl font-black tracking-[0.2em] mb-2"
          style="background:linear-gradient(135deg,#F562A8,#9B4FD4,#5B6CF5);
                 -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
        PARAGON X
      </h1>
      <p class="text-sm mb-10" style="color:rgba(255,255,255,0.35);letter-spacing:0.1em;">EXCLUSIVE CONTENT PLATFORM</p>

      <!-- Progress bar -->
      <div class="w-48 h-1 rounded-full overflow-hidden" style="background:rgba(255,255,255,0.08);">
        <div class="h-full rounded-full" style="width:0%;background:linear-gradient(90deg,#F562A8,#9B4FD4);animation:loadBar 2s ease forwards;"></div>
      </div>

      <!-- Floating particles -->
      <div *ngFor="let p of particles" class="absolute rounded-full"
           [style.width]="p.size" [style.height]="p.size"
           [style.left]="p.x" [style.top]="p.y"
           [style.background]="p.color"
           [style.animation]="'float '+ p.dur +'s ease-in-out '+ p.delay +'s infinite alternate'">
      </div>
    </div>
  `,
  styles: [`
    @keyframes scaleIn { from{transform:scale(0);opacity:0} to{transform:scale(1);opacity:1} }
    @keyframes spin { from{transform:rotate(0deg) scale(1.2)} to{transform:rotate(360deg) scale(1.2)} }
    @keyframes loadBar { 0%{width:0%} 100%{width:100%} }
    @keyframes float { from{transform:translateY(0) scale(1)} to{transform:translateY(-20px) scale(1.2)} }
  `]
})
export class LoadingScreenComponent implements OnInit {
  @Output() done = new EventEmitter<void>();

  particles = Array.from({length:8}, (_,i) => ({
    size: `${4+Math.random()*6}px`,
    x: `${10+Math.random()*80}%`,
    y: `${10+Math.random()*80}%`,
    color: ['rgba(245,98,168,0.4)','rgba(155,79,212,0.4)','rgba(91,108,245,0.4)'][i%3],
    dur: 2+Math.random()*2,
    delay: Math.random()*2,
  }));

  ngOnInit() { setTimeout(() => this.done.emit(), 2200); }
}
