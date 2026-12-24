import { ChangeDetectionStrategy, Component } from '@angular/core';

import { CERTIFICATIONS } from '../../core/portfolio-data';
import { RevealDirective } from '../../core/reveal.directive';

@Component({
  standalone: true,
  selector: 'app-certifications',
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective]
})
export class CertificationsComponent {
  readonly certifications = CERTIFICATIONS;

  // Map issuer to logo URL (placeholder for now)
  getIssuerLogo(issuer: string): string {
    const logos: Record<string, string> = {
      'The Linux Foundation': 'assets/logos/linux-foundation.svg',
      'ITConsulting': 'assets/logos/itconsulting.svg',
      'Cisco Networking Academy': 'assets/logos/cisco.svg'
    };
    return logos[issuer] || '';
  }
}