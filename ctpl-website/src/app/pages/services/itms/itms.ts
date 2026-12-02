/* ======================================================
   CTPL ITMS — COMING SOON
====================================================== */

import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  Inject,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';


// ======================================================
// 01. COMPONENT CONFIGURATION
// ======================================================

@Component({
  selector: 'app-itms',

  standalone: true,

  imports: [
    RouterLink
  ],

  templateUrl: './itms.html',
  styleUrl: './itms.scss'
})

export class ItmsComponent
  implements AfterViewInit, OnDestroy {


  // ====================================================
  // 02. ANIMATION REFERENCES
  // ====================================================

  @ViewChild('cityVisual')
  private cityVisual?: ElementRef<HTMLElement>;

  private observer?: IntersectionObserver;

  motionPaused = false;

  reducedMotion = false;


  constructor(
    @Inject(PLATFORM_ID)
    private platformId: object
  ) {}


  // ====================================================
  // 03. PAGE CONTENT
  // ====================================================

  readonly introduction =

    'An upcoming technology initiative from Containe Technologies Limited, exploring opportunities in smarter traffic operations and connected transportation infrastructure.';


  readonly announcement =

    'Further information will be shared as the initiative develops.';


  // ====================================================
  // 04. PAUSE / RESUME ANIMATION
  // ====================================================

  toggleMotion(): void {

    this.motionPaused = !this.motionPaused;

  }


  // ====================================================
  // 05. VIEWPORT ANIMATION INITIALIZATION
  // ====================================================

  ngAfterViewInit(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const visual = this.cityVisual?.nativeElement;

    if (!visual) {
      return;
    }


    // Respect accessibility preferences.

    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {

      this.reducedMotion = true;

      return;

    }


    // Fallback for unsupported browsers.

    if (typeof IntersectionObserver === 'undefined') {

      visual.classList.add(
        'itms-animation-visible'
      );

      return;

    }


    // Run animation while the scene is visible.

    this.observer = new IntersectionObserver(

      (entries) => {

        for (const entry of entries) {

          entry.target.classList.toggle(

            'itms-animation-visible',

            entry.isIntersecting

          );

        }

      },

      {
        root: null,
        threshold: 0.05
      }

    );

    this.observer.observe(visual);

  }


  // ====================================================
  // 06. CLEANUP
  // ====================================================

  ngOnDestroy(): void {

    this.observer?.disconnect();

  }

}


/* ======================================================
   END — CTPL ITMS COMPONENT
====================================================== */