/* ======================================================
   CTPL AIS-140 PRODUCT COMPONENT

   Original Product Information
   Brown Cardboard Packaging
   Automatic Box Opening
   Detachable Falling Lid
   Viewport Animation
====================================================== */


// ======================================================
// 01. ANGULAR IMPORTS
// ======================================================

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


// ======================================================
// 02. COMPONENT CONFIGURATION
// ======================================================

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


  // ====================================================
  // 03. ORIGINAL PRODUCT INFORMATION
  // ====================================================

  title = 'AIS-140 / IS 16833';

  eyebrow = 'VEHICLE LOCATION TRACKING';

  summary = `AIS-140 and IS 16833 are standards associated with vehicle location tracking and related automotive applications in India. CTPL's solutions in this area support vehicle tracking requirements through connected device technology and integration with relevant backend systems. These solutions form part of the company's connected mobility and vehicle monitoring portfolio.`;


  // ====================================================
  // 04. ORIGINAL PRODUCT IMAGE
  // ====================================================

  image = 'assets/images/tranopro.png';


  // ====================================================
  // 05. PACKAGING ELEMENT REFERENCE
  // ====================================================

  @ViewChild('packagingFrame')
  private packagingFrame?: ElementRef<HTMLElement>;


  // ====================================================
  // 06. PRIVATE PROPERTIES
  // ====================================================

  private readonly platformId = inject(PLATFORM_ID);

  private observer?: IntersectionObserver;


  // ====================================================
  // 07. INITIALIZE AUTOMATIC BOX OPENING
  // ====================================================

  ngAfterViewInit(): void {


    // Execute only in the browser.

    if (!isPlatformBrowser(this.platformId)) {

      return;

    }


    // Get the packaging animation element.

    const frame = this.packagingFrame?.nativeElement;


    // Accessibility and browser support.

    if (
      !frame ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {

      return;

    }


    // Initially display the closed cardboard box.

    frame.classList.add(
      'is-packaging-ready'
    );


    // Observe the product image section.

    this.observer = new IntersectionObserver(

      entries => {

        const isVisible = entries.some(

          entry =>
            entry.isIntersecting &&
            entry.intersectionRatio >= 0.2

        );


        // Start animation when the section is visible.

        if (isVisible) {

          frame.classList.add(
            'is-packaging-active'
          );


          // Stop observing after animation starts.
          // This prevents continuous repetition.

          this.observer?.disconnect();

        }

      },

      {
        threshold: 0.2
      }

    );


    // Begin viewport observation.

    this.observer.observe(frame);

  }


  // ====================================================
  // 08. COMPONENT CLEANUP
  // ====================================================

  ngOnDestroy(): void {

    this.observer?.disconnect();

  }

}


/* ======================================================
   END — CTPL AIS-140 PRODUCT COMPONENT
====================================================== */