/* ======================================================
   CTPL GLOBAL PRODUCT ADVERTISEMENT POPUP

   Quantum Orbit Intro Synchronization
   Automatic Homepage Advertisement
   Manual Advertisement on Every Page
   Golden Particle Dissolve
   Golden Border Landing Effect
====================================================== */

import {
  Component,
  OnInit,
  OnDestroy,
  computed,
  signal,
  inject,
  PLATFORM_ID
} from '@angular/core';

import {
  DOCUMENT,
  isPlatformBrowser
} from '@angular/common';

import {
  Router,
  RouterLink,
  NavigationEnd
} from '@angular/router';

import { Subscription } from 'rxjs';

import {
  PRODUCT_OFFERS,
  ADVERTISEMENT_SETTINGS
} from './advertisement.config';


@Component({
  selector: 'app-advertisement-popup',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './advertisement-popup.html',
  styleUrl: './advertisement-popup.scss'
})

export class AdvertisementPopupComponent
  implements OnInit, OnDestroy {

  /* ====================================================
     01. PLATFORM AND CONFIGURATION
  ==================================================== */

  private readonly platformId = inject(PLATFORM_ID);

  private readonly document = inject(DOCUMENT);

  private readonly router = inject(Router);

  private routeSubscription?: Subscription;

  private pageReady = false;

  readonly settings = ADVERTISEMENT_SETTINGS;

  readonly offers = PRODUCT_OFFERS.filter(
    offer => offer.enabled
  );

  readonly campaignId = this.settings.campaignId;

  readonly autoCloseUnlockDuration = 6000;

  readonly autoSlideInterval = 2000;


  /* ====================================================
     02. POPUP STATES
  ==================================================== */

  readonly visible = signal(false);

  readonly closing = signal(false);

  readonly autoFlyAway = signal(false);

  readonly activeIndex = signal(0);

  readonly elapsed = signal(0);

  readonly dontShowAgain = signal(false);

  readonly manuallyOpened = signal(false);


  /* GOLDEN PARTICLE STATE */

  readonly goldenParticles = signal<{
    id: number;
    x: number;
    y: number;
    dx: string;
    dy: string;
    scatterX: string;
    scatterY: string;
    size: number;
    colour: string;
    delay: number;
    duration: number;
  }[]>([]);


  /* ====================================================
     03. CURRENT PRODUCT
  ==================================================== */

  readonly currentOffer = computed(() =>
    this.offers[this.activeIndex()]
  );


  /* ====================================================
     04. CLOSE BUTTON COUNTDOWN
  ==================================================== */

  readonly autoCloseEnabled = computed(() =>

    this.manuallyOpened() ||

    this.elapsed() >= this.autoCloseUnlockDuration

  );


  readonly remainingSeconds = computed(() => {

    if (this.manuallyOpened()) {
      return 0;
    }

    return Math.max(
      0,
      Math.ceil(
        (
          this.autoCloseUnlockDuration -
          this.elapsed()
        ) / 1000
      )
    );

  });


  /* ====================================================
     05. TIMER REFERENCES
  ==================================================== */

  private popupTimer?: ReturnType<typeof setTimeout>;

  private clockTimer?: ReturnType<typeof setInterval>;

  private autoSlideTimer?: ReturnType<typeof setInterval>;

  private flyAwayTimer?: ReturnType<typeof setTimeout>;

  private renderFrame?: number;

  private popupStartedAt = 0;

  private popupScheduled = false;

  private destroyed = false;


  /* ====================================================
     06. DISMISSAL STORAGE
  ==================================================== */

  private get dismissalStorageKey(): string {

    return `ctpl-advertisement-dismissed-${this.campaignId}`;

  }


  /* ====================================================
     07. INITIALIZE GLOBAL ADVERTISEMENT
  ==================================================== */

  ngOnInit(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (
      !this.settings.enabled ||
      !this.offers.length ||
      this.isCampaignExpired()
    ) {
      return;
    }

    const win = this.document.defaultView;

    if (!win) {
      return;
    }


    /* ================================================
       MANUAL ADVERTISEMENT ON ALL PAGES
    ================================================ */

    win.addEventListener(
      'ctpl-open-special-offers',
      this.handleManualOpen
    );


    /* ================================================
       QUANTUM ORBIT INTRO COMPLETION LISTENER

       This event is dispatched by ctpl-intro.ts
       after the logo lands in the actual navbar.
    ================================================ */

    win.addEventListener(
      'ctpl-intro-completed',
      this.handleIntroCompleted
    );


    /* ================================================
       LOAD SAVED DISMISSAL PREFERENCE
    ================================================ */

    this.dontShowAgain.set(
      this.hasDismissedCampaign()
    );


    /* ================================================
       MONITOR WEBSITE NAVIGATION
    ================================================ */

    this.routeSubscription =
      this.router.events.subscribe(event => {

        if (!(event instanceof NavigationEnd)) {
          return;
        }


        /* USER NAVIGATED TO AN INTERNAL PAGE */

        if (!this.isHomePage()) {

          if (this.popupTimer !== undefined) {

            clearTimeout(this.popupTimer);

            this.popupTimer = undefined;

            this.popupScheduled = false;

          }


          /* CLOSE AUTOMATIC HOMEPAGE POPUP */

          if (
            this.visible() &&
            !this.manuallyOpened()
          ) {

            this.onAdvertisementNavigation();

          }

          return;

        }


        /* AUTOMATIC POPUP ON HOMEPAGE */

        this.schedulePopup();

      });


    /* ================================================
       CHECK QUANTUM ORBIT INTRO STATUS
    ================================================ */

    this.initializePageReadiness();

  }


  /* ====================================================
     08. QUANTUM ORBIT INTRO SYNCHRONIZATION

     The introduction controls website readiness.

     If the intro is still loading, the advertisement
     must wait until its completion event.

     No advertisement countdown runs behind the intro.
  ==================================================== */

  private getIntroStatus(): string | null {

    return this.document.documentElement.getAttribute(
      'data-ctpl-intro'
    );

  }


  private isIntroActive(): boolean {

    return this.getIntroStatus() === 'loading';

  }


  /* ====================================================
     08.1 INITIAL WEBSITE READINESS CHECK
  ==================================================== */

  private initializePageReadiness(): void {

    if (this.destroyed) {
      return;
    }

    const win = this.document.defaultView;

    if (!win) {
      return;
    }

    const introStatus = this.getIntroStatus();


    /* INTRO HAS ALREADY COMPLETED */

    if (introStatus === 'complete') {

      this.handleIntroCompleted();

      return;

    }


    /* INTRO IS STILL ACTIVE

       Wait for ctpl-intro-completed.
       Do not schedule the advertisement yet.
    */

    if (introStatus === 'loading') {

      return;

    }


    /* ================================================
       FALLBACK WHEN INTRO COMPONENT IS UNAVAILABLE
    ================================================ */

    if (this.document.readyState === 'complete') {

      this.handlePageLoad();

    } else {

      win.addEventListener(
        'load',
        this.handlePageLoad,
        { once: true }
      );

    }

  }


  /* ====================================================
     08.2 INTRO COMPLETION EVENT

     Triggered after:

     1. Website resources settle.
     2. Loading progress reaches 100%.
     3. Quantum Orbit rings dissolve.
     4. CTPL logo flies into navbar.
     5. Loading screen disappears.
  ==================================================== */

  private readonly handleIntroCompleted = (): void => {

    if (
      this.destroyed ||
      this.isIntroActive()
    ) {
      return;
    }


    /* REMOVE UNNECESSARY DOCUMENT LOAD LISTENER */

    this.document.defaultView?.removeEventListener(
      'load',
      this.handlePageLoad
    );


    /* START WEBSITE READINESS CHECK */

    this.handlePageLoad();

  };


  /* ====================================================
     08.3 WEBSITE LOAD COMPLETION

     Wait for two rendered frames after the intro.

     This ensures the actual website and navbar
     have been rendered before showing the popup.
  ==================================================== */

  private readonly handlePageLoad = (): void => {

    if (
      this.destroyed ||
      this.pageReady ||
      this.isIntroActive() ||
      this.renderFrame !== undefined
    ) {
      return;
    }

    const win = this.document.defaultView;

    if (!win) {
      return;
    }

    this.renderFrame = win.requestAnimationFrame(() => {

      this.renderFrame = win.requestAnimationFrame(() => {

        this.renderFrame = undefined;

        if (
          this.destroyed ||
          this.isIntroActive()
        ) {
          return;
        }


        /* WEBSITE IS NOW READY */

        this.pageReady = true;


        /* SCHEDULE AUTOMATIC ADVERTISEMENT */

        this.schedulePopup();

      });

    });

  };


  /* ====================================================
     09. AUTOMATIC HOMEPAGE POPUP
  ==================================================== */

  private isHomePage(): boolean {

    const path = this.router.url
      .split(/[?#]/)[0]
      .replace(/\/+$/, '');

    return path === '' || path === '/home';

  }


  private schedulePopup(): void {

    if (
      this.destroyed ||
      !this.pageReady ||
      this.isIntroActive() ||
      !this.router.navigated ||
      this.popupScheduled ||
      this.visible() ||
      !this.isHomePage() ||
      !this.settings.enabled ||
      !this.offers.length ||
      this.isCampaignExpired() ||
      this.hasDismissedCampaign()
    ) {
      return;
    }


    /* PREVENT DUPLICATE AUTOMATIC ADVERTISEMENTS */

    this.popupScheduled = true;


    /* ================================================
       START POPUP DELAY ONLY AFTER INTRO COMPLETION
    ================================================ */

    this.popupTimer = setTimeout(() => {

      this.popupTimer = undefined;


      /* RECHECK CURRENT ROUTE AND INTRO STATUS */

      if (
        !this.isHomePage() ||
        this.isIntroActive()
      ) {

        this.popupScheduled = false;

        return;

      }


      /* OPEN AUTOMATIC ADVERTISEMENT */

      this.openPopup(false);

    }, this.settings.popupDelay);

  }


  /* ====================================================
     10. GLOBAL SPECIAL OFFERS BUTTON

     Opens the advertisement on the current page.

     Does not redirect the visitor to the homepage.
  ==================================================== */

  private readonly handleManualOpen = (): void => {

    if (
      this.destroyed ||
      this.visible() ||
      this.closing() ||
      this.isIntroActive() ||
      !this.settings.enabled ||
      !this.offers.length ||
      this.isCampaignExpired()
    ) {
      return;
    }

    this.popupScheduled = true;

    if (this.popupTimer !== undefined) {

      clearTimeout(this.popupTimer);

      this.popupTimer = undefined;

    }


    /* OPEN MANUALLY */

    this.openPopup(true);

  };


  /* ====================================================
     11. FIND SPECIAL OFFERS BUTTON
  ==================================================== */

  private findSpecialOfferButton(): HTMLElement | null {

    const navbarButton =
      this.document.querySelector<HTMLElement>(
        'button.special-offers-button'
      );

    if (navbarButton) {
      return navbarButton;
    }

    const elements = Array.from(
      this.document.querySelectorAll<HTMLElement>(
        'button, a, [role="button"]'
      )
    );

    return elements.find(element => {

      const text = element.textContent
        ?.trim()
        .toLowerCase();

      return text?.startsWith('special offers') ?? false;

    }) ?? null;

  }


  /* ====================================================
     12. CAMPAIGN EXPIRY
  ==================================================== */

  private isCampaignExpired(): boolean {

    const expiryDate = Date.parse(
      this.settings.validUntil
    );

    return (
      !Number.isFinite(expiryDate) ||
      Date.now() > expiryDate
    );

  }


  /* ====================================================
     13. CHECK SAVED DISMISSAL PREFERENCE
  ==================================================== */

  private hasDismissedCampaign(): boolean {

    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }

    try {

      return (
        localStorage.getItem(
          this.dismissalStorageKey
        ) === 'true'
      );

    } catch {

      return false;

    }

  }


  /* ====================================================
     14. DON'T SHOW AGAIN CHECKBOX

     Saved dismissal applies only to automatic popup.

     Manual Special Offers remains available.
  ==================================================== */

  setDontShowAgain(checked: boolean): void {

    this.dontShowAgain.set(checked);

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    try {

      if (checked) {

        localStorage.setItem(
          this.dismissalStorageKey,
          'true'
        );

      } else {

        localStorage.removeItem(
          this.dismissalStorageKey
        );

      }

    } catch {

      // Continue if browser storage is unavailable.

    }

  }


  /* ====================================================
     15. AUTOMATIC PRODUCT ROTATION
  ==================================================== */

  private startAutoProductRotation(): void {

    if (
      this.manuallyOpened() ||
      this.offers.length <= 1
    ) {
      return;
    }

    if (this.autoSlideTimer !== undefined) {

      clearInterval(this.autoSlideTimer);

      this.autoSlideTimer = undefined;

    }

    this.autoSlideTimer = setInterval(() => {

      if (
        !this.visible() ||
        this.closing() ||
        this.autoFlyAway() ||
        this.manuallyOpened()
      ) {
        return;
      }

      const nextIndex =
        (this.activeIndex() + 1) % this.offers.length;

      this.activeIndex.set(nextIndex);

    }, this.autoSlideInterval);

  }


  /* ====================================================
     16. OPEN ADVERTISEMENT POPUP
  ==================================================== */

  private openPopup(manual: boolean = false): void {

    if (
      this.destroyed ||
      this.visible() ||
      this.isIntroActive() ||
      !this.settings.enabled ||
      !this.offers.length ||
      this.isCampaignExpired()
    ) {
      return;
    }


    /* AUTOMATIC POPUP MUST OPEN ONLY ON HOMEPAGE */

    if (!manual && !this.isHomePage()) {
      return;
    }


    /* DISMISSAL APPLIES ONLY TO AUTOMATIC POPUP */

    if (!manual && this.hasDismissedCampaign()) {
      return;
    }


    /* CLEAR PREVIOUS TIMERS */

    this.clearTimers();


    /* RESET ADVERTISEMENT STATES */

    this.activeIndex.set(0);

    this.elapsed.set(0);

    this.closing.set(false);

    this.autoFlyAway.set(false);

    this.manuallyOpened.set(manual);


    if (!manual) {

      this.dontShowAgain.set(
        this.hasDismissedCampaign()
      );

    }


    /* ================================================
       START ADVERTISEMENT

       The countdown begins only when the
       advertisement is actually opened.
    ================================================ */

    this.popupStartedAt = performance.now();

    this.visible.set(true);


    /* AUTOMATIC SLIDESHOW */

    if (!manual) {

      this.startAutoProductRotation();

    }


    /* CLOSE BUTTON COUNTDOWN */

    this.clockTimer = setInterval(() => {

      if (!this.visible() || this.closing()) {
        return;
      }

      this.elapsed.set(
        performance.now() - this.popupStartedAt
      );

      if (this.isCampaignExpired()) {

        this.visible.set(false);

        this.clearTimers();

      }

    }, 100);

  }


  /* ====================================================
     17. GOLDEN PARTICLE DISSOLVE ANIMATION

     Desktop: 40 Particles
     Mobile : 24 Particles

     Destination:
     Original golden Special Offers navbar button.
  ==================================================== */

  private startPopupFlyAway(): void {

    if (
      !this.visible() ||
      this.autoFlyAway() ||
      this.destroyed
    ) {
      return;
    }

    const win = this.document.defaultView;


    /* FIND POPUP ELEMENT */

    const popup =
      this.document.querySelector<HTMLElement>(
        '.advertisement-popup'
      );


    /* FIND ANIMATION LAYER */

    const layer =
      popup?.closest<HTMLElement>(
        '.advertisement-layer'
      );


    /* FIND DESTINATION BUTTON */

    const target = this.findSpecialOfferButton();


    /* REDUCED MOTION ACCESSIBILITY */

    const reducedMotion = win?.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches ?? false;


    /* FALLBACK DURATION */

    let duration = reducedMotion ? 0 : 350;

    let hasParticles = false;


    /* ================================================
       CALCULATE PARTICLE POSITIONS
    ================================================ */

    if (
      win &&
      popup &&
      layer &&
      target &&
      !reducedMotion
    ) {

      const source =
        popup.getBoundingClientRect();

      const destination =
        target.getBoundingClientRect();

      const bounds =
        layer.getBoundingClientRect();

      const targetX =
        destination.left + destination.width / 2;

      const targetY =
        destination.top + destination.height / 2;

      const targetStyle =
        win.getComputedStyle(target);


      /* VALIDATE TARGET BUTTON */

      if (
        source.width > 0 &&
        source.height > 0 &&
        destination.width > 0 &&
        destination.height > 0 &&
        targetX >= 0 &&
        targetX <= win.innerWidth &&
        targetY >= 0 &&
        targetY <= win.innerHeight &&
        targetStyle.visibility === 'visible' &&
        targetStyle.opacity !== '0'
      ) {


        /* RESPONSIVE PARTICLE COUNT */

        const mobile = win.innerWidth <= 600;

        const columns = mobile ? 4 : 8;

        const rows = mobile ? 6 : 5;


        /* METALLIC GOLD COLOUR PALETTE */

        const palette = [
          '#D4AF37',
          '#F5DEAB',
          '#E5C76B',
          '#FFF2C5',
          '#C9A44C',
          '#7C3AED'
        ];


        /* ============================================
           GENERATE GOLDEN PARTICLES
        ============================================ */

        this.goldenParticles.set(

          Array.from(

            { length: columns * rows },

            (_, id) => {

              const x =
                source.left +
                (
                  (
                    id % columns +
                    .2 +
                    Math.random() * .6
                  ) / columns
                ) * source.width;


              const y =
                source.top +
                (
                  (
                    Math.floor(id / columns) +
                    .2 +
                    Math.random() * .6
                  ) / rows
                ) * source.height;


              const size =
                3 + Math.random() * 5;


              const delay =
                Math.round(Math.random() * 160);


              return {

                id,

                x: x - bounds.left - size / 2,

                y: y - bounds.top - size / 2,

                dx: `${targetX - x}px`,

                dy: `${targetY - y}px`,

                scatterX:
                  `${(Math.random() - .5) * 60}px`,

                scatterY:
                  `${(Math.random() - .5) * 60}px`,

                size,

                colour:
                  palette[id % palette.length],

                delay,

                duration: 950 - delay

              };

            }

          )

        );

        hasParticles = true;

        duration = 1000;

      }

    }


    /* START GOLDEN DISSOLVE */

    this.autoFlyAway.set(true);


    /* ================================================
       REMOVE POPUP AFTER PARTICLE ARRIVAL
    ================================================ */

    this.flyAwayTimer = setTimeout(() => {

      this.visible.set(false);

      this.goldenParticles.set([]);

      this.autoFlyAway.set(false);

      this.closing.set(false);

      this.manuallyOpened.set(false);

      this.flyAwayTimer = undefined;


      /* ==============================================
         GOLDEN BORDER LANDING EFFECT

         No Ribbon
         No NEW Badge
         No Button Movement
         No Background Brightness
      ============================================== */

      if (
        hasParticles &&
        target?.isConnected &&
        typeof target.animate === 'function'
      ) {

        const originalShadow =
          win?.getComputedStyle(target).boxShadow ?? 'none';

        target.animate(

          [

            {
              boxShadow: originalShadow
            },

            {
              boxShadow:
                '0 0 5px #FFDA65, ' +
                '0 0 12px rgba(212,175,55,.55), ' +
                '0 0 18px rgba(212,175,55,.20)'
            },

            {
              boxShadow: originalShadow
            }

          ],

          {
            duration: 450,
            easing: 'ease-in-out'
          }

        );

      }

    }, duration);

  }


  /* ====================================================
     18. PREVIOUS PRODUCT
  ==================================================== */

  goToPreviousSlide(): void {

    if (
      !this.visible() ||
      !this.manuallyOpened() ||
      this.closing() ||
      this.autoFlyAway() ||
      this.offers.length <= 1
    ) {
      return;
    }

    const previousIndex = (
      this.activeIndex() - 1 + this.offers.length
    ) % this.offers.length;

    this.activeIndex.set(previousIndex);

  }


  /* ====================================================
     19. NEXT PRODUCT
  ==================================================== */

  goToNextSlide(): void {

    if (
      !this.visible() ||
      !this.manuallyOpened() ||
      this.closing() ||
      this.autoFlyAway() ||
      this.offers.length <= 1
    ) {
      return;
    }

    const nextIndex = (
      this.activeIndex() + 1
    ) % this.offers.length;

    this.activeIndex.set(nextIndex);

  }


  /* ====================================================
     20. SLIDE PROGRESS
  ==================================================== */

  getSlideProgress(index: number): number {

    return index === this.activeIndex() ? 100 : 0;

  }


  /* ====================================================
     21. FORMAT SLIDE NUMBER
  ==================================================== */

  formatSlideNumber(value: number): string {

    return String(value).padStart(2, '0');

  }


  /* ====================================================
     22. CLOSE POPUP
  ==================================================== */

  closePopup(): void {

    if (
      !this.visible() ||
      this.closing() ||
      this.autoFlyAway()
    ) {
      return;
    }

    if (
      !this.manuallyOpened() &&
      !this.autoCloseEnabled()
    ) {
      return;
    }

    this.closing.set(true);

    this.clearTimers();

    this.startPopupFlyAway();

  }


  /* ====================================================
     23. PRODUCT NAVIGATION
  ==================================================== */

  onAdvertisementNavigation(): void {

    this.clearTimers();

    this.visible.set(false);

    this.closing.set(false);

    this.autoFlyAway.set(false);

    this.manuallyOpened.set(false);

  }


  /* ====================================================
     24. CLEAR ALL TIMERS AND PARTICLES
  ==================================================== */

  private clearTimers(): void {

    this.goldenParticles.set([]);


    /* AUTOMATIC POPUP TIMER */

    if (this.popupTimer !== undefined) {

      clearTimeout(this.popupTimer);

      this.popupTimer = undefined;

    }


    /* COUNTDOWN TIMER */

    if (this.clockTimer !== undefined) {

      clearInterval(this.clockTimer);

      this.clockTimer = undefined;

    }


    /* PRODUCT ROTATION TIMER */

    if (this.autoSlideTimer !== undefined) {

      clearInterval(this.autoSlideTimer);

      this.autoSlideTimer = undefined;

    }


    /* PARTICLE ANIMATION TIMER */

    if (this.flyAwayTimer !== undefined) {

      clearTimeout(this.flyAwayTimer);

      this.flyAwayTimer = undefined;

    }


    /* RENDER FRAME */

    if (this.renderFrame !== undefined) {

      this.document.defaultView?.cancelAnimationFrame(
        this.renderFrame
      );

      this.renderFrame = undefined;

    }

  }


  /* ====================================================
     25. COMPONENT CLEANUP
  ==================================================== */

  ngOnDestroy(): void {

    this.destroyed = true;


    /* REMOVE ROUTER SUBSCRIPTION */

    this.routeSubscription?.unsubscribe();

    this.routeSubscription = undefined;


    /* REMOVE GLOBAL EVENT LISTENERS */

    if (isPlatformBrowser(this.platformId)) {

      const win = this.document.defaultView;


      /* DOCUMENT LOAD LISTENER */

      win?.removeEventListener(
        'load',
        this.handlePageLoad
      );


      /* QUANTUM ORBIT COMPLETION LISTENER */

      win?.removeEventListener(
        'ctpl-intro-completed',
        this.handleIntroCompleted
      );


      /* GLOBAL SPECIAL OFFERS LISTENER */

      win?.removeEventListener(
        'ctpl-open-special-offers',
        this.handleManualOpen
      );

    }


    /* CLEAR ACTIVE TIMERS */

    this.clearTimers();

  }

}


/* ======================================================
   END — CTPL GLOBAL PRODUCT ADVERTISEMENT POPUP
====================================================== */