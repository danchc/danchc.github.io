import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';
import { SKILL_GROUPS } from '../../core/portfolio-data';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {
  groups = SKILL_GROUPS;

  // Front-End and Back-End get wider panels to vary the grid rhythm.
  span(category: string): number {
    return category === 'Front-End' || category === 'Back-End' ? 3 : 2;
  }

  glyph(category: string): string {
    switch (category) {
      case 'Front-End':
        return 'M3 4h18v11H3z M8 20h8 M12 15v5';
      case 'Back-End':
        return 'M4 4h16v6H4z M4 14h16v6H4z M7 7h.01 M7 17h.01';
      case 'DevOps & Cloud':
        return 'M7 18a4 4 0 1 1 .6-7.96A5 5 0 0 1 17.3 9.5 4.25 4.25 0 0 1 17 18z';
      case 'AI':
        return 'M9 9h6v6H9z M12 3v3 M12 18v3 M3 12h3 M18 12h3 M6 6l2 2 M16 16l2 2 M18 6l-2 2 M8 16l-2 2';
      case 'Sicurezza':
        return 'M12 3l7 3v5c0 5-3.2 8.2-7 10-3.8-1.8-7-5-7-10V6z';
      case 'Architettura':
        return 'M4 20h16 M6 20v-9l6-5 6 5v9 M10 20v-5h4v5';
      default:
        return 'M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.8 2.8-2.4-2.4z';
    }
  }
}