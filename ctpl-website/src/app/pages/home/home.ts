/* ======================================================
   CTPL HOME PAGE

   Product Navigation
   Service Navigation
   Experience Counter
   Product Slideshow
   Stakeholder Navigation

   Advertisement Popup:
   Managed globally through app.ts and app.html
====================================================== */


// ======================================================
// 01. ANGULAR IMPORTS
// ======================================================

import {
  Component,
  AfterViewInit,
  OnDestroy,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';


// ======================================================
// 02. DATA AND DIRECTIVE IMPORTS
// ======================================================

import { products, services } from '../../content';

import { RevealDirective } from '../../reveal.directive';


// ======================================================
// 03. COMPONENT IMPORTS
// ======================================================

import {
  ProductSlideshowComponent
} from './product-slideshow/product-slideshow';


// ======================================================
// 04. HOME COMPONENT CONFIGURATION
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

export class HomeComponent
  implements AfterViewInit, OnDestroy {


  // ====================================================
  // 05. PRODUCT PAGE NAVIGATION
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
  // 06. SERVICE PAGE NAVIGATION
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


    // Alternative slug names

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
  // 07. PRODUCT AND SERVICE DATA
  // ====================================================

  readonly products = products;

  readonly services = services;


  // ====================================================
  // 08. INTERACTIVE GRID BACKGROUND
  // ====================================================

  readonly gridCells = Array.from(

    { length: 600 },

    (_, i) => i

  );


  // ====================================================
  // 09. EXPERIENCE COUNTER CONFIGURATION
  // ====================================================

  readonly experience = signal(1);

  private readonly totalExperience = 18;

  private readonly counterInterval = 90;

  private experienceObserver?: IntersectionObserver;

  private experienceTimer?: ReturnType<typeof setInterval>;

  private experienceAnimated = false;


  // ====================================================
  // 10. EXPLORE CTPL
  // LUXURY AMETHYST GLASS CARDS
  // ====================================================

  readonly pathways = [


    // ==========================================
    // INVESTOR RELATIONS
    // ==========================================

    {

      no: '01',

      slug: 'corporate-information',

      name: 'Investor relations',

      desc:
        'Corporate information, governance, reports and disclosures.'

    },


    // ==========================================
    // DEALER CENTRE
    // ==========================================

    {

      no: '02',

      slug: 'dealer-enquiry',

      name: 'Dealer centre',

      desc:
        'Enquiries, VLTD validity, service centres and approvals.'

    },


    // ==========================================
    // CUSTOMER CENTRE
    // ==========================================

    {

      no: '03',

      slug: 'customer-centre',

      name: 'Customer centre',

      desc:
        'Support resources and assistance for CTPL customers.'

    }

  ];


  // ====================================================
  // 11. EXPERIENCE COUNTER ANIMATION
  // COUNT FROM 1 TO 18
  // ====================================================

  startExperienceCounter(): void {


    // Prevent duplicate counter animations.

    if (this.experienceAnimated) {

      return;

    }


    this.experienceAnimated = true;

    this.experience.set(1);


    // Increase the experience value gradually.

    this.experienceTimer = setInterval(() => {

      this.experience.update(value =>

        Math.min(value + 1, this.totalExperience)

      );


      // Stop when the counter reaches 18.

      if (this.experience() >= this.totalExperience) {

        this.stopExperienceCounter();

      }

    }, this.counterInterval);

  }


  // ====================================================
  // 12. STOP EXPERIENCE COUNTER
  // ====================================================

  private stopExperienceCounter(): void {

    if (this.experienceTimer !== undefined) {

      clearInterval(this.experienceTimer);

      this.experienceTimer = undefined;

    }

  }


  // ====================================================
  // 13. INITIALIZE HOMEPAGE ANIMATIONS
  // ====================================================

  ngAfterViewInit(): void {


    // Prevent browser APIs from running on the server.

    if (typeof window === 'undefined') {

      return;

    }


    // Initialize the experience counter animation.

    this.initializeExperienceAnimation();

  }


  // ====================================================
  // 14. START COUNTER WHEN SECTION IS VISIBLE
  // ====================================================

  private initializeExperienceAnimation(): void {


    // Find the experience section.

    const experienceCard = document.querySelector(

      '.experience-glass-card'

    );


    // Fallback if the experience card is unavailable.

    if (!experienceCard) {

      this.experience.set(this.totalExperience);

      return;

    }


    // Respect reduced-motion accessibility.

    const reducedMotion = window.matchMedia(

      '(prefers-reduced-motion: reduce)'

    ).matches;


    if (reducedMotion) {

      this.experience.set(this.totalExperience);

      return;

    }


    // Fallback for unsupported browsers.

    if (!('IntersectionObserver' in window)) {

      this.experience.set(this.totalExperience);

      return;

    }


    // Start the counter when the card enters the viewport.

    this.experienceObserver = new IntersectionObserver(

      (entries) => {

        const isVisible = entries.some(

          entry => entry.isIntersecting

        );


        if (isVisible) {

          this.experienceObserver?.disconnect();

          this.startExperienceCounter();

        }

      },

      {

        threshold: 0.1

      }

    );


    // Observe the experience section.

    this.experienceObserver.observe(experienceCard);

  }


  // ====================================================
  // 15. COMPONENT CLEANUP
  // ====================================================

  ngOnDestroy(): void {


    // Disconnect the experience observer.

    this.experienceObserver?.disconnect();


    // Stop any running counter timer.

    this.stopExperienceCounter();

  }

}


/* ======================================================
   END — CTPL HOME PAGE
====================================================== */