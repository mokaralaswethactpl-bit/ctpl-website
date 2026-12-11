/* ======================================================
   CTPL ADVERTISEMENT CONFIGURATION
====================================================== */


// ======================================================
// 01. PRODUCT OFFER INTERFACE
// ======================================================

export interface ProductOffer {

  id: number;

  name: string;

  subtitle: string;

  description: string;

  image: string;

  offer: string;

  bulkOffer: string;

  productRoute: string;

  enabled: boolean;

}


// ======================================================
// 02. CENTRALIZED CAMPAIGN SETTINGS
// ======================================================

export const ADVERTISEMENT_SETTINGS = {

  // Enable or disable advertisement.

  enabled: true,


  // Unique campaign identifier.

  campaignId: 'ctpl-december-2026-v1',


  // Initial popup appearance delay.
  // Starts after intro animation completes.

  popupDelay: 4000,


  // Original automatic popup duration setting.

  autoPopupDuration: 3000,


  // Original fly animation duration setting.

  flyAnimationDuration: 900,


  // Campaign validity in Indian Standard Time.

  validUntil: '2026-12-31T23:59:59.999+05:30',

  validityText: 'Valid till 31 December 2026',


  // Original company logo.

  logo: 'assets/images/ctpl-logo.png',


  // Quotation enquiry page.

  enquiryRoute: '/page/dealer-enquiry'

};


// ======================================================
// 03. PRODUCT ADVERTISEMENTS
// ======================================================

export const PRODUCT_OFFERS: ProductOffer[] = [


  // ====================================================
  // PRODUCT 01 — AIS-140 / IS 16833
  // ====================================================

  {

    id: 1,

    name: 'AIS-140 / IS 16833',

    subtitle: 'Vehicle Tracking & Telematics Device',

    description:
      'Advanced vehicle tracking technology designed to support connected mobility and road safety.',

    image: 'assets/images/tranopro.png',

    offer: 'Exclusive Promotional Pricing',

    bulkOffer:
      'Special pricing enquiries for fleet and enterprise orders.',

    productRoute: '/products/ais',

    enabled: true

  },


  // ====================================================
  // PRODUCT 02 — MOTOREYE EFRT
  // ====================================================

  {

    id: 2,

    name: 'MotorEye EFRT',

    subtitle: 'Advanced Speed Limiting Solution',

    description:
      'Reliable automotive technology designed to support vehicle speed management and operational safety.',

    image: 'assets/images/motoreye.png',

    offer: 'Exclusive Promotional Pricing',

    bulkOffer:
      'Enquire about quantity-based pricing for dealers and bulk orders.',

    productRoute: '/products/motoreye',

    enabled: true

  },


  // ====================================================
  // PRODUCT 03 — LIMITS EPI
  // ====================================================

  {

    id: 3,

    name: 'Limits EPI',

    subtitle: 'Electronic Pedal Interface',

    description:
      'Precision speed limiting technology for commercial vehicle applications.',

    image: 'assets/images/limits-epi.png',

    offer: 'Exclusive Promotional Pricing',

    bulkOffer:
      'Special purchase enquiries for dealers and fleet operators.',

    productRoute: '/products/limits',

    enabled: true

  }

];


/* ======================================================
   END — CTPL ADVERTISEMENT CONFIGURATION
====================================================== */