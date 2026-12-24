import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';
import { MotionService } from '../../core/motion';

export type GlyphKind =
  | 'angular'
  | 'typescript'
  | 'ngrx'
  | 'react'
  | 'flutter'
  | 'html5'
  | 'css'
  | 'json'
  | 'java'
  | 'spring'
  | 'rest'
  | 'micro'
  | 'websocket'
  | 'docker'
  | 'kubernetes'
  | 'gitlab'
  | 'argo'
  | 'gitops'
  | 'minio'
  | 'monitoring'
  | 'database'
  | 'hexagon'
  | 'ddd'
  | 'git'
  | 'agile'
  | 'doc'
  | 'deploy'
  | 'link';

export interface TechNode {
  label: string;
  desc: string;
  glyph: GlyphKind;
}

export interface TechCluster {
  id: string;
  title: string;
  tone: 'cyan' | 'violet' | 'accent';
  x: number;
  y: number;
  cols: number;
  chipW?: number;
  nodes: TechNode[];
}

const CHIP_H = 28;
const GAP = 8;
const PAD = 12;
const TITLE_H = 34;

@Component({
  selector: 'app-architecture',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './architecture.component.html',
  styleUrl: './architecture.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ArchitectureComponent {
  readonly motion: MotionService;
  active: TechNode | null = null;

  readonly clusters: TechCluster[] = [
    {
      id: 'frontend',
      title: 'Frontend Engineering',
      tone: 'cyan',
      x: 30,
      y: 60,
      cols: 2,
      nodes: [
        { label: 'Angular', desc: 'Framework frontend per applicazioni enterprise', glyph: 'angular' },
        { label: 'TypeScript', desc: 'Linguaggio delle applicazioni Angular e NgRx', glyph: 'typescript' },
        { label: 'NgRx', desc: 'Gestione dello stato reattivo', glyph: 'ngrx' },
        { label: 'React', desc: 'Libreria frontend per app enterprise', glyph: 'react' },
        { label: 'Flutter', desc: 'App mobile per Android e iOS', glyph: 'flutter' },
        { label: 'HTML5', desc: 'Struttura delle interfacce web', glyph: 'html5' },
        { label: 'CSS', desc: 'Stile e layout responsive', glyph: 'css' },
        { label: 'JSON Schema', desc: 'Configurazione dinamica di moduli e dati', glyph: 'json' }
      ]
    },
    {
      id: 'backend',
      title: 'Backend Engineering',
      tone: 'accent',
      x: 620,
      y: 60,
      cols: 2,
      chipW: 120,
      nodes: [
        { label: 'Java', desc: 'Linguaggio principale del backend', glyph: 'java' },
        { label: 'Spring Boot', desc: 'Framework per servizi enterprise', glyph: 'spring' },
        { label: 'REST API', desc: 'Esposizione dei servizi', glyph: 'rest' },
        { label: 'Microservizi', desc: 'Servizi indipendenti e scalabili', glyph: 'micro' },
        { label: 'WebSocket', desc: 'Comunicazioni in tempo reale', glyph: 'websocket' }
      ]
    },
    {
      id: 'devops',
      title: 'DevOps & Infrastructure',
      tone: 'violet',
      x: 560,
      y: 266,
      cols: 2,
      chipW: 160,
      nodes: [
        { label: 'Docker', desc: 'Containerizzazione degli ambienti', glyph: 'docker' },
        { label: 'Kubernetes', desc: 'Orchestrazione dei container', glyph: 'kubernetes' },
        { label: 'GitLab CI/CD', desc: 'Pipeline di integrazione continua', glyph: 'gitlab' },
        { label: 'ArgoCD', desc: 'Delivery continuo in modalita GitOps', glyph: 'argo' },
        { label: 'GitOps', desc: 'Infrastruttura dichiarativa e versionata', glyph: 'gitops' },
        { label: 'MinIO', desc: 'Object storage per gli ambienti', glyph: 'minio' },
        { label: 'Logging & Monitoring', desc: 'Presidio di logging e monitoraggio', glyph: 'monitoring' }
      ]
    },
    {
      id: 'database',
      title: 'Database & Data',
      tone: 'cyan',
      x: 30,
      y: 300,
      cols: 1,
      chipW: 160,
      nodes: [
        {
          label: 'Database relazionali',
          desc: 'Progettazione, normalizzazione, ottimizzazione delle query',
          glyph: 'database'
        }
      ]
    },
    {
      id: 'practices',
      title: 'Software Engineering Practices',
      tone: 'violet',
      x: 170,
      y: 478,
      cols: 3,
      chipW: 188,
      nodes: [
        { label: 'Architettura Esagonale', desc: 'Principio di progettazione dei servizi', glyph: 'hexagon' },
        { label: 'DDD', desc: 'Domain-Driven Design', glyph: 'ddd' },
        { label: 'Git', desc: 'Versionamento del codice', glyph: 'git' },
        { label: 'Metodologie Agile', desc: 'Organizzazione del lavoro in contesti enterprise', glyph: 'agile' },
        { label: 'Documentazione LLD', desc: 'Redazione di documenti di architettura Low Level Design', glyph: 'doc' },
        { label: 'Deployment', desc: 'Dallo sviluppo alla produzione', glyph: 'deploy' },
        { label: 'Integrazione tra servizi', desc: 'Messaggistica asincrona tra microservizi', glyph: 'link' }
      ]
    }
  ];

  constructor(motion: MotionService) {
    this.motion = motion;
  }

  chipW(c: TechCluster): number {
    return c.chipW ?? 112;
  }

  rows(c: TechCluster): number {
    return Math.ceil(c.nodes.length / c.cols);
  }

  clusterW(c: TechCluster): number {
    return PAD * 2 + c.cols * this.chipW(c) + (c.cols - 1) * GAP;
  }

  clusterH(c: TechCluster): number {
    return TITLE_H + this.rows(c) * CHIP_H + (this.rows(c) - 1) * GAP + PAD;
  }

  chipX(c: TechCluster, i: number): number {
    return PAD + (i % c.cols) * (this.chipW(c) + GAP);
  }

  chipY(c: TechCluster, i: number): number {
    return TITLE_H + Math.floor(i / c.cols) * (CHIP_H + GAP);
  }
}