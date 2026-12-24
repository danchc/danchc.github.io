import { Injectable, NgZone } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MotionService {
  reducedMotion = false;

  constructor(private zone: NgZone) {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = mq.matches;
    mq.addEventListener('change', e => this.zone.run(() => (this.reducedMotion = e.matches)));
  }
}