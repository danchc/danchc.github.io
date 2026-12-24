import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild
} from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';
import { MotionService } from '../../core/motion';

interface NNNode {
  x: number;
  y: number;
  glow: number;
}

interface NNConn {
  a: number;
  b: number;
}

interface Particle {
  c: number;
  t: number;
  speed: number;
}

@Component({
  selector: 'app-neural',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './neural.component.html',
  styleUrl: './neural.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NeuralComponent implements AfterViewInit, OnDestroy {
  @ViewChild('netSection') sectionRef?: ElementRef<HTMLElement>;
  @ViewChild('netCanvas') canvasRef?: ElementRef<HTMLCanvasElement>;

  private readonly layers = [4, 5, 4, 3];
  private nodes: NNNode[] = [];
  private conns: NNConn[] = [];
  private particles: Particle[] = [];

  private ctx?: CanvasRenderingContext2D;
  private raf = 0;
  private running = false;
  private lastTime = 0;
  private parallax = 0;
  private pointer = { x: -9999, y: -9999 };
  private dpr = 1;
  private colors = { cyan: '#22d3ee', violet: '#a78bfa', line: '#1e2733', bg: '#0a0e14' };

  private ro?: ResizeObserver;
  private io?: IntersectionObserver;

  constructor(public motion: MotionService) {}

  ngAfterViewInit(): void {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;
    this.ctx = canvas.getContext('2d') ?? undefined;
    this.readColors();
    this.buildGraph();
    this.resize();

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas.parentElement ?? canvas);

    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('pointerleave', this.onPointerLeave);

    this.io = new IntersectionObserver(
      entries => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible && !this.motion.reducedMotion) this.start();
        else this.stop();
      },
      { threshold: 0.1 }
    );
    this.io.observe(this.sectionRef?.nativeElement ?? canvas);

    if (this.motion.reducedMotion) this.drawStatic();
  }

  ngOnDestroy(): void {
    this.stop();
    this.ro?.disconnect();
    this.io?.disconnect();
    const canvas = this.canvasRef?.nativeElement;
    canvas?.removeEventListener('pointermove', this.onPointerMove);
    canvas?.removeEventListener('pointerleave', this.onPointerLeave);
  }

  private readColors(): void {
    const cs = getComputedStyle(document.documentElement);
    this.colors.cyan = cs.getPropertyValue('--cyan').trim() || this.colors.cyan;
    this.colors.violet = cs.getPropertyValue('--violet').trim() || this.colors.violet;
    this.colors.line = cs.getPropertyValue('--line').trim() || this.colors.line;
    this.colors.bg = cs.getPropertyValue('--bg-elevated').trim() || this.colors.bg;
  }

  private buildGraph(): void {
    this.nodes = [];
    this.conns = [];
    this.particles = [];
    let offset = 0;
    const layerStarts: number[] = [];
    for (const count of this.layers) {
      layerStarts.push(offset);
      for (let i = 0; i < count; i++) {
        this.nodes.push({ x: 0, y: 0, glow: 0 });
        offset++;
      }
    }
    for (let l = 0; l < this.layers.length - 1; l++) {
      for (let a = 0; a < this.layers[l]; a++) {
        for (let b = 0; b < this.layers[l + 1]; b++) {
          this.conns.push({ a: layerStarts[l] + a, b: layerStarts[l + 1] + b });
        }
      }
    }
    this.conns.forEach((_, i) => {
      this.particles.push({ c: i, t: Math.random(), speed: 0.12 + Math.random() * 0.25 });
    });
  }

  private resize(): void {
    const canvas = this.canvasRef?.nativeElement;
    const ctx = this.ctx;
    if (!canvas || !ctx) return;
    this.dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w === 0 || h === 0) return;
    canvas.width = Math.round(w * this.dpr);
    canvas.height = Math.round(h * this.dpr);

    const margin = 48;
    const innerW = w - margin * 2;
    this.layers.forEach((count, l) => {
      const x = margin + (innerW * l) / (this.layers.length - 1);
      const spacing = Math.min(56, (h - 80) / count);
      for (let i = 0; i < count; i++) {
        const node = this.nodes[this.layerIndex(l, i)];
        node.x = x;
        node.y = h / 2 + (i - (count - 1) / 2) * spacing;
      }
    });

    if (!this.running) this.drawStatic();
  }

  private layerIndex(layer: number, i: number): number {
    let start = 0;
    for (let l = 0; l < layer; l++) start += this.layers[l];
    return start + i;
  }

  private start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  private stop(): void {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  private tick = (time: number): void => {
    if (!this.running) return;
    if (this.motion.reducedMotion) {
      this.stop();
      this.drawStatic();
      return;
    }
    const dt = Math.min((time - this.lastTime) / 1000, 0.05);
    this.lastTime = time;
    this.draw(dt);
    this.raf = requestAnimationFrame(this.tick);
  };

  private drawStatic(): void {
    this.parallax = 0;
    this.draw(0);
  }

  private draw(dt: number): void {
    const canvas = this.canvasRef?.nativeElement;
    const ctx = this.ctx;
    const section = this.sectionRef?.nativeElement;
    if (!canvas || !ctx || !section) return;

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Slight parallax based on the section position in the viewport.
    const rect = section.getBoundingClientRect();
    const target = Math.max(-12, Math.min(12, (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.03));
    this.parallax += (target - this.parallax) * Math.min(1, dt * 4 + 0.08);

    ctx.save();
    ctx.translate(0, this.parallax);

    // Connections
    ctx.lineWidth = 1;
    ctx.strokeStyle = this.colors.cyan;
    ctx.globalAlpha = 0.12;
    ctx.beginPath();
    for (const conn of this.conns) {
      const a = this.nodes[conn.a];
      const b = this.nodes[conn.b];
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Traveling particles
    for (const p of this.particles) {
      p.t += p.speed * dt;
      if (p.t > 1) p.t = 0;
      const conn = this.conns[p.c];
      const a = this.nodes[conn.a];
      const b = this.nodes[conn.b];
      const x = a.x + (b.x - a.x) * p.t;
      const y = a.y + (b.y - a.y) * p.t;
      ctx.fillStyle = p.c % 2 === 0 ? this.colors.cyan : this.colors.violet;
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.arc(x, y, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Nodes
    for (const node of this.nodes) {
      const dx = node.x - this.pointer.x;
      const dy = node.y - this.pointer.y;
      if (dx * dx + dy * dy < 70 * 70) node.glow = 1;
      node.glow = Math.max(0, node.glow - dt * 1.5);

      if (node.glow > 0) {
        ctx.fillStyle = this.colors.cyan;
        ctx.globalAlpha = node.glow * 0.22;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 7 + node.glow * 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      ctx.fillStyle = this.colors.bg;
      ctx.strokeStyle = node.glow > 0 ? this.colors.cyan : this.colors.line;
      ctx.lineWidth = node.glow > 0 ? 1.5 : 1;
      ctx.beginPath();
      ctx.arc(node.x, node.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  private onPointerMove = (e: PointerEvent): void => {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    this.pointer.x = e.clientX - rect.left;
    this.pointer.y = e.clientY - rect.top;
    if (!this.running) this.drawStatic();
  };

  private onPointerLeave = (): void => {
    this.pointer.x = -9999;
    this.pointer.y = -9999;
    if (!this.running) this.drawStatic();
  };
}