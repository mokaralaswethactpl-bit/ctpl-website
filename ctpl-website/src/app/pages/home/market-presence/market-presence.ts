import {
  Component, AfterViewInit, OnDestroy,
  ElementRef, ViewChild, NgZone,
  signal, inject, PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

type Destination = [string, number, number];

interface GridLine {
  points: number[][];
  element: SVGPathElement;
}

interface CountryLabel {
  rect: SVGRectElement;
  text: SVGTextElement;
  dot: SVGCircleElement;
}

@Component({
  selector: 'app-market-presence',
  standalone: true,
  imports: [],
  templateUrl: './market-presence.html',
  styleUrl: './market-presence.scss'
})
export class MarketPresenceComponent implements AfterViewInit, OnDestroy {

  private readonly zone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);

  readonly stateCount = signal(20);
  readonly countryCount = signal(5);
  readonly paused = signal(false);
  readonly reducedMotion = signal(false);

  @ViewChild('section', { static: true })
  private section!: ElementRef<HTMLElement>;

  @ViewChild('geography', { static: true })
  private geography!: ElementRef<SVGGElement>;

  @ViewChild('roadMarkers', { static: true })
  private roadMarkers!: ElementRef<SVGGElement>;

  @ViewChild('countryLabels', { static: true })
  private countryLabels!: ElementRef<SVGGElement>;

  @ViewChild('popup', { static: true })
  private popup!: ElementRef<SVGGElement>;

  @ViewChild('stateName', { static: true })
  private stateName!: ElementRef<SVGTextElement>;

  @ViewChild('truck', { static: true })
  private truck!: ElementRef<SVGGElement>;

  @ViewChild('plane', { static: true })
  private plane!: ElementRef<SVGGElement>;

  @ViewChild('flightTrail', { static: true })
  private flightTrail!: ElementRef<SVGCircleElement>;

  private readonly ns = 'http://www.w3.org/2000/svg';
  private readonly rad = Math.PI / 180;
  private readonly stateDuration = 2200;
  private readonly flightDuration = 22000;

  private frame: number | null = null;
  private observer: IntersectionObserver | null = null;
  private media: MediaQueryList | null = null;

  private elapsed = 0;
  private last = 0;
  private visible = false;
  private destroyed = false;
  private counterDone = false;

  private roadDots: SVGCircleElement[] = [];
  private labels: CountryLabel[] = [];
  private landPaths: SVGPathElement[] = [];
  private gridLines: GridLine[] = [];

  // Illustrative state list. Verify before production.
  private readonly states: Destination[] = [
    ['Telangana', 17.4, 78.5],
    ['Andhra Pradesh', 16.5, 80.6],
    ['Tamil Nadu', 13.1, 80.3],
    ['Kerala', 8.5, 77],
    ['Karnataka', 13, 77.6],
    ['Goa', 15.5, 73.8],
    ['Maharashtra', 19.1, 72.9],
    ['Gujarat', 23, 72.6],
    ['Rajasthan', 26.9, 75.8],
    ['Haryana', 29, 76],
    ['Punjab', 31, 75],
    ['Himachal Pradesh', 31.1, 77.2],
    ['Uttarakhand', 30.3, 78],
    ['Uttar Pradesh', 26.8, 80.9],
    ['Madhya Pradesh', 23.3, 77.4],
    ['Chhattisgarh', 21.3, 81.6],
    ['Odisha', 20.3, 85.8],
    ['West Bengal', 22.6, 88.4],
    ['Bihar', 25.6, 85.1],
    ['Assam', 26.1, 91.7]
  ];

  private readonly countries = [
    'Europe', 'Dubai', 'Africa', 'Singapore', 'Malaysia'
  ];

  // Simplified decorative globe coordinates.
  private readonly land: number[][][] = [
    [
      [-11,36],[0,45],[15,55],[30,70],[60,74],
      [100,77],[145,60],[170,65],[178,50],[145,35],
      [120,22],[105,10],[99,20],[90,24],[83,20],
      [78,8],[72,20],[68,24],[58,25],[45,29],
      [35,35],[20,40],[-11,36]
    ],
    [
      [-17,15],[-10,32],[10,36],[32,30],[43,12],
      [50,10],[39,-15],[27,-35],[17,-34],[0,-5],[-17,15]
    ],
    [
      [113,-22],[115,-35],[140,-39],[153,-27],
      [145,-12],[130,-13],[113,-22]
    ],
    [
      [68,24],[74,31],[77,35],[80,30],[88,27],
      [94,27],[96,24],[89,22],[85,20],[81,15],
      [77,8],[73,17],[68,24]
    ],
    [
      [-168,65],[-145,70],[-105,72],[-75,57],
      [-52,48],[-66,43],[-80,25],[-97,19],
      [-112,30],[-125,49],[-168,65]
    ],
    [
      [-81,12],[-65,10],[-49,2],[-35,-7],
      [-50,-25],[-65,-55],[-75,-43],[-80,-15],[-81,12]
    ],
    [
      [79.8,9.8],[81.5,8.5],[81.9,6.5],
      [80.1,5.9],[79.8,9.8]
    ]
  ];

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.zone.runOutsideAngular(() => {
      this.media = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      );

      this.zone.run(() => {
        this.reducedMotion.set(this.media!.matches);
      });

      this.media.addEventListener('change', this.motionChange);
      document.addEventListener('visibilitychange', this.sync);

      this.createGeography();
      this.createMarkers();
      this.createLabels();
      this.render();

      if (typeof IntersectionObserver !== 'undefined') {
        this.observer = new IntersectionObserver(entries => {
          this.visible = entries.some(e => e.isIntersecting);
          this.sync();
        }, { threshold: .1 });

        this.observer.observe(this.section.nativeElement);
      } else {
        this.visible = true;
        this.sync();
      }
    });
  }

  private svg<K extends keyof SVGElementTagNameMap>(
    tag: K,
    attrs: Record<string, string | number>,
    parent: SVGElement
  ): SVGElementTagNameMap[K] {
    const el = document.createElementNS(
      this.ns, tag
    ) as SVGElementTagNameMap[K];

    Object.entries(attrs).forEach(([k, v]) =>
      el.setAttribute(k, String(v))
    );

    parent.appendChild(el);
    return el;
  }

  private createGeography(): void {
    const parent = this.geography.nativeElement;

    this.landPaths = this.land.map((_, i) =>
      this.svg('path', {
        fill: i === 3 ? '#ab84de' : '#c5afe8',
        stroke: '#f1e9ff',
        'stroke-width': .8
      }, parent)
    );

    const addGrid = (points: number[][]) => {
      this.gridLines.push({
        points,
        element: this.svg('path', {
          fill: 'none',
          stroke: '#f5eeff',
          'stroke-width': .65
        }, parent)
      });
    };

    for (let lat = -60; lat <= 60; lat += 20) {
      addGrid(Array.from(
        { length: 91 }, (_, i) => [-180 + i * 4, lat]
      ));
    }

    for (let lon = -180; lon < 180; lon += 20) {
      addGrid(Array.from(
        { length: 46 }, (_, i) => [lon, -90 + i * 4]
      ));
    }
  }

  private orbit(progress: number, radius: number) {
    const a = progress * Math.PI * 2 - Math.PI / 2;
    return {
      a,
      x: 200 + radius * Math.cos(a),
      y: 200 + radius * Math.sin(a)
    };
  }

  private createMarkers(): void {
    this.roadDots = this.states.map((_, i) => {
      const p = this.orbit(i / this.states.length, 133);

      return this.svg('circle', {
        cx: p.x, cy: p.y, r: 3.2,
        fill: '#baa6d7', stroke: '#fff',
        'stroke-width': .8
      }, this.roadMarkers.nativeElement);
    });
  }

  private createLabels(): void {
    this.labels = this.countries.map((name, i) => {
      const p = this.orbit(i / this.countries.length, 177);
      const l = this.orbit(i / this.countries.length, 198);
      const g = this.svg('g', {}, this.countryLabels.nativeElement);

      this.svg('line', {
        x1: p.x, y1: p.y, x2: l.x, y2: l.y,
        stroke: '#b99a60', 'stroke-width': .9
      }, g);

      const dot = this.svg('circle', {
        cx: p.x, cy: p.y, r: 4,
        fill: '#c7a46a', stroke: '#fff'
      }, g);

      const w = name.length * 6.4 + 21;

      const rect = this.svg('rect', {
        x: l.x - w / 2, y: l.y - 11,
        width: w, height: 23, rx: 5,
        fill: '#fffaf0', stroke: '#d7bd83'
      }, g);

      const text = this.svg('text', {
        x: l.x, y: l.y + 4,
        fill: '#87601e',
        'font-size': 11,
        'font-weight': 700,
        'text-anchor': 'middle'
      }, g);

      text.textContent = name;
      return { rect, text, dot };
    });
  }

  private project(lon: number, lat: number, cl: number, ct: number) {
    const p = lat * this.rad;
    const l = (lon - cl) * this.rad;
    const c = ct * this.rad;

    return {
      x: 200 + 110 * Math.cos(p) * Math.sin(l),
      y: 200 - 110 * (
        Math.cos(c) * Math.sin(p) -
        Math.sin(c) * Math.cos(p) * Math.cos(l)
      ),
      z: Math.sin(c) * Math.sin(p) +
        Math.cos(c) * Math.cos(p) * Math.cos(l)
    };
  }

  private drawGlobe(lon: number, lat: number): void {
    this.landPaths.forEach((el, i) => {
      const pts = this.land[i].map(([x, y]) =>
        this.project(x, y, lon, lat)
      );

      if (!pts.some(p => p.z > 0)) {
        el.setAttribute('d', '');
        return;
      }

      const d = pts.map((p, j) => {
        let { x, y } = p;

        if (p.z < 0) {
          const h = Math.hypot(x - 200, y - 200) || 1;
          x = 200 + (x - 200) * 110 / h;
          y = 200 + (y - 200) * 110 / h;
        }

        return `${j ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ');

      el.setAttribute('d', d + 'Z');
    });

    this.gridLines.forEach(g => {
      let d = '';
      let pen = false;

      g.points.forEach(([x, y]) => {
        const p = this.project(x, y, lon, lat);

        if (p.z >= 0) {
          d += `${pen ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)} `;
          pen = true;
        } else {
          pen = false;
        }
      });

      g.element.setAttribute('d', d);
    });
  }

  private move(el: SVGGElement, progress: number, radius: number): void {
    const p = this.orbit(progress, radius);

    el.setAttribute('transform',
      `translate(${p.x} ${p.y}) rotate(${p.a / this.rad + 90})`
    );
  }

  private render(): void {
    const total = this.states.length * this.stateDuration;
    const time = this.elapsed % total;

    const index = Math.floor(time / this.stateDuration);
    const phase = (time % this.stateDuration) / this.stateDuration;

    const current = this.states[index];
    const previous = this.states[
      (index + this.states.length - 1) % this.states.length
    ];

    const t = this.reducedMotion() ? 1 : Math.min(1, phase / .4);
    const ease = t * t * (3 - 2 * t);

    const lon = previous[2] + (current[2] - previous[2]) * ease;
    const lat = previous[1] + (current[1] - previous[1]) * ease;

    this.drawGlobe(lon, lat);

    const p = this.project(current[2], current[1], lon, lat);

    this.popup.nativeElement.setAttribute(
      'transform', `translate(${p.x - 200} ${p.y - 200})`
    );

    this.popup.nativeElement.style.opacity =
      String(this.reducedMotion() ? 1 : Math.min(1, t * 2));

    this.stateName.nativeElement.textContent = current[0];

    const truckProgress = time / total;
    const flightProgress =
      (this.elapsed % this.flightDuration) / this.flightDuration;

    this.move(this.truck.nativeElement, truckProgress, 133);
    this.move(this.plane.nativeElement, flightProgress, 177);

    this.flightTrail.nativeElement.setAttribute(
      'transform', `rotate(${flightProgress * 360 - 122} 200 200)`
    );

    this.roadDots.forEach((dot, i) => {
      dot.setAttribute('fill', i === index ? '#7c3aed' : '#baa6d7');
      dot.setAttribute('r', i === index ? '4.5' : '3.2');
    });

    this.labels.forEach((label, i) => {
      const distance =
        (flightProgress - i / this.countries.length + 1) % 1;

      const active = distance < .075 || distance > .985;

      label.rect.setAttribute('fill', active ? '#f8d98c' : '#fffaf0');
      label.rect.setAttribute('stroke', active ? '#b88c36' : '#d7bd83');
      label.text.setAttribute('fill', active ? '#66430f' : '#87601e');
      label.dot.setAttribute('fill', active ? '#c99531' : '#c7a46a');
      label.dot.style.filter =
        active ? 'drop-shadow(0 0 5px #d2a748)' : '';
    });
  }

  private tick = (now: number): void => {
    if (this.destroyed) return;

    if (this.last) {
      this.elapsed += Math.min(now - this.last, 70);
    }

    this.last = now;
    this.render();

    if (!this.counterDone) {
      const p = Math.min(1, this.elapsed / 1400);
      const e = 1 - Math.pow(1 - p, 3);

      this.zone.run(() => {
        this.stateCount.set(Math.floor(20 * e));
        this.countryCount.set(Math.floor(5 * e));
      });

      if (p >= 1) this.counterDone = true;
    }

    this.frame = requestAnimationFrame(this.tick);
  };

  private stop(): void {
    if (this.frame !== null) {
      cancelAnimationFrame(this.frame);
      this.frame = null;
    }

    this.last = 0;
  }

  private sync = (): void => {
    if (this.destroyed) return;

    const active = this.visible &&
      !document.hidden &&
      !this.paused() &&
      !this.reducedMotion();

    this.section.nativeElement.classList.toggle('is-paused', !active);

    if (!active) {
      this.stop();
    } else if (this.frame === null) {
      this.last = 0;
      this.frame = requestAnimationFrame(this.tick);
    }
  };

  private motionChange = (event: MediaQueryListEvent): void => {
    this.zone.run(() => {
      this.reducedMotion.set(event.matches);

      if (event.matches) {
        this.stateCount.set(20);
        this.countryCount.set(5);
        this.counterDone = true;
      }
    });

    this.render();
    this.sync();
  };

  toggleMotion(): void {
    if (this.reducedMotion()) return;

    this.paused.update(value => !value);

    if (this.paused()) {
      this.stateCount.set(20);
      this.countryCount.set(5);
      this.counterDone = true;
    }

    this.zone.runOutsideAngular(this.sync);
  }

  ngOnDestroy(): void {
    this.destroyed = true;

    if (!isPlatformBrowser(this.platformId)) return;

    this.stop();
    this.observer?.disconnect();
    this.media?.removeEventListener('change', this.motionChange);
    document.removeEventListener('visibilitychange', this.sync);
  }
}