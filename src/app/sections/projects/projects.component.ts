import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { PROJECTS } from '../../core/portfolio-data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {
  readonly projects = PROJECTS;
  readonly active = signal(0);

  prev(): void {
    this.goTo(this.active() - 1);
  }

  next(): void {
    this.goTo(this.active() + 1);
  }

  goTo(index: number): void {
    this.active.set(Math.min(Math.max(index, 0), this.projects.length - 1));
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.next();
    }
  }

  private pointerStartX: number | null = null;

  onPointerDown(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') {
      this.pointerStartX = event.clientX;
    }
  }

  onPointerUp(event: PointerEvent): void {
    if (this.pointerStartX === null) {
      return;
    }
    const delta = event.clientX - this.pointerStartX;
    this.pointerStartX = null;
    if (Math.abs(delta) < 40) {
      return;
    }
    if (delta > 0) {
      this.prev();
    } else {
      this.next();
    }
  }

  onPointerCancel(): void {
    this.pointerStartX = null;
  }
}