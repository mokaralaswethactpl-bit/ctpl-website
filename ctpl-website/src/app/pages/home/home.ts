import {
  Component,
  ElementRef,
  ViewChild,
  NgZone,
  inject,
  AfterViewInit,
  OnDestroy,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { products, services } from '../../content';

import { RevealDirective } from '../../reveal.directive';

import {
  ProductSlideshowComponent
} from './product-slideshow/product-slideshow';


// ======================================================
// HOME COMPONENT CONFIGURATION
// ======================================================

@Component({
  selector: 'app-home',

  standalone: true,

  imports: [
    RouterLink,
    RevealDirective,
    ProductSlideshowComponent
  ],

  templateUrl: './home.html',

  styleUrl: './home.scss'
})

export class HomeComponent implements AfterViewInit, OnDestroy {

  // ====================================================
  // 01. PRODUCT PAGE NAVIGATION
  // ====================================================

  readonly productRoutes: Record<string, string> = {

    'motoreye-efrt': '/products/motoreye',

    'limits-epi': '/products/limits',

    'ais-140-is16833': '/products/ais',

    'embedded-esim': '/products/e-sim',

    'tranogo-4g': '/products/TRANOGO-4G'

  };


  getProductRoute(slug: string): string {

    return this.productRoutes[slug] ?? '/page/' + slug;

  }


  // ====================================================
  // 02. SERVICE PAGE NAVIGATION
  // ====================================================

  readonly serviceRoutes: Record<string, string> = {

    'trano': '/services/trano',

    'tranopro': '/services/trano-pro',

    'ctpl-erp': '/services/erp',

    'mis-convertz': '/services/mis',

    'unified-management-system': '/services/ums',

    'ctpl-dialer': '/services/dialer',

    'vltd': '/services/vltd',

    'sld-services': '/services/sld',

    'trano-pro': '/services/trano-pro',

    'erp': '/services/erp',

    'mis': '/services/mis',

    'ums': '/services/ums',

    'dialer': '/services/dialer',

    'sld': '/services/sld'

  };


  getServiceRoute(slug: string): string {

    return this.serviceRoutes[slug] ?? '/page/' + slug;

  }


  // ====================================================
  // 03. PRODUCT AND SERVICE DATA
  // ====================================================

  readonly products = products;

  readonly services = services;


  // ====================================================
  // 04. INTERACTIVE GRID
  // ====================================================

  readonly gridCells = Array.from(
    { length: 600 },
    (_, i) => i
  );


  // ====================================================
  // 05. EXPERIENCE COUNTER
  // ====================================================

  readonly experience = signal(1);

  private readonly totalExperience = 18;

  private readonly counterInterval = 90;

  private experienceObserver?: IntersectionObserver;

  private experienceTimer?: ReturnType<typeof setInterval>;

  private experienceAnimated = false;


  // ====================================================
  // 06. BSE TYPEWRITER ANIMATION
  // ====================================================

  readonly bseFullText = 'BSE Public SME Listed Company';

  readonly bseTypedText = signal('');

  readonly bseTypingActive = signal(false);

  private readonly bseTypingSpeed = 45;

  private bseTypingTimer?: ReturnType<typeof setInterval>;

  private bseAnimationStarted = false;

  private destroyed = false;


  // ====================================================
  // 07. EXPLORE CTPL
  // ====================================================

  readonly pathways = [

    {
      no: '01',

      slug: 'corporate-information',

      name: 'Investor relations',

      desc:
        'Corporate information, governance, reports and disclosures.'
    },

    {
      no: '02',

      slug: 'dealer-enquiry',

      name: 'Dealer centre',

      desc:
        'Enquiries, VLTD validity, service centres and approvals.'
    },

    {
      no: '03',

      slug: 'customer-centre',

      name: 'Customer centre',

      desc:
        'Support resources and assistance for CTPL customers.'
    }

  ];


  // ====================================================
  // 08. START EXPERIENCE COUNTER
  // ====================================================

  startExperienceCounter(): void {

    if (
      this.experienceAnimated ||
      this.destroyed ||
      typeof window === 'undefined'
    ) {
      return;
    }

    this.experienceAnimated = true;

    this.experience.set(1);

    this.experienceTimer = setInterval(() => {

      this.experience.update(value =>
        Math.min(value + 1, this.totalExperience)
      );

      if (this.experience() >= this.totalExperience) {

        this.stopExperienceCounter();

      }

    }, this.counterInterval);

  }


  // ====================================================
  // 09. STOP EXPERIENCE COUNTER
  // ====================================================

  private stopExperienceCounter(): void {

    if (this.experienceTimer !== undefined) {

      clearInterval(this.experienceTimer);

      this.experienceTimer = undefined;

    }

  }


  // ====================================================
  // 10. START BSE TYPEWRITER
  // ====================================================

  private startBseTypewriter(): void {

    if (
      this.bseAnimationStarted ||
      this.destroyed
    ) {
      return;
    }

    this.bseAnimationStarted = true;

    this.bseTypedText.set('');

    this.bseTypingActive.set(true);

    let currentIndex = 0;

    this.bseTypingTimer = setInterval(() => {

      if (this.destroyed) {

        this.stopBseTypewriter();

        return;

      }

      currentIndex++;

      this.bseTypedText.set(
        this.bseFullText.slice(0, currentIndex)
      );

      if (currentIndex >= this.bseFullText.length) {

        this.bseTypedText.set(this.bseFullText);

        this.stopBseTypewriter();

      }

    }, this.bseTypingSpeed);

  }


  // ====================================================
  // 11. STOP BSE TYPEWRITER
  // ====================================================

  private stopBseTypewriter(): void {

    if (this.bseTypingTimer !== undefined) {

      clearInterval(this.bseTypingTimer);

      this.bseTypingTimer = undefined;

    }

    this.bseTypingActive.set(false);

  }


  // ====================================================
  // 12. STATIC EXPERIENCE FALLBACK
  // ====================================================

  private showFinalRecognition(): void {

    this.stopExperienceCounter();

    this.stopBseTypewriter();

    this.experience.set(this.totalExperience);

    this.bseTypedText.set(this.bseFullText);

    this.experienceAnimated = true;

    this.bseAnimationStarted = true;

  }


  /* ====================================================
     13. CTPL MARKET PRESENCE

     TITANIUM GLASS — TWIN PLATFORMS

     Dynamic City Buildings
     Automatic States Slider
     Automatic Countries Slider
     Straight Moving CTPL Truck
     Independent Aircraft Animation
     Golden Flight Trail
  ==================================================== */

  @ViewChild('marketPresence', { static: false })
  private marketPresenceRef?: ElementRef<HTMLElement>;

  private readonly hostElement =
    inject<ElementRef<HTMLElement>>(ElementRef);

  private readonly marketZone = inject(NgZone);


  // ====================================================
  // 14. MARKET PRESENCE ANIMATION VARIABLES
  // ====================================================

  private marketFrame: number | null = null;

  private marketObserver?: IntersectionObserver;

  private marketRoot?: HTMLElement;

  private marketEvents?: AbortController;

  private marketRunning = false;

  private marketElapsed = 0;

  private marketLastTime: number | null = null;

  private marketReducedMotion = false;


  // ====================================================
  // 15. ANIMATION DURATIONS
  // ====================================================

  // State slider changes every 3 seconds

  private readonly marketStateDuration = 3000;

  // Country slider changes every 4 seconds

  private readonly marketCountryDuration = 4000;

  // Complete straight truck journey

  private readonly marketTruckDuration = 6000;

  // Complete aircraft orbit

  private readonly marketFlightDuration = 20000;


  // ====================================================
  // 16. INTERNATIONAL FLIGHT ORBIT CONFIGURATION
  // ====================================================

  private readonly marketCenterX = 230;

  private readonly marketCenterY = 112;

  private readonly marketFlightRadiusX = 184;

  private readonly marketFlightRadiusY = 55;

  private readonly marketTau = Math.PI * 2;


  // ====================================================
  // 17. DOMESTIC STATES AND UNION TERRITORIES
  // ====================================================

  readonly marketStates: readonly string[] = [

    'Andhra Pradesh',

    'Telangana',

    'Tamil Nadu',

    'Kerala',

    'Karnataka',

    'Maharashtra',

    'Gujarat',

    'Rajasthan',

    'Madhya Pradesh',

    'Uttar Pradesh',

    'Haryana',

    'Punjab',

    'Chandigarh',

    'Himachal Pradesh',

    'Jammu & Kashmir',

    'Uttarakhand',

    'Bihar',

    'West Bengal',

    'Assam',

    'Odisha'

  ];


  // ====================================================
  // 18. INTERNATIONAL DESTINATIONS
  // ====================================================

  readonly marketCountries: readonly string[] = [

    'Europe',

    'Dubai',

    'Africa',

    'Singapore',

    'Malaysia'

  ];


  // ====================================================
  // 19. STATE SPECIFIC CITY CONFIGURATIONS
  // ====================================================

  private readonly marketCities: ReadonlyArray<{
    type: string;
    heights: readonly number[];
  }> = [

    // Andhra Pradesh
    {
      type: 'coastal',
      heights: [40, 57, 35, 65, 44, 51, 30]
    },

    // Telangana
    {
      type: 'technology',
      heights: [49, 81, 64, 90, 72, 47, 61]
    },

    // Tamil Nadu
    {
      type: 'industrial',
      heights: [35, 45, 69, 40, 32, 57, 42]
    },

    // Kerala
    {
      type: 'coastal',
      heights: [31, 48, 29, 59, 35, 46, 33]
    },

    // Karnataka
    {
      type: 'technology',
      heights: [62, 45, 88, 72, 52, 79, 43]
    },

    // Maharashtra
    {
      type: 'metro',
      heights: [72, 95, 62, 103, 84, 67, 91]
    },

    // Gujarat
    {
      type: 'industrial',
      heights: [43, 31, 56, 39, 74, 35, 49]
    },

    // Rajasthan
    {
      type: 'heritage',
      heights: [43, 58, 36, 75, 47, 36, 52]
    },

    // Madhya Pradesh
    {
      type: 'urban',
      heights: [35, 54, 67, 42, 60, 36, 45]
    },

    // Uttar Pradesh
    {
      type: 'heritage',
      heights: [52, 35, 72, 49, 59, 37, 62]
    },

    // Haryana
    {
      type: 'technology',
      heights: [58, 81, 46, 89, 65, 75, 41]
    },

    // Punjab
    {
      type: 'urban',
      heights: [35, 53, 39, 61, 44, 35, 50]
    },

    // Chandigarh
    {
      type: 'urban',
      heights: [48, 44, 62, 51, 66, 49, 58]
    },

    // Himachal Pradesh
    {
      type: 'hills',
      heights: [28, 38, 45, 30, 43, 36, 28]
    },

    // Jammu & Kashmir
    {
      type: 'hills',
      heights: [40, 28, 54, 36, 31, 49, 35]
    },

    // Uttarakhand
    {
      type: 'hills',
      heights: [35, 42, 30, 50, 39, 32, 44]
    },

    // Bihar
    {
      type: 'urban',
      heights: [38, 49, 37, 61, 46, 55, 33]
    },

    // West Bengal
    {
      type: 'heritage',
      heights: [55, 71, 43, 82, 64, 41, 60]
    },

    // Assam
    {
      type: 'hills',
      heights: [34, 45, 38, 52, 40, 29, 37]
    },

    // Odisha
    {
      type: 'coastal',
      heights: [45, 62, 35, 54, 41, 67, 38]
    }

  ];


  // ====================================================
  // 20. CITY COLOUR PALETTES
  // ====================================================

  private readonly marketCityPalettes:
    Record<string, readonly [string, string, string]> = {

      technology: [
        '#D4C0F2',
        '#9777C8',
        '#F8F2FF'
      ],

      metro: [
        '#C9B1ED',
        '#8763BD',
        '#F1E5FF'
      ],

      industrial: [
        '#D8CCE9',
        '#A28BBF',
        '#FAF6FF'
      ],

      heritage: [
        '#E6D4C9',
        '#B799B4',
        '#FFF5E7'
      ],

      coastal: [
        '#D7D9EF',
        '#A6A5CE',
        '#F5F4FF'
      ],

      hills: [
        '#DDD5EB',
        '#A38FBC',
        '#FAF5FF'
      ],

      urban: [
        '#DFD1EF',
        '#AD94D2',
        '#FFFFFF'
      ]

    };


  // ====================================================
  // 21. CREATE SVG ELEMENT
  // ====================================================

  private createMarketSvgElement<
    K extends keyof SVGElementTagNameMap
  >(
    tag: K,
    attributes: Record<string, string | number>
  ): SVGElementTagNameMap[K] {

    const element = document.createElementNS(
      'http://www.w3.org/2000/svg',
      tag
    );

    Object.entries(attributes).forEach(
      ([key, value]) => {

        element.setAttribute(key, String(value));

      }
    );

    return element;

  }


  // ====================================================
  // 22. NORMALIZE SLIDER INDEX
  // ====================================================

  private normalizeMarketIndex(
    index: number,
    total: number
  ): number {

    return ((index % total) + total) % total;

  }


  // ====================================================
  // 23. CALCULATE ORBIT ANGLE
  // ====================================================

  private getMarketAngle(
    position: number,
    total: number
  ): number {

    return (
      -Math.PI / 2 +
      position * this.marketTau / total
    );

  }


  // ====================================================
  // 24. CALCULATE ELLIPTICAL AIRCRAFT POSITION
  // ====================================================

  private getMarketFlightPoint(
    angle: number
  ): { x: number; y: number } {

    return {

      x:
        this.marketCenterX +
        this.marketFlightRadiusX * Math.cos(angle),

      y:
        this.marketCenterY +
        this.marketFlightRadiusY * Math.sin(angle)

    };

  }


  // ====================================================
  // 25. GENERATE STATE SPECIFIC CITY BUILDINGS
  // ====================================================

  private buildMarketCity(
    layer: SVGGElement,
    index: number
  ): void {

    const city = this.marketCities[index];

    if (!city) {

      return;

    }

    layer.replaceChildren();

    const type = city.type;

    const heights = city.heights;

    const palette =
      this.marketCityPalettes[type] ??
      ['#DFD1EF', '#AD94D2', '#FFFFFF'];

    const base = 365;


    // ==================================================
    // 25.1 HILL STATE BACKGROUND
    // ==================================================

    if (type === 'hills') {

      layer.appendChild(
        this.createMarketSvgElement('path', {

          d:
            'M39 355 ' +
            'L95 288 ' +
            '136 328 ' +
            '180 293 ' +
            '229 342 ' +
            '292 284 ' +
            '345 330 ' +
            '381 298 ' +
            '425 355Z',

          fill: '#D5C5E9',

          opacity: 0.6

        })
      );

    }


    // ==================================================
    // 25.2 COASTAL STATE BACKGROUND
    // ==================================================

    if (type === 'coastal') {

      layer.appendChild(
        this.createMarketSvgElement('path', {

          d:
            'M45 352 ' +
            'Q130 342 215 352 ' +
            'T425 352 ' +
            'V366H45Z',

          fill: '#B8D2E1',

          opacity: 0.5

        })
      );

    }


    // ==================================================
    // 25.3 CREATE 3D CITY BUILDINGS
    // ==================================================

    heights.forEach((height, buildingIndex) => {

      let h = height;

      const x =
        43 +
        buildingIndex * 55 +
        (index + buildingIndex) % 4;

      let w =
        29 +
        (index * 3 + buildingIndex * 5) % 12;

      let y = base - h;

      const depth = 9;


      // Industrial warehouse configuration

      if (
        type === 'industrial' &&
        (
          buildingIndex === 0 ||
          buildingIndex === 3 ||
          buildingIndex === 5
        )
      ) {

        w = 45;

        h = 28 + (buildingIndex % 3) * 5;

        y = base - h;

      }


      // Individual building group

      const building =
        this.createMarketSvgElement('g', {

          stroke: '#AD96C7',

          'stroke-width': 0.6

        });


      // ================================================
      // BUILDING ROOFTOP
      // ================================================

      building.appendChild(
        this.createMarketSvgElement('path', {

          d:
            `M${x} ${y} ` +
            `L${x + depth} ${y - 7} ` +
            `H${x + w + depth} ` +
            `L${x + w} ${y}Z`,

          fill: palette[2]

        })
      );


      // ================================================
      // BUILDING SIDE SURFACE
      // ================================================

      building.appendChild(
        this.createMarketSvgElement('path', {

          d:
            `M${x + w} ${y} ` +
            `L${x + w + depth} ${y - 7} ` +
            `V${base - 7} ` +
            `L${x + w} ${base}Z`,

          fill: palette[1]

        })
      );


      // ================================================
      // BUILDING FRONT SURFACE
      // ================================================

      building.appendChild(
        this.createMarketSvgElement('rect', {

          x,

          y,

          width: w,

          height: h,

          fill: palette[0]

        })
      );


      // ================================================
      // HERITAGE STYLE ARCHITECTURE
      // ================================================

      if (
        type === 'heritage' &&
        buildingIndex % 3 === 1
      ) {

        building.appendChild(
          this.createMarketSvgElement('path', {

            d:
              `M${x - 2} ${y} ` +
              `Q${x + w / 2} ${y - 25} ` +
              `${x + w + 2} ${y}Z`,

            fill: '#E3C7AE'

          })
        );

        building.appendChild(
          this.createMarketSvgElement('path', {

            d:
              `M${x + w / 2} ${y - 14} ` +
              `V${y - 23}`,

            stroke: '#B19B73'

          })
        );

      }


      // ================================================
      // HILL TOWN SLOPED ROOFS
      // ================================================

      if (type === 'hills') {

        building.appendChild(
          this.createMarketSvgElement('path', {

            d:
              `M${x - 3} ${y} ` +
              `L${x + w / 2} ${y - 12} ` +
              `L${x + w + 4} ${y}Z`,

            fill: '#9B83BD'

          })
        );

      }


      // ================================================
      // MODERN IT PARKS AND METROPOLITAN BUILDINGS
      // ================================================

      if (
        type === 'technology' ||
        type === 'metro'
      ) {

        for (
          let windowX = x + 5;
          windowX < x + w - 2;
          windowX += 7
        ) {

          building.appendChild(
            this.createMarketSvgElement('rect', {

              x: windowX,

              y: y + 4,

              width: 4,

              height: h - 12,

              rx: 0.5,

              fill:
                buildingIndex % 2
                  ? '#F8F4FF'
                  : '#A78DCE',

              stroke: 'none',

              opacity: 0.8

            })
          );

        }

      }


      // ================================================
      // INDUSTRIAL WAREHOUSE BUILDINGS
      // ================================================

      else if (
        type === 'industrial' &&
        w === 45
      ) {

        building.appendChild(
          this.createMarketSvgElement('rect', {

            x: x + 6,

            y: y + 8,

            width: w - 13,

            height: h - 8,

            fill: '#A394BC'

          })
        );

        for (
          let doorY = y + 12;
          doorY < base;
          doorY += 5
        ) {

          building.appendChild(
            this.createMarketSvgElement('path', {

              d:
                `M${x + 7} ${doorY} ` +
                `H${x + w - 8}`,

              stroke: '#DDD3EB'

            })
          );

        }

      }


      // ================================================
      // STANDARD BUILDING WINDOWS
      // ================================================

      else {

        for (
          let windowY = y + 9;
          windowY < base - 12;
          windowY += 11
        ) {

          for (
            let windowX = x + 5;
            windowX < x + w - 4;
            windowX += 9
          ) {

            building.appendChild(
              this.createMarketSvgElement('rect', {

                x: windowX,

                y: windowY,

                width: 5,

                height: 6,

                rx:
                  type === 'heritage'
                    ? 2
                    : 0.5,

                fill: palette[2],

                stroke: 'none'

              })
            );

          }

        }

      }


      // ================================================
      // BUILDING ENTRANCE
      // ================================================

      building.appendChild(
        this.createMarketSvgElement('rect', {

          x: x + w / 2 - 4,

          y: base - 12,

          width: 8,

          height: 12,

          fill: palette[1],

          stroke: 'none'

        })
      );

      layer.appendChild(building);

    });


    // ==================================================
    // 25.4 CITY TREES AND LANDSCAPING
    // ==================================================

    const treePositions = [
      64,
      146,
      253,
      370,
      413
    ];

    treePositions.forEach((x, treeIndex) => {

      // Tree trunk

      layer.appendChild(
        this.createMarketSvgElement('path', {

          d: `M${x} 354V369`,

          stroke: '#91809C',

          'stroke-width': 2

        })
      );


      // Coastal palm trees

      if (type === 'coastal') {

        layer.appendChild(
          this.createMarketSvgElement('path', {

            d:
              `M${x} 353 ` +
              `Q${x - 15} 339 ${x - 13} 350 ` +
              `M${x} 353 ` +
              `Q${x + 15} 339 ${x + 13} 350 ` +
              `M${x} 353 ` +
              `Q${x} 334 ${x + 6} 343`,

            fill: 'none',

            stroke: '#91AD9F',

            'stroke-width': 3,

            'stroke-linecap': 'round'

          })
        );

      }


      // Standard city trees

      else {

        layer.appendChild(
          this.createMarketSvgElement('circle', {

            cx: x,

            cy: 349,

            r: 5 + (treeIndex + index) % 3,

            fill:
              type === 'hills'
                ? '#9AAB99'
                : '#A79AC1'

          })
        );

      }

    });

  }


  // ====================================================
  // 26. INITIALIZE MARKET PRESENCE ANIMATION
  // ====================================================

  private initializeMarketPresence(): void {

    // Prevent execution during server-side rendering

    if (
      typeof window === 'undefined' ||
      this.destroyed
    ) {
      return;
    }


    // Clean previous animation instance

    this.destroyMarketPresence();


    // Find Market Presence section

    const root =
      this.marketPresenceRef?.nativeElement ??
      this.hostElement.nativeElement
        .querySelector<HTMLElement>(
          '.market-presence-home'
        );

    if (!root) {

      console.error(
        'CTPL Market Presence: Section not found.'
      );

      return;

    }


    // Reset animation variables

    this.marketRoot = root;

    this.marketElapsed = 0;

    this.marketLastTime = null;

    this.marketEvents = new AbortController();


    // Respect reduced-motion preference

    this.marketReducedMotion =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;


    // Run outside Angular change detection

    this.marketZone.runOutsideAngular(() => {


      // ================================================
      // 26.1 SVG ELEMENT REFERENCES
      // ================================================

      const truck =
        root.querySelector<SVGGElement>(
          '[data-market-truck]'
        );

      const plane =
        root.querySelector<SVGGElement>(
          '[data-market-plane]'
        );

      const globeMap =
        root.querySelector<SVGGElement>(
          '[data-market-map]'
        );

      const stateText =
        root.querySelector<SVGTextElement>(
          '[data-market-state]'
        );

      const labelsGroup =
        root.querySelector<SVGGElement>(
          '[data-market-labels]'
        );

      const flightTrail =
        root.querySelector<SVGPathElement>(
          '[data-market-trail]'
        );

      const cityA =
        root.querySelector<SVGGElement>(
          '[data-mp-city-a]'
        );

      const cityB =
        root.querySelector<SVGGElement>(
          '[data-mp-city-b]'
        );

      const cityName =
        root.querySelector<SVGTextElement>(
          '[data-mp-city-name]'
        );

      const marketText =
        root.querySelector<SVGTextElement>(
          '[data-mp-market]'
        );


      // ================================================
      // 26.2 DOMESTIC STATE SLIDER REFERENCES
      // ================================================

      const statesTrack =
        root.querySelector<HTMLElement>(
          '[data-mp-states-track]'
        );

      const statesCount =
        root.querySelector<HTMLElement>(
          '[data-mp-states-count]'
        );

      const statesProgress =
        root.querySelector<HTMLElement>(
          '[data-mp-states-progress]'
        );

      const statesPrev =
        root.querySelector<HTMLButtonElement>(
          '[data-mp-states-prev]'
        );

      const statesNext =
        root.querySelector<HTMLButtonElement>(
          '[data-mp-states-next]'
        );


      // ================================================
      // 26.3 INTERNATIONAL SLIDER REFERENCES
      // ================================================

      const countriesTrack =
        root.querySelector<HTMLElement>(
          '[data-mp-countries-track]'
        );

      const countriesCount =
        root.querySelector<HTMLElement>(
          '[data-mp-countries-count]'
        );

      const countriesProgress =
        root.querySelector<HTMLElement>(
          '[data-mp-countries-progress]'
        );

      const countriesPrev =
        root.querySelector<HTMLButtonElement>(
          '[data-mp-countries-prev]'
        );

      const countriesNext =
        root.querySelector<HTMLButtonElement>(
          '[data-mp-countries-next]'
        );


      // ================================================
      // 26.4 VALIDATE REQUIRED REFERENCES
      // ================================================

      if (
        !truck ||
        !plane ||
        !globeMap ||
        !stateText ||
        !labelsGroup ||
        !flightTrail ||
        !cityA ||
        !cityB ||
        !cityName ||
        !marketText ||
        !statesTrack ||
        !statesCount ||
        !statesProgress ||
        !statesPrev ||
        !statesNext ||
        !countriesTrack ||
        !countriesCount ||
        !countriesProgress ||
        !countriesPrev ||
        !countriesNext
      ) {

        console.error(
          'CTPL Market Presence: Missing HTML or SVG elements.',
          {
            truck: !!truck,
            plane: !!plane,
            globeMap: !!globeMap,
            stateText: !!stateText,
            labelsGroup: !!labelsGroup,
            flightTrail: !!flightTrail,
            cityA: !!cityA,
            cityB: !!cityB,
            cityName: !!cityName,
            marketText: !!marketText,
            statesTrack: !!statesTrack,
            statesCount: !!statesCount,
            statesProgress: !!statesProgress,
            statesPrev: !!statesPrev,
            statesNext: !!statesNext,
            countriesTrack: !!countriesTrack,
            countriesCount: !!countriesCount,
            countriesProgress: !!countriesProgress,
            countriesPrev: !!countriesPrev,
            countriesNext: !!countriesNext
          }
        );

        return;

      }


      // ================================================
      // 26.5 LOCAL ANIMATION CONFIGURATION
      // ================================================

      const totalStates = this.marketStates.length;

      const totalCountries = this.marketCountries.length;

      const cityLayers: [SVGGElement, SVGGElement] = [
        cityA,
        cityB
      ];

      let activeCityLayer: 0 | 1 = 0;

      let currentStateIndex = 0;

      let currentCountryIndex = 0;

      let lastStateChange = 0;

      let lastCountryChange = 0;

      let firstCityRender = true;

      let planeAngle = -Math.PI / 2;

      let flightTarget: number | null = null;


      // ================================================
      // 27. GENERATE INTERNATIONAL DESTINATION LABELS
      // ================================================

      labelsGroup.replaceChildren();

      const countryLabels =
        this.marketCountries.map((country, index) => {

          const angle =
            this.getMarketAngle(
              index,
              totalCountries
            );

          const point =
            this.getMarketFlightPoint(angle);

          const labelX =
            Math.max(
              38,
              Math.min(422, point.x)
            );

          const labelY = point.y - 24;

          const labelWidth =
            country.length * 5.1 + 16;


          // Golden destination dot

          const dot =
            this.createMarketSvgElement('circle', {

              cx: point.x,

              cy: point.y,

              r: 3,

              fill: '#C09A47'

            });


          // Destination label background

          const box =
            this.createMarketSvgElement('rect', {

              x: labelX - labelWidth / 2,

              y: labelY,

              width: labelWidth,

              height: 17,

              rx: 4,

              fill: '#FFFDF2',

              stroke: '#DFCB9C',

              'stroke-width': 0.8

            });


          // Destination label text

          const text =
            this.createMarketSvgElement('text', {

              x: labelX,

              y: labelY + 11.5,

              'font-size': 9,

              'font-weight': 600,

              'font-family':
                'Arial, Helvetica, sans-serif',

              'text-anchor': 'middle',

              fill: '#8B6B2E'

            });

          text.textContent = country;


          // Group all destination elements

          const group =
            this.createMarketSvgElement('g', {});

          group.append(dot, box, text);

          labelsGroup.appendChild(group);

          return {
            dot,
            box,
            text
          };

        });


      // ================================================
      // 28. UPDATE DOMESTIC STATE SLIDER
      // ================================================

      const showState = (index: number): void => {

        const nextIndex =
          this.normalizeMarketIndex(
            index,
            totalStates
          );

        const currentState =
          this.marketStates[nextIndex];

        if (!currentState) {

          return;

        }

        currentStateIndex = nextIndex;


        // Slide domestic location card

        statesTrack.style.transform =
          `translateX(-${currentStateIndex * 100}%)`;


        // Update slider counter

        statesCount.textContent =
          String(currentStateIndex + 1).padStart(2, '0') +
          ' / ' +
          String(totalStates).padStart(2, '0');


        // Accessibility of current slide

        Array.from(statesTrack.children)
          .forEach((slide, slideIndex) => {

            slide.setAttribute(
              'aria-hidden',
              String(slideIndex !== currentStateIndex)
            );

          });


        // Update state name inside globe

        stateText.textContent = currentState;


        // Update city network label

        cityName.textContent =
          currentState.toUpperCase() +
          ' · CITY NETWORK';


        // Globe rotates only when state changes

        const globeOffset =
          Math.sin(currentStateIndex * 0.72) * 18;

        globeMap.style.transform =
          `translateX(${globeOffset}px)`;


        // ==============================================
        // DYNAMIC CITY TRANSITION
        // ==============================================

        if (firstCityRender) {

          this.buildMarketCity(
            cityLayers[activeCityLayer],
            currentStateIndex
          );

          cityLayers[activeCityLayer]
            .setAttribute('opacity', '1');

          cityLayers[activeCityLayer === 0 ? 1 : 0]
            .setAttribute('opacity', '0');

          firstCityRender = false;

        } else {

          const nextCityLayer: 0 | 1 =
            activeCityLayer === 0 ? 1 : 0;


          // Generate new city on hidden layer

          this.buildMarketCity(
            cityLayers[nextCityLayer],
            currentStateIndex
          );


          // Crossfade to new city

          cityLayers[nextCityLayer]
            .setAttribute('opacity', '1');

          cityLayers[activeCityLayer]
            .setAttribute('opacity', '0');

          activeCityLayer = nextCityLayer;

        }

      };


      // ================================================
      // 29. AIRCRAFT MOVEMENT AND GOLDEN TRAIL
      // ================================================

      const placePlane = (angle: number): void => {

        const position =
          this.getMarketFlightPoint(angle);


        // Follow tangent of elliptical orbit

        const rotation =
          Math.atan2(

            this.marketFlightRadiusY *
            Math.cos(angle),

            -this.marketFlightRadiusX *
            Math.sin(angle)

          ) * 180 / Math.PI;


        // Update aircraft position

        plane.setAttribute(
          'transform',

          `translate(${position.x} ${position.y}) ` +
          `rotate(${rotation})`
        );


        // Golden trail behind aircraft

        const trailStart =
          this.getMarketFlightPoint(
            angle - 0.45
          );

        flightTrail.setAttribute(
          'd',

          `M${trailStart.x} ${trailStart.y} ` +

          `A${this.marketFlightRadiusX} ` +

          `${this.marketFlightRadiusY} ` +

          `0 0 1 ` +

          `${position.x} ${position.y}`
        );

      };


      // ================================================
      // 30. UPDATE INTERNATIONAL SLIDER
      // ================================================

      const showCountry = (
        index: number,
        manual = false
      ): void => {

        currentCountryIndex =
          this.normalizeMarketIndex(
            index,
            totalCountries
          );

        const country =
          this.marketCountries[currentCountryIndex];

        if (!country) {

          return;

        }


        // Slide international destination card

        countriesTrack.style.transform =
          `translateX(-${currentCountryIndex * 100}%)`;


        // Update slider counter

        countriesCount.textContent =
          String(currentCountryIndex + 1).padStart(2, '0') +
          ' / ' +
          String(totalCountries).padStart(2, '0');


        // Accessibility of current slide

        Array.from(countriesTrack.children)
          .forEach((slide, slideIndex) => {

            slide.setAttribute(
              'aria-hidden',
              String(slideIndex !== currentCountryIndex)
            );

          });


        // Update international destination name

        marketText.textContent =
          'International · ' + country;


        // Highlight active international destination

        countryLabels.forEach((item, labelIndex) => {

          const active =
            labelIndex === currentCountryIndex;

          item.box.setAttribute(
            'fill',
            active
              ? '#F3E3B6'
              : '#FFFDF2'
          );

          item.box.setAttribute(
            'stroke',
            active
              ? '#C09A47'
              : '#DFCB9C'
          );

          item.dot.setAttribute(
            'r',
            active
              ? '4.5'
              : '3'
          );

          item.text.setAttribute(
            'fill',
            active
              ? '#79591D'
              : '#8B6B2E'
          );

        });


        // ==============================================
        // MANUAL COUNTRY SELECTION
        // ==============================================

        if (manual) {

          const targetAngle =
            this.getMarketAngle(
              currentCountryIndex,
              totalCountries
            );

          const distance =
            (
              (
                targetAngle - planeAngle
              ) % this.marketTau +
              this.marketTau
            ) % this.marketTau;


          // Continue forward to selected destination

          flightTarget =
            planeAngle + distance;


          // Reduced-motion static fallback

          if (this.marketReducedMotion) {

            planeAngle = flightTarget;

            flightTarget = null;

            placePlane(planeAngle);

          }

        }

      };


      // ================================================
      // 31. MANUAL SLIDER NAVIGATION
      // ================================================

      const eventOptions: AddEventListenerOptions = {

        signal: this.marketEvents?.signal

      };


      // Previous domestic state

      statesPrev.addEventListener(
        'click',
        () => {

          showState(currentStateIndex - 1);

          lastStateChange = this.marketElapsed;

          statesProgress.style.width = '0%';

        },
        eventOptions
      );


      // Next domestic state

      statesNext.addEventListener(
        'click',
        () => {

          showState(currentStateIndex + 1);

          lastStateChange = this.marketElapsed;

          statesProgress.style.width = '0%';

        },
        eventOptions
      );


      // Previous international destination

      countriesPrev.addEventListener(
        'click',
        () => {

          showCountry(
            currentCountryIndex - 1,
            true
          );

          lastCountryChange = this.marketElapsed;

          countriesProgress.style.width = '0%';

        },
        eventOptions
      );


      // Next international destination

      countriesNext.addEventListener(
        'click',
        () => {

          showCountry(
            currentCountryIndex + 1,
            true
          );

          lastCountryChange = this.marketElapsed;

          countriesProgress.style.width = '0%';

        },
        eventOptions
      );


      // ================================================
      // 32. CONTINUOUS ANIMATION FRAME
      // ================================================

      const animate = (timestamp: number): void => {

        if (
          !this.marketRunning ||
          this.destroyed
        ) {
          return;
        }


        // ==============================================
        // 32.1 FRAME TIMING
        // ==============================================

        if (this.marketLastTime === null) {

          this.marketLastTime = timestamp;

        }

        const delta =
          Math.max(
            0,
            Math.min(
              timestamp - this.marketLastTime,
              80
            )
          );

        this.marketLastTime = timestamp;

        this.marketElapsed += delta;

        const elapsed = this.marketElapsed;


        // ==============================================
        // 32.2 AUTOMATIC STATES SLIDER
        // ==============================================

        if (
          elapsed - lastStateChange >=
          this.marketStateDuration
        ) {

          showState(currentStateIndex + 1);

          lastStateChange = elapsed;

        }


        // ==============================================
        // 32.3 CONTINUOUS STRAIGHT TRUCK MOVEMENT
        // ==============================================

        const truckProgress =
          (
            elapsed / this.marketTruckDuration +
            0.25
          ) % 1;


        // Truck enters from the left and exits right

        const truckX =
          -10 + truckProgress * 480;

        const truckY = 391;


        // No rotation or flipping

        truck.setAttribute(
          'transform',

          `translate(${truckX} ${truckY})`
        );


        // ==============================================
        // 32.4 AIRCRAFT ANIMATION
        // ==============================================

        if (flightTarget !== null) {

          // Move towards manually selected destination

          planeAngle =
            Math.min(

              flightTarget,

              planeAngle +
              delta * this.marketTau / 3000

            );

          if (planeAngle >= flightTarget) {

            flightTarget = null;

            lastCountryChange = elapsed;

          }

        } else {

          // Continuous independent aircraft orbit

          planeAngle +=

            delta *
            this.marketTau /
            this.marketFlightDuration;


          // Calculate current country along the orbit

          const normalizedAngle =
            (
              (
                planeAngle + Math.PI / 2
              ) % this.marketTau +
              this.marketTau
            ) % this.marketTau;


          const nextCountryIndex =
            Math.floor(

              normalizedAngle /
              (this.marketTau / totalCountries) +
              0.0000001

            ) % totalCountries;


          // Synchronize international slider

          if (
            nextCountryIndex !==
            currentCountryIndex
          ) {

            showCountry(nextCountryIndex);

            lastCountryChange = elapsed;

          }

        }


        // Update aircraft position and trail

        placePlane(planeAngle);


        // ==============================================
        // 32.5 DOMESTIC SLIDER PROGRESS
        // ==============================================

        const stateProgress =
          Math.min(

            100,

            (elapsed - lastStateChange) /
            this.marketStateDuration * 100

          );

        statesProgress.style.width =
          `${stateProgress}%`;


        // ==============================================
        // 32.6 INTERNATIONAL SLIDER PROGRESS
        // ==============================================

        const countryProgress =
          Math.min(

            100,

            (elapsed - lastCountryChange) /
            this.marketCountryDuration * 100

          );

        countriesProgress.style.width =
          `${countryProgress}%`;


        // ==============================================
        // 32.7 CONTINUE ANIMATION
        // ==============================================

        this.marketFrame =
          window.requestAnimationFrame(animate);

      };


      // ================================================
      // 33. START MARKET PRESENCE ANIMATION
      // ================================================

      const startAnimation = (): void => {

        if (
          this.marketRunning ||
          this.marketReducedMotion ||
          this.destroyed
        ) {
          return;
        }

        this.marketRunning = true;

        this.marketLastTime = null;

        root.classList.remove(
          'market-home-offscreen'
        );

        this.marketFrame =
          window.requestAnimationFrame(animate);

      };


      // ================================================
      // 34. STOP OFFSCREEN ANIMATION
      // ================================================

      const stopAnimation = (): void => {

        this.marketRunning = false;

        this.marketLastTime = null;

        root.classList.add(
          'market-home-offscreen'
        );

        if (this.marketFrame !== null) {

          window.cancelAnimationFrame(
            this.marketFrame
          );

          this.marketFrame = null;

        }

      };


      // ================================================
      // 35. INITIAL STATIC RENDER
      // ================================================

      showState(0);

      showCountry(0);

      placePlane(planeAngle);

      truck.setAttribute(
        'transform',
        'translate(135 391)'
      );

      statesProgress.style.width = '0%';

      countriesProgress.style.width = '0%';


      // ================================================
      // 36. REDUCED-MOTION ACCESSIBILITY
      // ================================================

      if (this.marketReducedMotion) {

        stopAnimation();

        return;

      }


      // ================================================
      // 37. VIEWPORT PERFORMANCE OPTIMIZATION
      // ================================================

      if (
        typeof IntersectionObserver !== 'undefined'
      ) {

        stopAnimation();

        this.marketObserver =
          new IntersectionObserver(

            entries => {

              if (this.destroyed) {

                return;

              }

              const isVisible =
                entries.some(
                  entry => entry.isIntersecting
                );

              if (isVisible) {

                startAnimation();

              } else {

                stopAnimation();

              }

            },

            {
              root: null,

              rootMargin: '0px',

              threshold: 0
            }

          );

        this.marketObserver.observe(root);

      } else {

        startAnimation();

      }

    });

  }


  // ====================================================
  // 38. DESTROY MARKET PRESENCE ANIMATION
  // ====================================================

  private destroyMarketPresence(): void {

    this.marketRunning = false;


    // Cancel animation frames

    if (
      typeof window !== 'undefined' &&
      this.marketFrame !== null
    ) {

      window.cancelAnimationFrame(
        this.marketFrame
      );

    }

    this.marketFrame = null;


    // Disconnect viewport observer

    this.marketObserver?.disconnect();

    this.marketObserver = undefined;


    // Remove slider navigation event listeners

    this.marketEvents?.abort();

    this.marketEvents = undefined;


    // Reset animation timing

    this.marketLastTime = null;


    // Stop CSS-based animations

    const root =
      this.marketRoot ??
      this.marketPresenceRef?.nativeElement;

    root?.classList.add(
      'market-home-offscreen'
    );

    this.marketRoot = undefined;

  }


  // ====================================================
  // 39. INITIALIZE HOMEPAGE ANIMATIONS
  // ====================================================

  ngAfterViewInit(): void {

    if (typeof window === 'undefined') {

      return;

    }


    // Initialize experience counter and BSE animation

    this.initializeExperienceAnimation();


    // Initialize Titanium Glass Market Presence

    this.initializeMarketPresence();

  }


  // ====================================================
  // 40. EXPERIENCE VIEWPORT OBSERVER
  // ====================================================

  private initializeExperienceAnimation(): void {

    const experienceCard =
      this.hostElement.nativeElement.querySelector(
        '.experience-glass-card'
      );


    // Static fallback if experience card is unavailable

    if (!experienceCard) {

      this.showFinalRecognition();

      return;

    }


    // Respect reduced-motion preferences

    const reducedMotion =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

    if (reducedMotion) {

      this.showFinalRecognition();

      return;

    }


    // Fallback for unsupported browsers

    if (!('IntersectionObserver' in window)) {

      this.showFinalRecognition();

      return;

    }


    // Start counter when experience section is visible

    this.experienceObserver =
      new IntersectionObserver(

        entries => {

          if (this.destroyed) {

            return;

          }

          const isVisible =
            entries.some(
              entry => entry.isIntersecting
            );

          if (isVisible) {

            // Run experience animation only once

            this.experienceObserver?.disconnect();

            this.experienceObserver = undefined;


            // Start experience number animation

            this.startExperienceCounter();


            // Start BSE typewriter animation

            this.startBseTypewriter();

          }

        },

        {
          threshold: 0.1
        }

      );

    this.experienceObserver.observe(experienceCard);

  }


  // ====================================================
  // 41. COMPONENT CLEANUP
  // ====================================================

  ngOnDestroy(): void {

    this.destroyed = true;


    // Stop Market Presence animation

    this.destroyMarketPresence();


    // Disconnect Experience observer

    this.experienceObserver?.disconnect();

    this.experienceObserver = undefined;


    // Stop Experience counter

    this.stopExperienceCounter();


    // Stop BSE typewriter

    this.stopBseTypewriter();

  }

}

/* ======================================================
   END — CTPL HOME PAGE
   TITANIUM GLASS MARKET PRESENCE
====================================================== */