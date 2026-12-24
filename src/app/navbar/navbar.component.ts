import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  ViewEncapsulation,
  afterNextRender
} from '@angular/core';

interface NavSection {
  id: string;
  label: string;
  iconPaths: string[];
}

@Component({
  standalone: false,
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class NavbarComponent implements OnDestroy {
  @ViewChild('hamburgerBtn') hamburgerBtn?: ElementRef<HTMLButtonElement>;

  sections: NavSection[] = [
    {
      id: 'about',
      label: 'Chi sono',
      iconPaths: [
        'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2',
        'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0'
      ]
    },
    {
      id: 'esperienza',
      label: 'Esperienza',
      iconPaths: [
        'M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z',
        'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16',
        'M2 11h20'
      ]
    },
    {
      id: 'certificazioni',
      label: 'Certificazioni',
      iconPaths: [
        'M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z',
        'M8.21 13.89 7 23l5-3 5 3-1.21-9.12'
      ]
    },
    {
      id: 'progetti',
      label: 'Progetti',
      iconPaths: ['M16 18l6-6-6-6', 'M8 6l-6 6 6 6']
    },
    {
      id: 'contatti',
      label: 'Contatti',
      iconPaths: [
        'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
        'M22 6l-10 7L2 6'
      ]
    }
  ];

  activeId = 'about';
  drawerOpen = false;

  private observer?: IntersectionObserver;
  private visibility = new Map<string, number>();

  constructor(private cdr: ChangeDetectorRef) {
    // Sections live in sibling components: observe only after the first render.
    afterNextRender(() => this.setupObserver());
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  get lensIndex(): number {
    const index = this.sections.findIndex(s => s.id === this.activeId);
    return index === -1 ? 0 : index;
  }

  isActive(id: string): boolean {
    return this.activeId === id;
  }

  onNavClick(section: NavSection): void {
    this.activeId = section.id;
    this.cdr.markForCheck();
    this.closeDrawer();
  }

  openDrawer(): void {
    this.drawerOpen = true;
  }

  closeDrawer(): void {
    this.drawerOpen = false;
    this.hamburgerBtn?.nativeElement.focus();
  }

  onDrawerKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.drawerOpen) {
      this.closeDrawer();
    }
  }

  private setupObserver(): void {
    this.observer = new IntersectionObserver(
      entries => this.onIntersect(entries),
      // Active band: a section is active while it covers the middle of the viewport.
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    this.sections.forEach(section => {
      const el = document.getElementById(section.id);
      if (el) {
        this.observer!.observe(el);
      }
    });
  }

  private onIntersect(entries: IntersectionObserverEntry[]): void {
    entries.forEach(entry => {
      const ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
      if (ratio > 0) {
        this.visibility.set(entry.target.id, ratio);
      } else {
        this.visibility.delete(entry.target.id);
      }
    });
    let best: string | null = null;
    let bestRatio = 0;
    // Document order iteration: strict > keeps the earliest section on ties.
    for (const section of this.sections) {
      const ratio = this.visibility.get(section.id) ?? 0;
      if (ratio > bestRatio) {
        bestRatio = ratio;
        best = section.id;
      }
    }
    if (best && best !== this.activeId) {
      this.activeId = best;
      this.cdr.markForCheck();
    }
  }
}