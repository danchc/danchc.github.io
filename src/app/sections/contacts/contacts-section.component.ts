import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACTS } from '../../core/portfolio-data';

@Component({
  selector: 'app-contacts-section',
  standalone: true,
  imports: [],
  templateUrl: './contacts-section.component.html',
  styleUrl: './contacts-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactsSectionComponent {
  readonly linkedin = CONTACTS.linkedin;
  readonly github = CONTACTS.github;
}