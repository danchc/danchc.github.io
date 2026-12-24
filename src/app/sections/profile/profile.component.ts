import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild
} from '@angular/core';

import { PROFILE, SKILL_GROUPS } from '../../core/portfolio-data';
import { RevealDirective } from '../../core/reveal.directive';
import { MotionService } from '../../core/motion';

interface Satellite {
  label: string;
  x: number;
  y: number;
}

interface FloatingNode {
  group: SVGGElement;
  circle: SVGCircleElement;
  text: SVGTextElement;
  link: SVGLineElement;
  pulse: SVGCircleElement;
  homeX: number;
  homeY: number;
  amp: number;
  speed: number;
  phase: number;
}

const CENTER = 200;

@Component({
  standalone: true,
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective]
})
export class ProfileComponent implements AfterViewInit, OnDestroy {
  readonly profile = PROFILE;
  readonly skillCategories = SKILL_GROUPS.map(group => group.category);

  readonly satellites: Satellite[] = [
    { label: 'Front-End', x: 200, y: 62 },
    { label: 'Back-End', x: 332, y: 156 },
    { label: 'DevOps', x: 282, y: 312 },
    { label: 'AI', x: 118, y: 312 },
    { label: 'Sicurezza', x: 68, y: 156 }
  ];

  @ViewChild('constellationSvg', { static: true })
  private svgRef!: ElementRef<SVGSVGElement>;

  private nodes: FloatingNode[] = [];
  private disposers: Array<() => void> = [];
  private observer?: IntersectionObserver;
  private rafId = 0;
  private lastTime = 0;
  private inView = false;

  constructor(private zone: NgZone, private motion: MotionService) {}

  ngAfterViewInit(): void {
    const svg = this.svgRef.nativeElement;
    const groups = Array.from(svg.querySelectorAll<SVGGElement>('.constellation-node'));
    const links = Array.from(svg.querySelectorAll<SVGLineElement>('.constellation-link'));
    const pulses = Array.from(svg.querySelectorAll<SVGCircleElement>('.constellation-pulse'));

    this.nodes = this.satellites.map((sat, i) => ({
      group: groups[i],
      circle: groups[i].querySelector('circle')!,
      text: groups[i].querySelector('text')!,
      link: links[i],
      pulse: pulses[i],
      homeX: sat.x,
      homeY: sat.y,
      amp: 3.5 + (i % 3) * 1.6,
      speed: 0.45 + i * 0.12,
      phase: i * 1.9
    }));

    this.bindHover(svg);

    if (this.motion.reducedMotion) return;

    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        entries => {
          this.inView = entries[0].isIntersecting;
          if (this.inView && !this.rafId) {
            this.lastTime = performance.now();
            this.rafId = requestAnimationFrame(this.tick);
          } else if (!this.inView && this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = 0;
          }
        },
        { threshold: 0.05 }
      );
      this.observer.observe(svg);
    });
  }

  ngOnDestroy(): void {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.observer?.disconnect();
    for (const dispose of this.disposers) dispose();
  }

  private bindHover(svg: SVGSVGElement): void {
    for (const node of this.nodes) {
      const enter = () => {
        svg.classList.add('has-hover');
        node.group.classList.add('is-hover');
        node.link.classList.add('is-active');
      };
      const leave = () => {
        svg.classList.remove('has-hover');
        node.group.classList.remove('is-hover');
        node.link.classList.remove('is-active');
      };
      node.group.addEventListener('mouseenter', enter);
      node.group.addEventListener('mouseleave', leave);
      this.disposers.push(() => {
        node.group.removeEventListener('mouseenter', enter);
        node.group.removeEventListener('mouseleave', leave);
      });
    }
  }

  private tick = (now: number) => {
    this.rafId = requestAnimationFrame(this.tick);
    const t = (now - this.lastTime) / 1000;
    this.lastTime = now;

    for (const node of this.nodes) {
      // independent, slow floating: sine on x, cosine on y with different rates
      const x = node.homeX + Math.sin(t * node.speed + node.phase) * node.amp;
      const y = node.homeY + Math.cos(t * node.speed * 0.8 + node.phase) * node.amp;

      node.circle.setAttribute('cx', x.toFixed(1));
      node.circle.setAttribute('cy', y.toFixed(1));
      node.text.setAttribute('x', x.toFixed(1));
      node.text.setAttribute('y', (y + 3.5).toFixed(1));

      // connections follow the nodes
      node.link.setAttribute('x2', x.toFixed(1));
      node.link.setAttribute('y2', y.toFixed(1));

      // pulse travels from the core to the node, fading at both ends
      const p = (t * 0.22 + node.phase / (Math.PI * 2)) % 1;
      node.pulse.setAttribute('cx', (CENTER + (x - CENTER) * p).toFixed(1));
      node.pulse.setAttribute('cy', (CENTER + (y - CENTER) * p).toFixed(1));
      node.pulse.style.opacity = Math.sin(p * Math.PI).toFixed(2);
    }
  };
}