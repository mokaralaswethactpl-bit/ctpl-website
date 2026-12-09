/* ======================================================
   CTPL MAIN APPLICATION

   Navigation
   Dynamic Services Menu
   Mobile Navigation
   Search Integration
   Global Special Offers Advertisement
   WhatsApp Contact Popup
   Footer Functionality
====================================================== */


// ======================================================
// 01. ANGULAR IMPORTS
// ======================================================

import {
  Component,
  HostListener
} from '@angular/core';

import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';


// ======================================================
// 02. COMPONENT IMPORTS
// ======================================================

import { CtplIntro } from './pages/components/ctpl-intro/ctpl-intro';

import { SearchComponent } from './pages/search/search';

import {
  AdvertisementPopupComponent
} from './pages/home/advertisement-popup/advertisement-popup';


// ======================================================
// 03. CENTRALIZED WEBSITE CONTENT
// ======================================================

import { services } from './content';


// ======================================================
// 04. ROOT APPLICATION COMPONENT
// ======================================================

@Component({

  selector: 'app-root',

  imports: [

    RouterOutlet,

    RouterLink,

    RouterLinkActive,

    SearchComponent,

    CtplIntro,

    AdvertisementPopupComponent

  ],

  templateUrl: './app.html',

  styleUrl: './app.scss'

})

export class App {


  // ====================================================
  // 05. APPLICATION STATE
  // ====================================================

  activeMenu: string = '';

  mobileMenu: boolean = false;

  whatsappPopupOpen: boolean = false;

  currentYear = new Date().getFullYear();


  // ====================================================
  // 06. MAIN NAVIGATION MENU
  // ====================================================

  menus = [


    // ==========================================
    // ABOUT
    // ==========================================

    {

      name: 'About',

      path: '/page/about',

      children: [

        {
          name: 'Our Story',
          path: '/page/our-story'
        },

        {
          name: 'Vision, Mission & Values',
          path: '/page/vision-mission-values'
        },

        {
          name: 'Strength & Infrastructure',
          path: '/page/strength-infrastructure'
        },

        {
          name: 'Market Presence',
          path: '/page/market-presence'
        }

      ]

    },


    // ==========================================
    // PRODUCTS
    // ==========================================

    {

      name: 'Products',

      path: '/products',

      children: [

        {
          name: 'AIS-140 / IS 16833',
          path: '/products/ais'
        },

        {
          name: 'Embedded e-SIM',
          path: '/products/e-sim'
        },

        {
          name: 'LIMITS',
          path: '/products/limits'
        },

        {
          name: 'Motoreye',
          path: '/products/motoreye'
        },

        {
          name: 'TRANOGO-4G',
          path: '/products/tranogo-4g'
        }

      ]

    },


    // ==========================================
    // SERVICES — DYNAMIC MENU
    // ==========================================

    {

      name: 'Services',

      path: '/services',

      children: services.map(service => ({

        name: service.title,

        path: `/services/${service.slug}`

      }))

    },


    // ==========================================
    // INVESTORS
    // ==========================================

    {

      name: 'Investors',

      path: '/page/investors',

      children: [

        {
          name: 'Corporate Governance',
          path: '/page/corporate-governance'
        },

        {
          name: 'Corporate Information',
          path: '/page/corporate-information'
        },

        {
          name: 'IPO',
          path: '/page/ipo'
        },

        {
          name: 'Results',
          path: '/page/results-reports'
        },

        {
          name: 'Rights Issue',
          path: '/page/rights-issue'
        },

        {
          name: 'Shareholdings',
          path: '/page/shareholdings'
        }

      ]

    },


    // ==========================================
    // DEALER CENTRE
    // ==========================================

    {

      name: 'Dealer Centre',

      path: '/page/dealer-centre',

      children: [

        {
          name: 'Approvals',
          path: '/page/approvals-sop'
        },

        {
          name: 'Dealer Enquiry',
          path: '/page/dealer-enquiry'
        },

        {
          name: 'e-SIM Validity',
          path: '/page/esim-validity'
        },

        {
          name: 'RFC',
          path: '/page/rfc'
        },

        {
          name: 'SMS Commands',
          path: '/page/tranopro-sms-commands'
        },

        {
          name: 'VLT Data Validity',
          path: '/page/vltd-data-validity'
        }

      ]

    },


    // ==========================================
    // CUSTOMER CENTRE
    // ==========================================

    {

      name: 'Customer Centre',

      path: '/page/customer-centre',

      children: []

    },


    // ==========================================
    // CAREERS
    // ==========================================

    {

      name: 'Careers',

      path: '/careers',

      children: []

    },


    // ==========================================
    // BLOGS
    // ==========================================

    {

      name: 'Blogs',

      path: '/blogs',

      children: []

    }

  ];


  // ====================================================
  // 07. GLOBAL SPECIAL OFFERS ADVERTISEMENT
  //
  // Available on every website page.
  // No page redirection.
  // No NEW badge.
  // No ribbon or bow.
  //
  // Automatic border glow is managed in app.scss.
  // ====================================================

  openSpecialOffers(): void {

    if (typeof window === 'undefined') {
      return;
    }


    // Close active navigation menus.

    this.closeNavigation();


    // Notify the global advertisement component.
    // The popup opens without changing the current route.

    window.dispatchEvent(

      new CustomEvent('ctpl-open-special-offers')

    );

  }


  // ====================================================
  // 08. FLOATING WHATSAPP CONTACT POPUP
  // ====================================================

  toggleWhatsappPopup(): void {

    this.whatsappPopupOpen = !this.whatsappPopupOpen;

  }


  closeWhatsappPopup(): void {

    this.whatsappPopupOpen = false;

  }


  // ====================================================
  // 09. TOGGLE MEGA DROPDOWN MENU
  // ====================================================

  toggleMenu(path: string, event: MouseEvent): void {

    event.preventDefault();

    event.stopPropagation();

    if (this.activeMenu === path) {

      this.closeMenu();

    } else {

      this.openMenu(path);

    }

  }


  // ====================================================
  // 10. OPEN MEGA MENU
  // ====================================================

  openMenu(path: string): void {

    this.activeMenu = path;

  }


  // ====================================================
  // 11. CLOSE MEGA MENU
  // ====================================================

  closeMenu(): void {

    this.activeMenu = '';

  }


  // ====================================================
  // 12. TOGGLE MOBILE MENU
  // ====================================================

  toggleMobileMenu(): void {

    this.mobileMenu = !this.mobileMenu;

    if (!this.mobileMenu) {

      this.closeMenu();

    }

  }


  // ====================================================
  // 13. CLOSE COMPLETE NAVIGATION
  // ====================================================

  closeNavigation(): void {

    this.activeMenu = '';

    this.mobileMenu = false;

  }


  // ====================================================
  // 14. CLOSE MENU WHEN CLICKING OUTSIDE HEADER
  // ====================================================

  @HostListener('document:click', ['$event'])

  onOutsideClick(event: MouseEvent): void {

    const target = event.target;

    if (

      target instanceof Element &&

      !target.closest('.main-header')

    ) {

      this.closeNavigation();

    }

  }


  // ====================================================
  // 15. CLOSE MENU ON ESCAPE KEY
  // ====================================================

  @HostListener('document:keydown.escape')

  onEscape(): void {

    this.closeNavigation();

  }


  // ====================================================
  // 16. FOOTER — BACK TO TOP FUNCTIONALITY
  // ====================================================

  scrollToTop(): void {

    if (typeof window !== 'undefined') {

      window.scrollTo({

        top: 0,

        behavior: 'smooth'

      });

    }

  }

}


/* ======================================================
   END — CTPL MAIN APPLICATION
====================================================== */