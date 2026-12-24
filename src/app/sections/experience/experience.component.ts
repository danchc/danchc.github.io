import { ChangeDetectionStrategy, Component } from '@angular/core';

import { EXPERIENCE } from '../../core/portfolio-data';
import { RevealDirective } from '../../core/reveal.directive';

const WORK_MODES = new Set(['ibrida', 'in sede', 'remoto', 'full remote', 'onsite', 'on-site']);

@Component({
  standalone: true,
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective]
})
export class ExperienceComponent {
  readonly entries = EXPERIENCE;

  isWorkMode(location: string): boolean {
    return WORK_MODES.has(location.trim().toLowerCase());
  }
}