/* ======================================================
   CTPL — AIS-140 / IS 16833 PRODUCT COMPONENT

   Original Product Information
   Unified SVG Cardboard Packaging
   Automatic Falling Lid
   Viewport Animation
====================================================== */

import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  PLATFORM_ID,
  inject
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';


/* ======================================================
   01. COMPONENT CONFIGURATION
====================================================== */

@Component({
  selector: 'app-ais-140-is-16833',

  standalone: true,

  imports: [
    RouterLink
  ],

  templateUrl: './ais.html',

  styleUrl: './ais.scss'
})


export class Ais140Is16833Component
  implements AfterViewInit, OnDestroy {


  /* ====================================================
     02. ORIGINAL PRODUCT INFORMATION
  ==================================================== */

  readonly title = 'AIS-140 / IS 16833';

  readonly eyebrow = 'VEHICLE LOCATION TRACKING';

  readonly summary = `AIS-140 and IS 16833 are standards associated with vehicle location tracking and related automotive applications in India. CTPL's solutions in this area support vehicle tracking requirements through connected device technology and integration with relevant backend systems. These solutions form part of the company's connected mobility and vehicle monitoring portfolio.`;


  /* ====================================================
     03. ORIGINAL PRODUCT IMAGE
  ==================================================== */

  readonly image = 'assets/images/tranopro.png';


  /* ====================================================
     04. SVG PACKAGING REFERENCE
  ==================================================== */

  @ViewChild('packagingFrame')
  private packagingFrame?: ElementRef<SVGSVGElement>;


  /* ====================================================
     05. PRIVATE PROPERTIES
  ==================================================== */

  private readonly platformId = inject(PLATFORM_ID);

  private observer?: IntersectionObserver;

  private animationStarted = false;


  /* ====================================================
     06. INITIALIZE VIEWPORT ANIMATION
  ==================================================== */

  ngAfterViewInit(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const svg = this.packagingFrame?.nativeElement;

    if (!svg) {
      return;
    }


    /* REDUCED MOTION ACCESSIBILITY */

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {

      svg.setCurrentTime(4);

      svg.pauseAnimations();

      return;

    }


    /* RESET AND PAUSE SVG ANIMATION */

    svg.setCurrentTime(0);

    svg.pauseAnimations();


    /* FALLBACK FOR UNSUPPORTED BROWSERS */

    if (typeof IntersectionObserver === 'undefined') {

      this.startPackagingAnimation(svg);

      return;

    }


    /* OBSERVE PACKAGING VISIBILITY */

    this.observer = new IntersectionObserver(

      entries => {

        const isVisible = entries.some(

          entry =>
            entry.isIntersecting &&
            entry.intersectionRatio >= 0.2

        );

        if (isVisible) {

          this.startPackagingAnimation(svg);

          this.observer?.disconnect();

        }

      },

      {
        threshold: 0.2
      }

    );

    this.observer.observe(svg);

  }


  /* ====================================================
     07. START AUTOMATIC PACKAGING ANIMATION
  ==================================================== */

  private startPackagingAnimation(
    svg: SVGSVGElement
  ): void {

    if (this.animationStarted) {
      return;
    }

    this.animationStarted = true;

    svg.setCurrentTime(0);

    svg.unpauseAnimations();

  }


  /* ====================================================
     08. COMPONENT CLEANUP
  ==================================================== */

  ngOnDestroy(): void {

    this.observer?.disconnect();

  }

}


/* ======================================================
   END — CTPL AIS-140 PRODUCT COMPONENT
====================================================== */