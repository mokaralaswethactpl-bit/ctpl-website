
import {
  Component,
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


  // =====================================
  // PRODUCT PAGE NAVIGATION
  // =====================================

  readonly productRoutes: Record<string, string> = {

    'motoreye-efrt': '/products/motoreye',
    'limits-epi': '/products/limits',
    'geo-limits-gsld': '/products/gsld',
    'ais-140-is16833': '/products/ais',
    'embedded-esim': '/products/e-sim',
    'tranogo-4g': '/products/TRANOGO-4G'

  };


  getProductRoute(slug: string): string {

    return this.productRoutes[slug] ?? '/page/' + slug;

  }


  // =====================================
  // SERVICE PAGE NAVIGATION
  // =====================================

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


  // =====================================
  // PRODUCT AND SERVICE DATA
  // =====================================

  readonly products = products;

  readonly services = services;


  // =====================================
  // INTERACTIVE GRID BACKGROUND
  // =====================================

  readonly gridCells = Array.from(
    { length: 600 },
    (_, i) => i
  );


  // =====================================
  // EXPERIENCE COUNTER CONFIGURATION
  // =====================================

  readonly experience = signal(1);

  private readonly totalExperience = 18;

  private readonly counterInterval = 90;

  private experienceObserver?: IntersectionObserver;

  private experienceTimer?: ReturnType<typeof setInterval>;

  private experienceAnimated = false;


  // =====================================
  // EXPLORE CTPL
  // LUXURY AMETHYST GLASS CARDS
  // =====================================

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


  // =====================================
  // EXPERIENCE COUNTER ANIMATION
  // COUNT FROM 1 TO 18
  // =====================================

  startExperienceCounter(): void {

    if (this.experienceAnimated) {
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


  // =====================================
  // STOP EXPERIENCE COUNTER
  // =====================================

  private stopExperienceCounter(): void {

    if (this.experienceTimer !== undefined) {

      clearInterval(this.experienceTimer);

      this.experienceTimer = undefined;

    }

  }


  // =====================================
  // INITIALIZE HOMEPAGE ANIMATIONS
  // =====================================

  ngAfterViewInit(): void {

    if (typeof window === 'undefined') {
      return;
    }

    this.initializeExperienceAnimation();

  }


  // =====================================
  // START COUNTER WHEN SECTION IS VISIBLE
  // =====================================

  private initializeExperienceAnimation(): void {

    const experienceCard = document.querySelector(
      '.experience-glass-card'
    );

    if (!experienceCard) {

      this.experience.set(this.totalExperience);

      return;

    }


    // Respect reduced-motion accessibility

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {

      this.experience.set(this.totalExperience);

      return;

    }


    // Fallback for unsupported browsers

    if (!('IntersectionObserver' in window)) {

      this.experience.set(this.totalExperience);

      return;

    }


    // Start animation when the card enters the viewport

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


    this.experienceObserver.observe(experienceCard);

  }


  // =====================================
  // CLEAN UP WHEN LEAVING HOMEPAGE
  // =====================================

  ngOnDestroy(): void {

    this.experienceObserver?.disconnect();

    this.stopExperienceCounter();

  }

}
