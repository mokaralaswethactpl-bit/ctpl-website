/* ======================================================
   CTPL PRODUCT ADVERTISEMENT POPUP

   Automatic Homepage Advertisement
   Manual Navbar Advertisement
   Smooth Zoom Animation
   Automatic Product Slideshow
   Manual Product Navigation
   Close Countdown
   Campaign Validity
   Temporary In-Memory Dismissal Preference

   Dismissal resets on website reload.
====================================================== */


// ======================================================
// 01. ANGULAR IMPORTS
// ======================================================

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

import { RouterLink } from '@angular/router';


// ======================================================
// 02. ADVERTISEMENT CONFIGURATION
// ======================================================

import {
  PRODUCT_OFFERS,
  ADVERTISEMENT_SETTINGS
} from './advertisement.config';


// ======================================================
// 03. TEMPORARY DISMISSAL PREFERENCE
//
// Shared across Angular component instances.
//
// Angular page navigation : Preference retained
// Website refresh         : Preference reset
// New browser tab         : Preference reset
//
// No localStorage.
// No sessionStorage.
// No cookies.
// ======================================================

const dismissedCampaigns = new Set<string>();


// ======================================================
// 04. COMPONENT CONFIGURATION
// ======================================================

@Component({
  selector: 'app-advertisement-popup',

  standalone: true,

  imports: [RouterLink],

  templateUrl: './advertisement-popup.html',

  styleUrl: './advertisement-popup.scss'
})

export class AdvertisementPopupComponent
  implements OnInit, OnDestroy {


  // ====================================================
  // 05. PLATFORM AND CONFIGURATION
  // ====================================================

  private readonly platformId = inject(PLATFORM_ID);

  private readonly document = inject(DOCUMENT);

  readonly settings = ADVERTISEMENT_SETTINGS;

  readonly offers = PRODUCT_OFFERS.filter(
    offer => offer.enabled
  );

  readonly slideDuration = Math.max(
    1,
    this.settings.closeDelay /
    Math.max(1, this.offers.length)
  );

  private readonly campaignId =
    this.settings.campaignId;


  // ====================================================
  // 06. POPUP STATE
  // ====================================================

  readonly visible = signal(false);

  readonly closing = signal(false);

  readonly activeIndex = signal(0);

  readonly elapsed = signal(0);

  readonly slideElapsed = signal(0);

  readonly dontShowAgain = signal(false);

  readonly manuallyOpened = signal(false);


  // ====================================================
  // 07. CURRENT PRODUCT OFFER
  // ====================================================

  readonly currentOffer = computed(() =>
    this.offers[this.activeIndex()]
  );


  // ====================================================
  // 08. CLOSE BUTTON COUNTDOWN
  // ====================================================

  readonly remainingSeconds = computed(() => {

    // Manual advertisements can be closed immediately.

    if (this.manuallyOpened()) {

      return 0;

    }

    return Math.max(
      0,
      Math.ceil(
        (this.settings.closeDelay - this.elapsed()) / 1000
      )
    );

  });


  readonly canClose = computed(() =>

    this.manuallyOpened() ||
    this.elapsed() >= this.settings.closeDelay

  );


  // ====================================================
  // 09. TIMER REFERENCES
  // ====================================================

  private popupTimer?: ReturnType<typeof setTimeout>;

  private clockTimer?: ReturnType<typeof setInterval>;

  private closeTimer?: ReturnType<typeof setTimeout>;

  private renderFrame?: number;

  private popupStartedAt = 0;

  private slideStartedAt = 0;

  private popupScheduled = false;

  private destroyed = false;


  // ====================================================
  // 10. INITIALIZE ADVERTISEMENT
  // ====================================================

  ngOnInit(): void {

    // Prevent browser APIs from running on the server.

    if (!isPlatformBrowser(this.platformId)) {

      return;

    }


    // Check whether advertisement is enabled.

    if (
      !this.settings.enabled ||
      !this.offers.length ||
      this.isCampaignExpired()
    ) {

      return;

    }


    // Register the Special Offers navbar button.
    // Manual opening remains available even if the
    // automatic advertisement has been dismissed.

    this.document.defaultView?.addEventListener(
      'ctpl-open-special-offers',
      this.handleManualOpen
    );


    // Check temporary dismissal preference.

    if (this.hasDismissedCampaign()) {

      return;

    }


    // Check whether the homepage has already loaded.

    if (this.document.readyState === 'complete') {

      this.handlePageLoad();

      return;

    }


    // Otherwise wait for browser loading to complete.

    this.document.defaultView?.addEventListener(
      'load',
      this.handlePageLoad,
      { once: true }
    );

  }


  // ====================================================
  // 11. HOMEPAGE LOAD COMPLETION
  // ====================================================

  private readonly handlePageLoad = (): void => {

    if (
      this.destroyed ||
      this.popupScheduled ||
      this.visible()
    ) {

      return;

    }


    const win = this.document.defaultView;

    if (!win) {

      return;

    }


    // Allow homepage rendering before starting
    // the configured advertisement delay.

    this.renderFrame = win.requestAnimationFrame(() => {

      this.renderFrame = win.requestAnimationFrame(() => {

        this.renderFrame = undefined;

        if (!this.destroyed) {

          this.schedulePopup();

        }

      });

    });

  };


  // ====================================================
  // 12. AUTOMATIC POPUP DELAY
  // ====================================================

  private schedulePopup(): void {

    if (
      this.destroyed ||
      this.popupScheduled ||
      this.visible() ||
      this.isCampaignExpired() ||
      this.hasDismissedCampaign()
    ) {

      return;

    }


    this.popupScheduled = true;


    // Use delay configured in advertisement.config.ts.

    this.popupTimer = setTimeout(() => {

      this.popupTimer = undefined;

      this.openPopup(false);

    }, this.settings.popupDelay);

  }


  // ====================================================
  // 13. MANUAL POPUP FROM NAVBAR
  // ====================================================

  private readonly handleManualOpen = (): void => {

    if (
      this.destroyed ||
      this.visible() ||
      this.closing() ||
      !this.settings.enabled ||
      !this.offers.length ||
      this.isCampaignExpired()
    ) {

      return;

    }


    // Prevent a duplicate automatic popup.

    this.popupScheduled = true;


    // Open immediately when Special Offers is clicked.
    // Temporary dismissal does not block manual opening.

    this.openPopup(true);

  };


  // ====================================================
  // 14. CHECK CAMPAIGN EXPIRY
  // ====================================================

  private isCampaignExpired(): boolean {

    const expiryDate = Date.parse(
      this.settings.validUntil
    );

    return (
      !Number.isFinite(expiryDate) ||
      Date.now() > expiryDate
    );

  }


  // ====================================================
  // 15. CHECK TEMPORARY DISMISSAL PREFERENCE
  //
  // The preference is stored only in JavaScript memory.
  // It survives Angular navigation but not page reload.
  // ====================================================

  private hasDismissedCampaign(): boolean {

    if (!isPlatformBrowser(this.platformId)) {

      return false;

    }

    return dismissedCampaigns.has(
      this.campaignId
    );

  }


  // ====================================================
  // 16. SAVE TEMPORARY DISMISSAL PREFERENCE
  // ====================================================

  private saveDismissPreference(): void {

    if (!isPlatformBrowser(this.platformId)) {

      return;

    }


    if (this.dontShowAgain()) {

      // Suppress automatic advertisements until
      // the website is refreshed or reloaded.

      dismissedCampaigns.add(
        this.campaignId
      );

    } else {

      // Allow advertisements on future homepage visits.

      dismissedCampaigns.delete(
        this.campaignId
      );

    }

  }


  // ====================================================
  // 17. DON'T SHOW ME AGAIN CHECKBOX
  // ====================================================

  setDontShowAgain(checked: boolean): void {

    // Update checkbox state.

    this.dontShowAgain.set(checked);


    // Save preference immediately.
    // This also works if the user navigates away
    // without pressing the popup close button.

    this.saveDismissPreference();

  }


  // ====================================================
  // 18. OPEN POPUP WITH SMOOTH ZOOM
  // ====================================================

  private openPopup(manual: boolean = false): void {

    if (
      this.destroyed ||
      this.visible() ||
      !this.settings.enabled ||
      !this.offers.length ||
      this.isCampaignExpired()
    ) {

      return;

    }


    // Temporary dismissal only affects automatic opening.
    // Special Offers can reopen an active campaign.

    if (!manual && this.hasDismissedCampaign()) {

      return;

    }


    // Clear previously scheduled timers.

    this.clearTimers();


    // Reset advertisement states.

    this.activeIndex.set(0);

    this.elapsed.set(0);

    this.slideElapsed.set(0);

    this.closing.set(false);

    this.manuallyOpened.set(manual);


    // Restore checkbox state for the current website visit.

    this.dontShowAgain.set(
      this.hasDismissedCampaign()
    );


    // Initialize independent countdown timers.

    const now = performance.now();

    this.popupStartedAt = now;

    this.slideStartedAt = now;


    // Display the popup.
    // Existing SCSS plays the Smooth Zoom animation.

    this.visible.set(true);


    // Start automatic product slideshow.

    this.clockTimer = setInterval(() => {

      this.updatePopup();

    }, 50);

  }


  // ====================================================
  // 19. AUTOMATIC PRODUCT SLIDESHOW
  // ====================================================

  private updatePopup(): void {

    if (!this.visible() || this.closing()) {

      return;

    }


    // Hide advertisements when the campaign expires.

    if (this.isCampaignExpired()) {

      this.visible.set(false);

      this.clearTimers();

      return;

    }


    const now = performance.now();


    // Update the main close countdown.

    this.elapsed.set(
      now - this.popupStartedAt
    );


    // Calculate current product slide duration.

    const currentSlideElapsed =
      now - this.slideStartedAt;


    // Automatically move to the next product.

    if (currentSlideElapsed >= this.slideDuration) {

      const completedSlides = Math.floor(
        currentSlideElapsed / this.slideDuration
      );


      const nextIndex = (
        this.activeIndex() + completedSlides
      ) % this.offers.length;


      this.activeIndex.set(nextIndex);


      this.slideStartedAt +=
        completedSlides * this.slideDuration;

    }


    // Update the current slideshow progress.

    this.slideElapsed.set(

      Math.max(
        0,
        now - this.slideStartedAt
      )

    );

  }


  // ====================================================
  // 20. PREVIOUS PRODUCT ARROW
  // ====================================================

  goToPreviousSlide(): void {

    if (
      !this.visible() ||
      this.closing() ||
      this.offers.length <= 1
    ) {

      return;

    }


    const previousIndex = (

      this.activeIndex() - 1 +
      this.offers.length

    ) % this.offers.length;


    this.changeSlide(previousIndex);

  }


  // ====================================================
  // 21. NEXT PRODUCT ARROW
  // ====================================================

  goToNextSlide(): void {

    if (
      !this.visible() ||
      this.closing() ||
      this.offers.length <= 1
    ) {

      return;

    }


    const nextIndex = (

      this.activeIndex() + 1

    ) % this.offers.length;


    this.changeSlide(nextIndex);

  }


  // ====================================================
  // 22. MANUAL PRODUCT SLIDE CHANGE
  // ====================================================

  private changeSlide(index: number): void {

    this.activeIndex.set(index);

    this.slideStartedAt = performance.now();

    this.slideElapsed.set(0);


    // Manual navigation does not restart
    // the main close countdown.

  }


  // ====================================================
  // 23. SLIDESHOW PROGRESS INDICATORS
  // ====================================================

  getSlideProgress(index: number): number {

    // Completed product slides.

    if (index < this.activeIndex()) {

      return 100;

    }


    // Upcoming product slides.

    if (index > this.activeIndex()) {

      return 0;

    }


    // Current product slide progress.

    return Math.max(

      0,

      Math.min(
        100,
        (this.slideElapsed() / this.slideDuration) * 100
      )

    );

  }


  // ====================================================
  // 24. FORMAT PRODUCT SLIDE NUMBER
  // ====================================================

  formatSlideNumber(value: number): string {

    return String(value).padStart(2, '0');

  }


  // ====================================================
  // 25. CLOSE POPUP WITH SMOOTH ZOOM-OUT
  // ====================================================

  closePopup(): void {

    if (
      !this.visible() ||
      !this.canClose() ||
      this.closing()
    ) {

      return;

    }


    // Save temporary dismissal preference.

    this.saveDismissPreference();


    // Start the closing animation.

    this.closing.set(true);


    // Stop automatic slideshow and countdown.

    this.clearTimers();


    // Respect reduced-motion accessibility.

    const reducedMotion =
      this.document.defaultView?.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches ?? false;


    const animationDuration =
      reducedMotion ? 0 : 350;


    // Remove popup after closing animation completes.

    this.closeTimer = setTimeout(() => {

      this.visible.set(false);

      this.closing.set(false);

      this.manuallyOpened.set(false);

      this.closeTimer = undefined;

    }, animationDuration);

  }


  // ====================================================
  // 26. PRODUCT AND QUOTATION NAVIGATION
  // ====================================================

  onAdvertisementNavigation(): void {

    // Preserve temporary dismissal when navigating
    // to the product or quotation page.

    this.saveDismissPreference();

  }


  // ====================================================
  // 27. CLEAR ALL TIMERS
  // ====================================================

  private clearTimers(): void {


    // Clear automatic popup delay.

    if (this.popupTimer !== undefined) {

      clearTimeout(this.popupTimer);

      this.popupTimer = undefined;

    }


    // Clear slideshow and countdown.

    if (this.clockTimer !== undefined) {

      clearInterval(this.clockTimer);

      this.clockTimer = undefined;

    }


    // Clear closing animation timer.

    if (this.closeTimer !== undefined) {

      clearTimeout(this.closeTimer);

      this.closeTimer = undefined;

    }


    // Cancel pending render synchronization.

    if (this.renderFrame !== undefined) {

      this.document.defaultView?.cancelAnimationFrame(
        this.renderFrame
      );

      this.renderFrame = undefined;

    }

  }


  // ====================================================
  // 28. COMPONENT CLEANUP
  // ====================================================

  ngOnDestroy(): void {

    this.destroyed = true;


    // Remove registered browser event listeners.

    if (isPlatformBrowser(this.platformId)) {

      const win = this.document.defaultView;


      win?.removeEventListener(
        'load',
        this.handlePageLoad
      );


      win?.removeEventListener(
        'ctpl-open-special-offers',
        this.handleManualOpen
      );

    }


    // Clear all active timers.

    this.clearTimers();


    // IMPORTANT:
    //
    // Do not clear dismissedCampaigns here.
    //
    // Angular destroys this component when a user
    // navigates away from the homepage.
    //
    // The dismissal preference must remain available
    // when the user returns to the homepage.
    //
    // JavaScript memory automatically resets when
    // the complete website is refreshed.

  }

}


/* ======================================================
   END — CTPL PRODUCT ADVERTISEMENT POPUP

   Temporary In-Memory Dismissal

   Internal Page Navigation : Preference Retained
   Website Reload           : Preference Reset
   Special Offers Button    : Manual Opening Available
====================================================== */