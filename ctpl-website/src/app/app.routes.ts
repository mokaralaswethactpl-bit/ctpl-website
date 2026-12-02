import { Routes } from '@angular/router';


// ======================================================
// HOME
// ======================================================

import { HomeComponent } from './pages/home/home';


// ======================================================
// ABOUT
// ======================================================

import { AboutComponent } from './pages/about/about';
import { OurStoryComponent } from './pages/about/our-story/our-story';
import { VisionComponent } from './pages/about/vision/vision';
import { StrengthComponent } from './pages/about/strength/strength';
import { MarketPresenceComponent } from './pages/about/market-presence/market-presence';


// ======================================================
// PRODUCTS
// ======================================================

import { Products } from './pages/products/products';
import { Ais140Is16833Component } from './pages/products/ais/ais';
import { EmbeddedEsimComponent } from './pages/products/e-sim/e-sim';
import { GeoLimitsGsldComponent } from './pages/products/gsld/gsld';
import { LimitsEpiComponent } from './pages/products/limits/limits';
import { MotoreyeEfrtComponent } from './pages/products/motoreye/motoreye';
import { Tranogo4gComponent } from './pages/products/TRANOGO-4G/TRANOGO-4G';


// ======================================================
// SERVICES
// ======================================================

import { Services } from './pages/services/services';


// ======================================================
// INVESTORS
// ======================================================

import { Investors } from './pages/investors/investors';
import { CorporateInformationComponent } from './pages/investors/corporate-information/corporate-information';
import { CorporateGovernanceComponent } from './pages/investors/corporate-governance/corporate-governance';
import { IPOComponent } from './pages/investors/ipo/ipo';
import { RightsIssueComponent } from './pages/investors/rights-issue/rights-issue';
import { ResultsReportsComponent } from './pages/investors/results/results';
import { ShareholdingsComponent } from './pages/investors/shareholdings/shareholdings';


// ======================================================
// DEALER CENTRE
// ======================================================

import { DealerCentreComponent } from './pages/dealer-centre/dealer-centre';
import { RfcServiceCentresComponent } from './pages/dealer-centre/rfc/rfc';
import { DealerEnquiryComponent } from './pages/dealer-centre/dealer-enquiry/dealer-enquiry';
import { TranoproSmsCommandsComponent } from './pages/dealer-centre/sms-commands/sms-commands';
import { VltdDataValidityComponent } from './pages/dealer-centre/vlt-data-validity/vlt-data-validity';
import { EsimValidityComponent } from './pages/dealer-centre/esim-validity/esim-validity';
import { ApprovalsSopComponent } from './pages/dealer-centre/approvals/approvals';


// ======================================================
// CUSTOMER CENTRE
// ======================================================

import { CustomerCentreComponent } from './pages/customer-centre/customer-centre';


// ======================================================
// CAREERS & BLOGS
// ======================================================

import { CareersComponent } from './pages/careers/careers';
import { BlogsComponent } from './pages/blogs/blogs';


// ======================================================
// CTPL WEBSITE ROUTES
// ======================================================

export const routes: Routes = [


  // ====================================================
  // 01. HOME
  // ====================================================

  {
    path: '',
    component: HomeComponent,
    pathMatch: 'full'
  },


  // ====================================================
  // 02. ABOUT
  // ====================================================

  {
    path: 'page/about',
    component: AboutComponent
  },

  {
    path: 'page/our-story',
    component: OurStoryComponent
  },

  {
    path: 'page/vision-mission-values',
    component: VisionComponent
  },

  {
    path: 'page/strength-infrastructure',
    component: StrengthComponent
  },

  {
    path: 'page/market-presence',
    component: MarketPresenceComponent
  },


  // ====================================================
  // 03. PRODUCTS
  // ====================================================

  {
    path: 'products',
    component: Products
  },

  {
    path: 'products/ais',
    component: Ais140Is16833Component
  },

  {
    path: 'products/e-sim',
    component: EmbeddedEsimComponent
  },

  {
    path: 'products/gsld',
    component: GeoLimitsGsldComponent
  },

  {
    path: 'products/limits',
    component: LimitsEpiComponent
  },

  {
    path: 'products/motoreye',
    component: MotoreyeEfrtComponent
  },

  {
    path: 'products/tranogo-4g',
    component: Tranogo4gComponent
  },


  // ====================================================
  // 04. SERVICES — MAIN PAGE
  // ====================================================

  {
    path: 'services',
    component: Services
  },


  // ====================================================
  // 05. NEW SERVICES DETAIL PAGES
  //
  // Lazy-loaded components
  // ====================================================


  // MANUFACTURING & ESIM SOLUTIONS

  {
    path: 'services/manufacturing-esim',

    loadComponent: () =>
      import(
        './pages/services/manufacturing-esim/manufacturing-esim'
      ).then(
        m => m.ManufacturingEsimComponent
      )
  },


  // RESEARCH & DEVELOPMENT

  {
    path: 'services/research-development',

    loadComponent: () =>
      import(
        './pages/services/research-development/research-development'
      ).then(
        m => m.ResearchDevelopmentComponent
      )
  },


  // TECHNICAL & CUSTOMER SUPPORT SERVICES

  {
    path: 'services/technical-support',

    loadComponent: () =>
      import(
        './pages/services/technical-support/technical-support'
      ).then(
        m => m.TechnicalSupportComponent
      )
  },


  // USER APPLICATIONS

  {
    path: 'services/user-applications',

    loadComponent: () =>
      import(
        './pages/services/user-applications/user-applications'
      ).then(
        m => m.UserApplicationsComponent
      )
  },


  // ITMS — COMING SOON

  {
    path: 'services/itms',

    loadComponent: () =>
      import(
        './pages/services/itms/itms'
      ).then(
        m => m.ItmsComponent
      )
  },


  // CUSTOMER SUPPORT TIMINGS
  //
  // Integrated into Technical Support.
  // No separate component required.

  {
    path: 'services/support-timings',
    redirectTo: 'services/technical-support',
    pathMatch: 'full'
  },


  // ====================================================
  // 06. OLD SERVICES ROUTE COMPATIBILITY
  //
  // Redirect previous service URLs.
  // ====================================================

  {
    path: 'services/trano',
    redirectTo: 'services/user-applications',
    pathMatch: 'full'
  },

  {
    path: 'services/trano-pro',
    redirectTo: 'services/user-applications',
    pathMatch: 'full'
  },

  {
    path: 'services/erp',
    redirectTo: 'services',
    pathMatch: 'full'
  },

  {
    path: 'services/mis',
    redirectTo: 'services',
    pathMatch: 'full'
  },

  {
    path: 'services/ums',
    redirectTo: 'services',
    pathMatch: 'full'
  },

  {
    path: 'services/dialer',
    redirectTo: 'services/technical-support',
    pathMatch: 'full'
  },

  {
    path: 'services/vltd',
    redirectTo: 'services/manufacturing-esim',
    pathMatch: 'full'
  },

  {
    path: 'services/sld',
    redirectTo: 'services/technical-support',
    pathMatch: 'full'
  },


  // ====================================================
  // 07. INVESTORS
  // ====================================================

  {
    path: 'page/investors',
    component: Investors
  },

  {
    path: 'page/corporate-information',
    component: CorporateInformationComponent
  },

  {
    path: 'page/corporate-governance',
    component: CorporateGovernanceComponent
  },

  {
    path: 'page/ipo',
    component: IPOComponent
  },

  {
    path: 'page/rights-issue',
    component: RightsIssueComponent
  },

  {
    path: 'page/results-reports',
    component: ResultsReportsComponent
  },

  {
    path: 'page/shareholdings',
    component: ShareholdingsComponent
  },


  // ====================================================
  // 08. DEALER CENTRE
  // ====================================================

  {
    path: 'page/dealer-centre',
    component: DealerCentreComponent
  },

  {
    path: 'page/approvals-sop',
    component: ApprovalsSopComponent
  },

  {
    path: 'page/dealer-enquiry',
    component: DealerEnquiryComponent
  },

  {
    path: 'page/esim-validity',
    component: EsimValidityComponent
  },

  {
    path: 'page/rfc',
    component: RfcServiceCentresComponent
  },

  {
    path: 'page/tranopro-sms-commands',
    component: TranoproSmsCommandsComponent
  },

  {
    path: 'page/vltd-data-validity',
    component: VltdDataValidityComponent
  },


  // ====================================================
  // 09. CUSTOMER CENTRE
  // ====================================================

  {
    path: 'page/customer-centre',
    component: CustomerCentreComponent
  },


  // ====================================================
  // 10. CAREERS & BLOGS
  // ====================================================

  {
    path: 'careers',
    component: CareersComponent
  },

  {
    path: 'blogs',
    component: BlogsComponent
  },


<<<<<<< HEAD
{
  path: 'login',
  loadComponent: () =>
    import('./pages/login/login')
      .then(m => m.Login)
},

  // =========================================
  // MAIN PAGE REDIRECT ALIASES
  // =========================================
=======
  // ====================================================
  // 11. MAIN PAGE REDIRECT ALIASES
  // ====================================================
>>>>>>> 6b8c4de8 (website updated)

  {
    path: 'home',
    redirectTo: '',
    pathMatch: 'full'
  },

  {
    path: 'about',
    redirectTo: 'page/about',
    pathMatch: 'full'
  },

  {
    path: 'page/products',
    redirectTo: 'products',
    pathMatch: 'full'
  },

  {
    path: 'page/services',
    redirectTo: 'services',
    pathMatch: 'full'
  },

  {
    path: 'investors',
    redirectTo: 'page/investors',
    pathMatch: 'full'
  },

  {
    path: 'dealer-centre',
    redirectTo: 'page/dealer-centre',
    pathMatch: 'full'
  },

  {
    path: 'customer-centre',
    redirectTo: 'page/customer-centre',
    pathMatch: 'full'
  },


  // ====================================================
  // 12. OLD PRODUCT ROUTE COMPATIBILITY
  // ====================================================

  {
    path: 'page/ais-140-is16833',
    redirectTo: 'products/ais',
    pathMatch: 'full'
  },

  {
    path: 'page/embedded-esim',
    redirectTo: 'products/e-sim',
    pathMatch: 'full'
  },

  {
    path: 'page/geo-limits-gsld',
    redirectTo: 'products/gsld',
    pathMatch: 'full'
  },

  {
    path: 'page/limits-epi',
    redirectTo: 'products/limits',
    pathMatch: 'full'
  },

  {
    path: 'page/motoreye-efrt',
    redirectTo: 'products/motoreye',
    pathMatch: 'full'
  },

  {
    path: 'page/trano-rfid',
    redirectTo: 'products/tranogo-4g',
    pathMatch: 'full'
  },

  {
    path: 'page/tranogo-4g',
    redirectTo: 'products/tranogo-4g',
    pathMatch: 'full'
  },

  {
    path: 'products/rfid',
    redirectTo: 'products/tranogo-4g',
    pathMatch: 'full'
  },


  // ====================================================
  // 13. NEW SERVICES REDIRECT ALIASES
  //
  // Supports links generated through /page/slug.
  // ====================================================

  {
    path: 'page/manufacturing-esim',
    redirectTo: 'services/manufacturing-esim',
    pathMatch: 'full'
  },

  {
    path: 'page/research-development',
    redirectTo: 'services/research-development',
    pathMatch: 'full'
  },

  {
    path: 'page/technical-support',
    redirectTo: 'services/technical-support',
    pathMatch: 'full'
  },

  {
    path: 'page/user-applications',
    redirectTo: 'services/user-applications',
    pathMatch: 'full'
  },

  {
    path: 'page/itms',
    redirectTo: 'services/itms',
    pathMatch: 'full'
  },

  {
    path: 'page/support-timings',
    redirectTo: 'services/technical-support',
    pathMatch: 'full'
  },


  // ====================================================
  // 14. OLD SERVICE PAGE REDIRECTS
  // ====================================================

  {
    path: 'page/trano',
    redirectTo: 'services/user-applications',
    pathMatch: 'full'
  },

  {
    path: 'page/tranopro',
    redirectTo: 'services/user-applications',
    pathMatch: 'full'
  },

  {
    path: 'page/ctpl-erp',
    redirectTo: 'services',
    pathMatch: 'full'
  },

  {
    path: 'page/mis-convertz',
    redirectTo: 'services',
    pathMatch: 'full'
  },

  {
    path: 'page/umis',
    redirectTo: 'services',
    pathMatch: 'full'
  },

  {
    path: 'page/ctpl-dialer',
    redirectTo: 'services/technical-support',
    pathMatch: 'full'
  },

  {
    path: 'page/vltd',
    redirectTo: 'services/manufacturing-esim',
    pathMatch: 'full'
  },

  {
    path: 'page/sld',
    redirectTo: 'services/technical-support',
    pathMatch: 'full'
  },


  // ====================================================
  // 15. FALLBACK
  //
  // Always keep this route at the end.
  // ====================================================

  {
    path: '**',
    redirectTo: ''
  }

];


// ======================================================
// END — CTPL WEBSITE ROUTES
// ======================================================