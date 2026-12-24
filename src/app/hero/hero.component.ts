import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface CodeLine {
  text: string;
}

@Component({
  standalone: false,
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class HeroComponent implements OnInit, OnDestroy {
  @ViewChild('heroSection') heroSection?: ElementRef<HTMLElement>;
  @ViewChild('codeTrack') codeTrack?: ElementRef<HTMLElement>;

  paused = false;
  reducedMotion = false;

  codeLines: SafeHtml[] = [];

  terminalLines: string[] = [];
  typed = '';

  private readonly terminalCommands = [
    'git push origin main',
    'kubectl apply -f deploy.yaml',
    'mvn spring-boot:run'
  ];
  private typedLength = 0;
  private commandIndex = 0;
  private terminalTimer?: number;

  private observer?: IntersectionObserver;
  private visible = true;
  private scrollTick = false;
  private scrollHandler?: () => void;

  constructor(private sanitizer: DomSanitizer, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.codeLines = this.buildCode().map(line => this.sanitizer.bypassSecurityTrustHtml(line));
    if (this.reducedMotion) {
      this.terminalLines = [...this.terminalCommands];
      this.commandIndex = this.terminalCommands.length;
    } else {
      this.typeNext();
    }
    if (!this.reducedMotion) {
      this.scrollHandler = () => this.onScroll();
      window.addEventListener('scroll', this.scrollHandler, { passive: true });
      this.onScroll();
    }
  }

  ngAfterViewInit(): void {
    if (!this.heroSection) {
      return;
    }
    this.observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          this.visible = entry.isIntersecting;
          this.applyPlayState();
        });
      },
      { threshold: 0 }
    );
    this.observer.observe(this.heroSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler);
    }
    if (this.terminalTimer !== undefined) {
      window.clearTimeout(this.terminalTimer);
    }
  }

  togglePause(): void {
    if (this.reducedMotion) {
      return;
    }
    this.paused = !this.paused;
    this.applyPlayState();
  }

  private applyPlayState(): void {
    if (!this.codeTrack) {
      return;
    }
    const running = !this.paused && this.visible && !this.reducedMotion;
    this.codeTrack.nativeElement.style.animationPlayState = running ? 'running' : 'paused';
  }

  private onScroll(): void {
    if (this.scrollTick || !this.heroSection) {
      return;
    }
    this.scrollTick = true;
    requestAnimationFrame(() => {
      this.scrollTick = false;
      const el = this.heroSection?.nativeElement;
      if (!el) {
        return;
      }
      const height = el.offsetHeight || 1;
      const progress = Math.min(Math.max(window.scrollY / height, 0), 1);
      el.style.setProperty('--hero-fade', (1 - progress).toFixed(3));
      el.style.setProperty('--hero-shift', `${(-20 * progress).toFixed(1)}px`);
    });
  }

  private esc(text: string): string {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  private typeNext(): void {
    if (this.commandIndex >= this.terminalCommands.length) {
      return;
    }
    const command = this.terminalCommands[this.commandIndex];
    if (this.typedLength < command.length) {
      this.typed += command[this.typedLength];
      this.typedLength++;
      this.terminalTimer = window.setTimeout(() => this.typeNext(), 45);
    } else {
      this.terminalLines.push(command);
      this.typed = '';
      this.typedLength = 0;
      this.commandIndex++;
      this.terminalTimer = window.setTimeout(() => this.typeNext(), 400);
    }
    this.cdr.markForCheck();
  }

  private buildCode(): string[] {
    const kw = (t: string) => `<span class="tok-kw">${t}</span>`;
    const ty = (t: string) => `<span class="tok-type">${t}</span>`;
    const st = (t: string) => `<span class="tok-str">"${t}"</span>`;
    const cm = (t: string) => `<span class="tok-cm">${t}</span>`;
    const me = (t: string) => `<span class="tok-me">${t}</span>`;
    const sp = (t: string) => this.esc(t);

    return [
      sp(''),
      sp(`${kw('public')} ${ty('class')} ${ty('Developer')} {`),
      sp(`    ${cm('// Chi sono, in una classe.')}`),
      sp(`    ${ty('String')} name = ${st('Daniel Checchia')};`),
      sp(`    ${ty('String')} role = ${st('Full Stack Developer')};`),
      sp(''),
      sp(`    ${ty('Skill')}[] skills = {`),
      sp(`        ${ty('Skill')}.${me('of')}(${st('Angular')}, ${st('frontend')}),`),
      sp(`        ${ty('Skill')}.${me('of')}(${st('Spring Boot')}, ${st('backend')}),`),
      sp(`        ${ty('Skill')}.${me('of')}(${st('Java')}, ${st('enterprise')}),`),
      sp(`        ${ty('Skill')}.${me('of')}(${st('TypeScript')}, ${st('frontend')}),`),
      sp(`        ${ty('Skill')}.${me('of')}(${st('SQL')}, ${st('database')}),`),
      sp(`        ${ty('Skill')}.${me('of')}(${st('AI')}, ${st('automation')})`),
      sp(`    };`),
      sp(''),
      sp(`    ${ty('Project')}[] projects = {`),
      sp(`        ${ty('Project')}.${me('of')}(${st('portfolio')}, ${st('web')}),`),
      sp(`        ${ty('Project')}.${me('of')}(${st('enterprise-app')}, ${st('full-stack')})`),
      sp(`    };`),
      sp(''),
      sp(`    ${ty('Deployment')} deploy = ${kw('new')} ${ty('Deployment')}();`),
      sp(`    deploy.${me('containerize')}(${st('docker')});`),
      sp(`    deploy.${me('orchestrate')}(${st('kubernetes')});`),
      sp(''),
      sp(`    ${kw('public')} ${ty('Developer')}() {`),
      sp(`        ${me('work')}();`),
      sp(`    }`),
      sp(''),
      sp(`    ${kw('private')} ${kw('void')} ${me('work')}() {`),
      sp(`        ${cm('// dall\'ideazione al deployment')}`),
      sp(`        ${me('design')}();`),
      sp(`        ${me('build')}();`),
      sp(`        ${me('expose')}();`),
      sp(`        ${me('deploy')}();`),
      sp(`    }`),
      sp(''),
      sp(`    ${kw('private')} ${kw('void')} ${me('expose')}() {`),
      sp(`        ${cm('// API REST per il frontend Angular')}`),
      sp(`        rest.${me('get')}(${st('/api/portfolio')});`),
      sp(`    }`),
      sp(''),
      sp(`    ${kw('public')} ${kw('static')} ${kw('void')} ${me('main')}(${ty('String')}[] args) {`),
      sp(`        ${ty('Developer')} dev = ${kw('new')} ${ty('Developer')}();`),
      sp(`        dev.${me('improve')}();`),
      sp(`    }`),
      sp(`}`)
    ];
  }
}