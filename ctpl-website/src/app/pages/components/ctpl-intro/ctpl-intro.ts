/* ======================================================
   CTPL QUANTUM ORBIT INTRO

   Adaptive Resource Loading
   Actual Resource Readiness
   Cached Resource Detection
   Circular Loading Progress
   Original Logo-to-Navbar Flight
   Mobile Responsive Animation
   Advertisement Synchronization
   Loading Timeout Protection
====================================================== */


// ======================================================
// 01. ANGULAR IMPORTS
// ======================================================

import {
  Component,
  ElementRef,
  AfterViewInit,
  OnInit,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  inject,
  signal
} from '@angular/core';

import {
  DOCUMENT,
  isPlatformBrowser
} from '@angular/common';

import {
  Router,
  NavigationEnd
} from '@angular/router';

import { Subscription } from 'rxjs';


// ======================================================
// 02. LOADING RESOURCE INTERFACE
// ======================================================

interface IntroResource {

  name: string;

  weight: number;

  promise: Promise<void>;

}


// ======================================================
// 03. COMPONENT CONFIGURATION
// ======================================================

@Component({

  selector: 'app-ctpl-intro',

  standalone: true,

  templateUrl: './ctpl-intro.html',

  styleUrl: './ctpl-intro.scss'

})

export class CtplIntro
  implements OnInit, AfterViewInit, OnDestroy {


  // ====================================================
  // 04. ORIGINAL INTRO LOGO REFERENCE
  // ====================================================

  @ViewChild('introLogo')

  introLogo?: ElementRef<HTMLImageElement>;


  // ====================================================
  // 05. ANGULAR PLATFORM SERVICES
  // ====================================================

  private readonly platformId = inject(PLATFORM_ID);

  private readonly document = inject(DOCUMENT);

  private readonly router = inject(Router);


  // ====================================================
  // 06. INTRO ANIMATION STATES
  // ====================================================

  readonly progress = signal(0);

  readonly visible = signal(true);

  readonly flying = signal(false);

  readonly fading = signal(false);

  readonly loadingMessage = signal(
    'Initializing website'
  );

  // ======================================================
// 07. ANIMATION CONFIGURATION
// ======================================================

private readonly flightDuration = 900;

private readonly orbitExitDuration = 250;

private readonly additionalLoadingDelay = 300;

private readonly maximumLoadingTime = 15000;

private readonly resourceTimeout = 10000;

  // ====================================================
  // 08. LOADING PROGRESS MANAGEMENT
  // ====================================================

  private targetProgress = 0;

  private loadedWeight = 0;

  private progressFrame?: number;

  private loadingTimeout?: ReturnType<typeof setTimeout>;

  private flightTimeout?: ReturnType<typeof setTimeout>;

  private orbitExitTimer?: ReturnType<typeof setTimeout>;

  private routeSubscription?: Subscription;

  private readonly cleanupCallbacks = new Set<() => void>();


  // ====================================================
  // 09. ORIGINAL LOGO FLIGHT MANAGEMENT
  // ====================================================

  private movingLogo?: HTMLImageElement;

  private headerLogo?: HTMLImageElement;

  private flightAnimation?: Animation;

  private originalHeaderVisibility = '';

  private originalHeaderVisibilityPriority = '';


  // ====================================================
  // 10. COMPONENT LIFECYCLE STATES
  // ====================================================

  private loadingStarted = false;

  private loadingFinished = false;

  private startedFlight = false;

  private introCompleted = false;

  private destroyed = false;

  private reducedMotion = false;


  // ====================================================
  // 11. INITIALIZE INTRO COMPONENT
  // ====================================================

  ngOnInit(): void {

    // Prevent browser APIs from running on the server.

    if (!isPlatformBrowser(this.platformId)) {

      this.visible.set(false);

      return;

    }

    const win = this.document.defaultView;

    if (!win) {

      this.visible.set(false);

      return;

    }


    // Respect reduced-motion accessibility.

    this.reducedMotion = win.matchMedia(

      '(prefers-reduced-motion: reduce)'

    ).matches;


    // Inform other components that the intro is active.

    this.document.documentElement.setAttribute(

      'data-ctpl-intro',

      'loading'

    );

  }


  // ====================================================
  // 12. WAIT UNTIL ANGULAR VIEW IS AVAILABLE
  // ====================================================

  ngAfterViewInit(): void {

    if (!isPlatformBrowser(this.platformId)) {

      return;

    }

    const win = this.document.defaultView;

    if (!win || this.destroyed) {

      return;

    }


    // Global fallback protection.
    // Prevent the intro from remaining permanently visible.

    this.loadingTimeout = setTimeout(() => {

      this.finishLoading();

    }, this.maximumLoadingTime);


    // Begin smoothly updating the displayed percentage.

    this.startProgressAnimation();


    // Wait for Angular's initial navigation.

    if (this.router.navigated) {

      this.beginResourceLoading();

    } else {

      this.routeSubscription =

        this.router.events.subscribe(event => {

          if (event instanceof NavigationEnd) {

            this.routeSubscription?.unsubscribe();

            this.routeSubscription = undefined;

            this.beginResourceLoading();

          }

        });

    }

  }


  // ====================================================
  // 13. START ACTUAL RESOURCE LOADING
  // ====================================================

  private beginResourceLoading(): void {

    if (

      this.loadingStarted ||

      this.loadingFinished ||

      this.destroyed

    ) {

      return;

    }

    this.loadingStarted = true;

    const win = this.document.defaultView;

    if (!win) {

      this.finishLoading();

      return;

    }


    // Wait for the routed page to render before
    // collecting its essential resources.

    const frame = win.requestAnimationFrame(() => {

      this.cleanupCallbacks.delete(cancelFrame);

      if (

        this.destroyed ||

        this.loadingFinished

      ) {

        return;

      }

      void this.startLoading();

    });


    const cancelFrame = () => {

      win.cancelAnimationFrame(frame);

    };


    this.cleanupCallbacks.add(cancelFrame);

  }


  // ====================================================
  // 14. RESOURCE-DEPENDENT LOADING PROGRESS
  //
  // Angular Initialization       : 15%
  // Document & Stylesheets       : 15%
  // Fonts                       : 10%
  // Essential Company Logos     : 10%
  // Homepage Hero Assets        : 30%
  // Visible Website Images      : 20%
  //
  // TOTAL                       : 100%
  // ====================================================

  private async startLoading(): Promise<void> {

    if (this.destroyed || this.loadingFinished) {

      return;

    }


    // Angular initialization and initial routing
    // have completed at this stage.

    this.loadedWeight = 15;

    this.updateTargetProgress(15);

    this.loadingMessage.set(

      'Loading website resources'

    );


    // Collect essential loading resources.

    const resources: IntroResource[] = [

      {

        name: 'Loading page and stylesheets',

        weight: 15,

        promise: this.waitForDocumentLoad()

      },

      {

        name: 'Preparing website fonts',

        weight: 10,

        promise: this.waitForFonts()

      },

      {

        name: 'Loading CTPL brand assets',

        weight: 10,

        promise: this.waitForLogoImages()

      },

      {

        name: 'Loading homepage visuals',

        weight: 30,

        promise: this.waitForHeroImages()

      },

      {

        name: 'Preparing website images',

        weight: 20,

        promise: this.waitForVisibleImages()

      }

    ];


    // Load resources concurrently.
    // Do not unnecessarily load them one after another.

    await Promise.all(

      resources.map(resource =>

        resource.promise

          .catch(() => {

            // Failed resources must not block the website.

          })

          .then(() => {

            if (

              this.destroyed ||

              this.loadingFinished

            ) {

              return;

            }


            // Update the actual completed resource weight.

            this.loadedWeight += resource.weight;


            this.loadingMessage.set(resource.name);


            this.updateTargetProgress(

              Math.min(99, this.loadedWeight)

            );

          })

      )

    );


    // All tracked resources have settled.

    if (

      !this.destroyed &&

      !this.loadingFinished

    ) {

      this.finishLoading();

    }

  }


  // ====================================================
  // 15. WAIT FOR DOCUMENT AND STYLESHEETS
  // ====================================================

  private waitForDocumentLoad(): Promise<void> {

    const win = this.document.defaultView;

    if (

      !win ||

      this.document.readyState === 'complete'

    ) {

      return Promise.resolve();

    }


    return new Promise<void>(resolve => {

      let completed = false;

      let timer: ReturnType<typeof setTimeout>;


      const finish = () => {

        if (completed) {

          return;

        }

        completed = true;

        clearTimeout(timer);

        win.removeEventListener('load', finish);

        this.cleanupCallbacks.delete(finish);

        resolve();

      };


      timer = setTimeout(

        finish,

        this.resourceTimeout

      );


      this.cleanupCallbacks.add(finish);


      win.addEventListener(

        'load',

        finish,

        { once: true }

      );


      // Prevent a race if loading completed while
      // the event listener was being registered.

      if (this.document.readyState === 'complete') {

        finish();

      }

    });

  }


  // ====================================================
  // 16. WAIT FOR WEBSITE FONTS
  // ====================================================

  private waitForFonts(): Promise<void> {

    if (!this.document.fonts) {

      return Promise.resolve();

    }

    return this.withTimeout(

      this.document.fonts.ready.then(() => undefined),

      6000

    );

  }


  // ====================================================
  // 17. WAIT FOR ORIGINAL CTPL LOGOS
  // ====================================================

  private async waitForLogoImages(): Promise<void> {

    const introLogo = this.introLogo?.nativeElement;

    const navbarLogo =

      this.document.querySelector<HTMLImageElement>(

        '.main-header .company-logo'

      );


    const images = [

      introLogo,

      navbarLogo

    ].filter(

      (image): image is HTMLImageElement => !!image

    );


    await Promise.all(

      images.map(image =>

        this.waitForImage(image)

      )

    );

  }


  // ====================================================
  // 18. WAIT FOR HOMEPAGE HERO IMAGES
  //
  // Detects CSS background-image URLs automatically.
  //
  // Supports the existing .hero-photo element
  // without hardcoding the truck image path.
  // ====================================================

  private async waitForHeroImages(): Promise<void> {

    const win = this.document.defaultView;

    if (!win) {

      return;

    }


    const heroElements = Array.from(

      this.document.querySelectorAll<HTMLElement>(

        '.hero-photo, .hero, .hero-background, .hero-image'

      )

    );


    const backgroundUrls = new Set<string>();


    heroElements.forEach(element => {

      const backgroundImage =

        win.getComputedStyle(element).backgroundImage;


      // Extract URLs from the CSS background image.

      const matches = backgroundImage.matchAll(

        /url\(\s*(['"]?)(.*?)\1\s*\)/g

      );


      for (const match of matches) {

        const url = match[2]?.trim();


        if (url) {

          backgroundUrls.add(url);

        }

      }

    });


    // If no CSS background image is available,
    // this loading stage completes immediately.

    if (!backgroundUrls.size) {

      return;

    }


    await Promise.all(

      Array.from(backgroundUrls).map(url =>

        this.preloadImage(url)

      )

    );

  }


  // ====================================================
  // 19. WAIT FOR VISIBLE WEBSITE IMAGES
  //
  // Only important above-the-fold images are tracked.
  //
  // Lazy-loaded images below the screen will not
  // unnecessarily delay the loading screen.
  // ====================================================

  private async waitForVisibleImages(): Promise<void> {

    const win = this.document.defaultView;

    if (!win) {

      return;

    }


    const images = Array.from(

      this.document.querySelectorAll<HTMLImageElement>(

        '.main-content img'

      )

    );


    const essentialImages = images.filter(image => {


      // Ignore intentionally lazy-loaded images.

      if (image.loading === 'lazy') {

        return false;

      }


      const rect = image.getBoundingClientRect();


      // Only include images within the initial viewport.

      return (

        rect.width > 0 &&

        rect.height > 0 &&

        rect.bottom >= 0 &&

        rect.right >= 0 &&

        rect.left <= win.innerWidth &&

        rect.top <= win.innerHeight

      );

    });


    await Promise.all(

      essentialImages.map(image =>

        this.waitForImage(image)

      )

    );

  }


  // ====================================================
  // 20. IMAGE LOADING AND CACHE DETECTION
  // ====================================================

  private waitForImage(

    image: HTMLImageElement

  ): Promise<void> {


    // Cached images and already settled images
    // do not require another loading wait.

    if (image.complete) {

      return this.decodeImage(image);

    }


    return new Promise<void>(resolve => {

      let completed = false;

      let timer: ReturnType<typeof setTimeout>;


      const finish = () => {

        if (completed) {

          return;

        }

        completed = true;

        clearTimeout(timer);


        // Remove all registered event listeners.

        image.removeEventListener('load', finish);

        image.removeEventListener('error', finish);

        this.cleanupCallbacks.delete(finish);


        // Wait until the image is ready for rendering.

        this.decodeImage(image).then(resolve);

      };


      timer = setTimeout(

        finish,

        this.resourceTimeout

      );


      this.cleanupCallbacks.add(finish);


      image.addEventListener(

        'load',

        finish,

        { once: true }

      );


      image.addEventListener(

        'error',

        finish,

        { once: true }

      );


      // Handle images that completed while registering.

      if (image.complete) {

        finish();

      }

    });

  }


  // ====================================================
  // 21. IMAGE DECODING
  // ====================================================

  private decodeImage(

    image: HTMLImageElement

  ): Promise<void> {

    if (

      this.destroyed ||

      !image.complete ||

      image.naturalWidth <= 0 ||

      typeof image.decode !== 'function'

    ) {

      return Promise.resolve();

    }


    return this.withTimeout(

      image.decode(),

      3000

    );

  }


  // ====================================================
  // 22. PRELOAD CSS BACKGROUND IMAGES
  // ====================================================

  private preloadImage(url: string): Promise<void> {

    if (this.destroyed) {

      return Promise.resolve();

    }


    const image = this.document.createElement('img');

    image.decoding = 'async';

    image.src = url;


    return this.waitForImage(image);

  }


  // ====================================================
  // 23. GENERIC RESOURCE TIMEOUT PROTECTION
  // ====================================================

  private withTimeout(

    promise: Promise<unknown>,

    duration: number

  ): Promise<void> {

    if (this.destroyed) {

      return Promise.resolve();

    }


    return new Promise<void>(resolve => {

      let completed = false;

      let timer: ReturnType<typeof setTimeout>;


      const finish = () => {

        if (completed) {

          return;

        }

        completed = true;

        clearTimeout(timer);

        this.cleanupCallbacks.delete(finish);

        resolve();

      };


      timer = setTimeout(

        finish,

        duration

      );


      this.cleanupCallbacks.add(finish);


      promise.then(

        finish,

        finish

      );

    });

  }


  // ====================================================
  // 24. UPDATE ACTUAL RESOURCE PROGRESS
  // ====================================================

  private updateTargetProgress(value: number): void {

    if (this.destroyed) {

      return;

    }

    this.targetProgress = Math.max(

      this.targetProgress,

      Math.min(100, value)

    );

  }


  // ====================================================
  // 25. SMOOTH CIRCULAR PROGRESS ANIMATION
  //
  // This only smooths the displayed percentage.
  // It does not simulate resource loading.
  //
  // The percentage cannot exceed completed
  // resource readiness.
  // ====================================================

  private startProgressAnimation(): void {

    const win = this.document.defaultView;

    if (!win) {

      return;

    }


    const animate = () => {

      this.progressFrame = undefined;


      if (

        this.destroyed ||

        this.startedFlight

      ) {

        return;

      }


      const current = this.progress();

      const difference =

        this.targetProgress - current;


      if (difference > 0) {

        const next = this.reducedMotion ||

          this.loadingFinished

          ? this.targetProgress

          : Math.min(

              this.targetProgress,

              current + Math.max(

                1,

                Math.ceil(difference * 0.25)

              )

            );


        this.progress.set(next);

      }


      // Begin logo flight only after resource loading
      // has finished and the progress reaches 100%.

      if (

        this.loadingFinished &&

        this.progress() >= 100

      ) {

        this.prepareLogoFlight();

        return;

      }


      this.progressFrame =

        win.requestAnimationFrame(animate);

    };


    this.progressFrame =

      win.requestAnimationFrame(animate);

  }


  // ====================================================
  // 26. FINISH WEBSITE LOADING
  // ====================================================

  private finishLoading(): void {

    if (

      this.loadingFinished ||

      this.destroyed

    ) {

      return;

    }


    this.loadingFinished = true;


    // Remove the global loading timeout.

    if (this.loadingTimeout !== undefined) {

      clearTimeout(this.loadingTimeout);

      this.loadingTimeout = undefined;

    }


    this.routeSubscription?.unsubscribe();

    this.routeSubscription = undefined;


    // Clean up pending resource listeners and timers.

    this.clearResourceListeners();


    // Final loading state.

    this.loadingMessage.set(

      'Welcome to CTPL'

    );

    this.updateTargetProgress(100);

    this.progress.set(100);

  }


  // ======================================================
// 27. QUANTUM ORBIT DISPERSION
//
// Actual resource loading + 300ms additional delay.
// Orbital rings disappear before the logo flies.
// ======================================================

private prepareLogoFlight(): void {

  if (
    this.destroyed ||
    this.startedFlight ||
    this.introCompleted ||
    this.orbitExitTimer !== undefined
  ) {
    return;
  }

  // Skip optional animation for reduced-motion users.

  if (this.reducedMotion) {

    this.completeIntro();

    return;

  }

  // Additional 300ms after resource loading completes.

  this.orbitExitTimer = setTimeout(() => {

    if (this.destroyed) {

      this.orbitExitTimer = undefined;

      return;

    }

    const overlay =
      this.document.querySelector<HTMLElement>(
        '.ctpl-intro-overlay'
      );

    // Start orbital dispersion.

    overlay?.classList.add(
      'ctpl-orbit-exiting'
    );

    // Move logo after orbital dispersion.

    this.orbitExitTimer = setTimeout(() => {

      this.orbitExitTimer = undefined;

      this.moveLogoToHeader();

    }, this.orbitExitDuration);

  }, this.additionalLoadingDelay);

}

  // ====================================================
  // 28. MOVE ORIGINAL LOGO TO ACTUAL NAVBAR
  //
  // Existing CTPL logo flight functionality retained.
  //
  // Destination is calculated dynamically from the
  // actual navbar logo's position and dimensions.
  // ====================================================

  private moveLogoToHeader(): void {

    if (

      this.startedFlight ||

      this.destroyed

    ) {

      return;

    }


    this.startedFlight = true;


    const source =

      this.introLogo?.nativeElement;


    const target =

      this.document.querySelector<HTMLImageElement>(

        '.main-header .company-logo'

      );


    if (

      !source ||

      !target ||

      !source.complete ||

      source.naturalWidth <= 0

    ) {

      this.finishWithoutFlight();

      return;

    }


    // Measure actual source and destination positions.

    const start =

      source.getBoundingClientRect();

    const end =

      target.getBoundingClientRect();


    if (

      start.width <= 0 ||

      start.height <= 0 ||

      end.width <= 0 ||

      end.height <= 0

    ) {

      this.finishWithoutFlight();

      return;

    }


    // Create an independent moving company logo.

    const clone =

      this.document.createElement('img');


    clone.src = source.currentSrc || source.src;

    clone.alt = '';

    clone.draggable = false;


    clone.setAttribute(

      'aria-hidden',

      'true'

    );


    // Position moving logo above all website layers.

    Object.assign(clone.style, {

      position: 'fixed',

      left: `${start.left}px`,

      top: `${start.top}px`,

      width: `${start.width}px`,

      height: `${start.height}px`,

      maxWidth: 'none',

      maxHeight: 'none',

      margin: '0',

      padding: '0',

      display: 'block',

      objectFit: 'contain',

      objectPosition: 'center',

      transform: 'none',

      filter: 'none',

      opacity: '1',

      visibility: 'visible',

      pointerEvents: 'none',

      zIndex: '2147483647',

      willChange: 'transform'

    });


    this.document.body.appendChild(clone);


    this.movingLogo = clone;

    this.headerLogo = target;


    // Save original navbar logo visibility.

    this.originalHeaderVisibility =

      target.style.getPropertyValue('visibility');


    this.originalHeaderVisibilityPriority =

      target.style.getPropertyPriority('visibility');


    // Hide actual navbar logo until the clone arrives.

    target.style.setProperty(

      'visibility',

      'hidden',

      'important'

    );


    // Fade the loading screen and hide its original logo.

    this.flying.set(true);

    this.fading.set(true);


    // Browser compatibility fallback.

    if (typeof clone.animate !== 'function') {

      this.completeIntro();

      return;

    }


    // Calculate exact travel distance.

    const translateX = end.left - start.left;

    const translateY = end.top - start.top;


    // Calculate destination scale.

    const scaleX = end.width / start.width;

    const scaleY = end.height / start.height;


    clone.style.transformOrigin = 'top left';


    // GPU-friendly transform animation.
    // Avoid repeatedly animating layout properties.

    this.flightAnimation = clone.animate(

      [

        {

          transform:

            'translate3d(0px, 0px, 0px) scale(1, 1)',

          opacity: 1

        },

        {

          transform:

            `translate3d(${translateX}px, ${translateY}px, 0px) ` +

            `scale(${scaleX}, ${scaleY})`,

          opacity: 1

        }

      ],

      {

        duration: this.flightDuration,

        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',

        fill: 'forwards'

      }

    );


    // Complete the intro when the logo arrives.

    this.flightAnimation.onfinish = () => {

      this.completeIntro();

    };


    // Animation safety fallback.

    this.flightTimeout = setTimeout(() => {

      this.completeIntro();

    }, this.flightDuration + 250);

  }


  // ====================================================
  // 29. FALLBACK WITHOUT LOGO FLIGHT
  // ====================================================

  private finishWithoutFlight(): void {

    this.flying.set(true);

    this.fading.set(true);

    this.completeIntro();

  }


  // ====================================================
  // 30. COMPLETE INTRO ANIMATION
  // ====================================================

  private completeIntro(): void {


    // Restore the real website navbar logo.

    if (this.headerLogo) {

      if (this.originalHeaderVisibility) {

        this.headerLogo.style.setProperty(

          'visibility',

          this.originalHeaderVisibility,

          this.originalHeaderVisibilityPriority

        );

      } else {

        this.headerLogo.style.removeProperty(

          'visibility'

        );

      }

    }


    // Remove flight timeout.

    if (this.flightTimeout !== undefined) {

      clearTimeout(this.flightTimeout);

      this.flightTimeout = undefined;

    }


    // Clean up the moving logo animation.

    if (this.flightAnimation) {

      this.flightAnimation.onfinish = null;

      this.flightAnimation.cancel();

      this.flightAnimation = undefined;

    }


    // Remove temporary moving logo.

    this.movingLogo?.remove();

    this.movingLogo = undefined;

    this.headerLogo = undefined;


    // Do not emit completion more than once.

    if (

      this.destroyed ||

      this.introCompleted

    ) {

      return;

    }


    this.introCompleted = true;


    // Remove the introduction screen.

    this.progress.set(100);

    this.visible.set(false);


    // Mark the introduction as completed.

    this.document.documentElement.setAttribute(

      'data-ctpl-intro',

      'complete'

    );


    // Notify the global advertisement component.

    const win = this.document.defaultView;

    win?.dispatchEvent(

      new CustomEvent('ctpl-intro-completed')

    );

  }


  // ====================================================
  // 31. CLEAN RESOURCE EVENT LISTENERS
  // ====================================================

  private clearResourceListeners(): void {

    Array.from(

      this.cleanupCallbacks

    ).forEach(cleanup => {

      cleanup();

    });

    this.cleanupCallbacks.clear();

  }


  // ====================================================
  // 32. COMPONENT CLEANUP
  // ====================================================

  ngOnDestroy(): void {

    this.destroyed = true;


    // Remove Angular routing subscription.

    this.routeSubscription?.unsubscribe();

    this.routeSubscription = undefined;


    // Clear resource event listeners.

    this.clearResourceListeners();


    // Cancel progress rendering frame.

    if (this.progressFrame !== undefined) {

      this.document.defaultView?.cancelAnimationFrame(

        this.progressFrame

      );

      this.progressFrame = undefined;

    }


    // Clear maximum loading timeout.

    if (this.loadingTimeout !== undefined) {

      clearTimeout(this.loadingTimeout);

      this.loadingTimeout = undefined;

    }


    // Clear orbit animation timer.

    if (this.orbitExitTimer !== undefined) {

      clearTimeout(this.orbitExitTimer);

      this.orbitExitTimer = undefined;

    }


    // Clear logo flight timer.

    if (this.flightTimeout !== undefined) {

      clearTimeout(this.flightTimeout);

      this.flightTimeout = undefined;

    }


    // Restore original logo and remove animation.

    this.completeIntro();


    // Remove the introduction status attribute.

    if (isPlatformBrowser(this.platformId)) {

      this.document.documentElement.removeAttribute(

        'data-ctpl-intro'

      );

    }

  }

}


/* ======================================================
   END — CTPL QUANTUM ORBIT INTRO
====================================================== */