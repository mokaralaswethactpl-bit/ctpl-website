
/**
 * CTPL Website Content
 * Containe Technologies Limited
 *
 * Editable website content and navigation.
 */

export type ContentPage = {
  slug: string;
  title: string;
  group: string;
  eyebrow: string;
  summary: string;
  bullets?: string[];
  source: string;
  image?: string;
  note?: string;
};

/* =========================================
   CTPL PRODUCTS
   ========================================= */

export const products: ContentPage[] = [
  {
    slug: 'motoreye-efrt',
    title: 'MotorEye · EFRT',
    group: 'Products',
    eyebrow: 'Speed management',
    summary:
      'Advanced speed limiting solution for legacy commercial vehicles.',
    source: 'https://containe.in/motoreye-model-efrt/',
    image: 'assets/images/motoreye.png',
    note:
      'Original detail URL displayed unrelated shopping content during review. Verify specifications against approved product literature.'
  },

  {
    slug: 'limits-epi',
    title: 'Limits · EPI',
    group: 'Products',
    eyebrow: 'Electronic pedal interface',
    summary:
      'Precision speed limiter for commercial vehicles.',
    source: 'https://containe.in/limits-model-epi/',
    image: 'assets/images/limits-epi.png',
    note:
      'Original detail URL displayed unrelated shopping content during review. Verify specifications against approved product literature.'
  },

  {
    slug: 'geo-limits-gsld',
    title: 'Geo-Limits · GSLD',
    group: 'Products',
    eyebrow: 'Geofencing',
    summary:
      'Geofencing-based speed control with secure mobile profile management.',
    source: 'https://containe.in/geo-limits-model-gsld/',
    image: 'assets/images/geo-limits-gsld.png'
  },

  {
    slug: 'ais-140-is16833',
    title: 'AIS-140 / IS 16833',
    group: 'Products',
    eyebrow: 'Vehicle location tracking',
    summary:
      'TRPRO140 — AIS-140 / IS 16833 compliant Vehicle Location Tracking Device (VLTD).',
    source: 'https://containe.in/ais-140-is16833/',
    image: 'assets/images/tranopro.png'
  },

  {
    slug: 'embedded-esim',
    title: 'Embedded e-SIM',
    group: 'Products',
    eyebrow: 'Connectivity',
    summary:
      'Future-ready, secure and redundant network access for mission-critical connected applications.',
    source:
      'https://containe.in/embedded-e-sim-connectivity-solution/',
    image: 'assets/images/esim.png'
  },

  {
    slug: 'tranogo-4g',
    title: 'TRANOGO-4G',
    group: 'Products',
    eyebrow: 'Identification',
    summary:
      'Intelligent contactless identification and tracking system.',
    source: 'https://containe.in/trano-rfid/',
    image: 'assets/images/tranogo-4g.png'
  }
];

/* =========================================
   CTPL SERVICES - UPDATED CONTENT
   ========================================= */

export const services: ContentPage[] = [

  // ==========================================
  // 01. MANUFACTURING & ESIM SOLUTIONS
  // ==========================================

  {
    slug: 'manufacturing-esim',

    title: 'Manufacturing & eSIM Solutions',

    group: 'Services',

    eyebrow: 'Manufacturing & Connectivity',

    summary:
      'Automotive electronics manufacturing, vehicle tracking, speed limiters and IoT connectivity.',

    source: 'https://containe.in/services/',

    image: '',

    bullets: [

      'Precision Manufacturing. Reliable Connectivity. Global Reach.',

      'CTPL manufactures automotive electronic systems designed to support vehicle safety, regulatory compliance, operational efficiency and connected mobility.',

      'Our product portfolio includes Vehicle Location Tracking Devices (VLTD), Speed Limiting Devices (SLD), electronic and mechanical throttle control solutions, OBD-based vehicle interfaces and IoT connectivity products.',


      // VEHICLE LOCATION TRACKING DEVICES

      'Vehicle Location Tracking Devices (VLTD): CTPL manufactures vehicle tracking solutions for the Indian market, supporting vehicle location monitoring and connected fleet operations across India.',


      // SPEED LIMITING DEVICES

      'Speed Limiting Devices (SLD): Our speed management product portfolio addresses different vehicle throttle configurations.',

      'EPI: Designed for vehicles equipped with electronic throttle systems.',

      'EFRT: Designed for vehicles with mechanical throttle systems. These solutions support speed management for commercial and specialized vehicle applications.',


      // OBD & CAN COMMUNICATION

      'OBD & CAN Communication Solutions: CTPL develops OBD-based interfaces to read vehicle CAN identifiers (CAN IDs) and related communication data. These solutions support automotive integration, diagnostic applications and vehicle data connectivity, subject to vehicle compatibility.',


      // EMBEDDED SIM & IOT SIM

      'Embedded SIM & IoT SIM Solutions: We supply embedded SIM and plastic IoT SIM solutions to OEMs for connected-device applications. CTPL also provides SIM-related technical assistance and connectivity support for the SIM products supplied to customers.',


      // IN-HOUSE SMT MANUFACTURING

      'In-house SMT Manufacturing: Our dedicated Surface Mount Technology (SMT) production line enables in-house surface-mount PCB assembly for the devices we manufacture, supporting closer oversight of electronic assembly, production quality and coordination between engineering and production teams.',

      'From PCB Assembly to Finished Automotive Electronics — Manufacturing Under One Roof.',


      // INTERNATIONAL PRODUCT PORTFOLIO

      'International Product Portfolio: CTPL serves overseas customers through its international speed management product portfolio, including SLD and throttle control devices.',

      'ETL01 - Universal Application: A speed management solution for compatible vehicle platforms.',

      'ETL01-IZ - ISUZU-Specific Application: A dedicated product designed for specified ISUZU vehicle applications.',

      'MTL01 - Mechanical Throttle: Designed for compatible mechanical throttle systems.',


      // INTERNATIONAL MARKETS

      'International Markets: CTPL supplies and dispatches automotive electronic products to customers across Singapore, the Philippines, Malaysia, Saudi Arabia, the United Arab Emirates (Dubai), North Africa and European markets.',

      'Our international operations focus on products suited to varying vehicle platforms and customer requirements.'

    ]
  },


  // ==========================================
  // 02. RESEARCH & DEVELOPMENT
  // ==========================================

  {
    slug: 'research-development',

    title: 'Research & Development',

    group: 'Services',

    eyebrow: 'Engineering & Innovation',

    summary:
      'Product innovation, automotive engineering, CAN-based integration, RFID and customized projects.',

    source: 'https://containe.in/services/',

    image: '',

    bullets: [

      'Innovation Driven by Real-World Automotive Challenges.',

      'Research and development is a key part of CTPL’s technology strategy.',

      'Our engineering efforts focus on practical, adaptable automotive electronics and intelligent vehicle systems for Indian and international markets.',

      'We work on customized product development, vehicle communication interfaces, electronic control systems and integrated mobility solutions.',


      // CNG AUTO LOCK SYSTEM

      'CNG Auto Lock System - Nigeria: Development of a CNG auto lock system for vehicle applications in the Nigerian market, focusing on a specialized electronic control solution adapted to intended vehicle requirements.',


      // OBD, SLD & VLTD INTEGRATION

      'OBD, SLD & VLTD Integration: Development and integration of vehicle diagnostic interfaces, speed management systems and vehicle location tracking technologies for applications involving manufacturers such as Olectra and JBM.',


      // RFID INTEGRATION

      'RFID Integration with VLTD: Research into combining RFID technology with vehicle location tracking systems to enable identification-based functions, potentially including driver identification, authorized vehicle usage and improved operational records.',


      // CUSTOM ELECTRONICS

      'Vehicle Communication & Custom Electronics: Engineering solutions for vehicle CAN communication, hardware and firmware integration, electronic interfaces and application-specific product development.',

      'Designed for Today’s Vehicles. Engineered for Tomorrow’s Mobility.'

    ]
  },


  // ==========================================
  // 03. TECHNICAL & CUSTOMER SUPPORT SERVICES
  // ==========================================

  {
    slug: 'technical-support',

    title: 'Technical & Customer Support Services',

    group: 'Services',

    eyebrow: 'Customer Assistance',

    summary:
      'Device fitment, VAHAN certificate generation assistance, troubleshooting and after-sales support.',

    source: 'https://containe.in/services/',

    image: '',

    bullets: [

      'Reliable Technology. Expert Assistance. Complete Customer Support.',

      'At CTPL, our commitment extends beyond product manufacturing and delivery.',

      'We provide comprehensive technical and customer support throughout the product lifecycle, from device fitment and activation to certificate generation, troubleshooting and after-sales assistance.',

      'Our team assists customers, OEMs, dealers and fitment partners with installation and operation of our devices.',


      // DEVICE FITMENT

      'Device Fitment & Installation Support: End-to-end technical guidance during the fitment and installation of all CTPL-supplied devices, including VLTD, SLD, OBD and electronic and mechanical throttle control systems.',


      // CERTIFICATE GENERATION

      'Certificate Generation & Government Portal Support: Assistance with device fitment certificate generation, device registration, data submission and related processes through the VAHAN portal and other applicable government portals, in accordance with relevant requirements.',


      // DEVICE ACTIVATION

      'Device Activation & Configuration: Technical assistance with device activation, initial configuration, parameter settings and communication setup to support proper device functionality.',


      // ESIM CONNECTIVITY SUPPORT

      'eSIM & IoT Connectivity Support: Dedicated assistance with embedded SIM and plastic IoT SIM activation, network connectivity, communication issues and SIM-related technical queries.',


      // TECHNICAL TROUBLESHOOTING

      'Technical Troubleshooting & Issue Resolution: Assistance in identifying and resolving device-related issues, communication failures, configuration challenges and vehicle integration concerns.',


      // AFTER-SALES SUPPORT

      'After-Sales & Customer Assistance: Continued product support for domestic and international customers, including operational guidance, technical documentation and coordination with our engineering teams.',


      // CUSTOMER SUPPORT JOURNEY

      'Customer Support Journey: Supporting You at Every Step.',

      'Step 01 - Product Delivery: Customer receives the device.',

      'Step 02 - Fitment Assistance: Technical guidance during device installation.',

      'Step 03 - Activation & Configuration: Device setup and connectivity assistance.',

      'Step 04 - Certificate Generation: VAHAN and applicable government portal assistance.',

      'Step 05 - Operational Support: Device functionality and troubleshooting.',

      'Step 06 - After-Sales Support: Continued technical and customer assistance.',


      // OUR COMMITMENT

      'Our Commitment: At CTPL, we believe that delivering a quality product is only the beginning.',

      'Our goal is to ensure a seamless customer experience through dependable technical assistance, streamlined fitment processes, regulatory documentation support and continued after-sales service.',

      'From Fitment to Certification, From Activation to After-Sales — Supporting You at Every Step.'

    ]
  },


  // ==========================================
  // 04. USER APPLICATIONS
  // ==========================================

  {
    slug: 'user-applications',

    title: 'User Applications',

    group: 'Services',

    eyebrow: 'Digital Solutions',

    summary:
      'Digital tools supporting connected vehicle information and user convenience.',

    source: 'https://containe.in/services/',

    image: '',

    bullets: [

      'Simplifying Connected Vehicle Technology.',

      'CTPL’s user application offering is focused on making automotive device information more accessible and useful for customers.',

      'Depending on the application and connected hardware, potential functions may include the following:',

      'Vehicle Location Visibility: Access to vehicle location information through compatible connected devices.',

      'Device Status Information: Visibility into available connected-device status information.',

      'Alerts: Potential access to relevant device and vehicle alerts.',

      'User Access: Convenient access to supported vehicle and device information.',

      'Operational Reporting: Access to available operational information and reports.',

      'Connected Devices. Accessible Information. Smarter Operations.'

    ]
  },


  // ==========================================
  // 05. ITMS — COMING SOON
  // ==========================================

  {
    slug: 'itms',

    title: 'ITMS - Coming Soon',

    group: 'Services',

    eyebrow: 'Future Technology',

    summary:
      'An upcoming smart mobility technology initiative.',

    source: 'https://containe.in/services/',

    image: '',

    bullets: [

      'Coming Soon.',

      'As part of its future technology initiatives, CTPL is exploring opportunities in intelligent traffic management and connected transportation infrastructure.',

      'The ITMS initiative represents a potential expansion into solutions that support smarter traffic operations, technology-enabled monitoring and improved transportation management.'

    ]
  },


  // ==========================================
  // 06. CUSTOMER SUPPORT TIMINGS
  // ==========================================

  {
    slug: 'support-timings',

    title: 'Customer Support Timings',

    group: 'Services',

    eyebrow: 'Service Availability',

    summary:
      'Designated service hours and customer assistance channels.',

    source: 'https://containe.in/services/',

    image: '',

    bullets: [

      'We’re Here to Support Your Operations.',

      'At CTPL, we understand the importance of timely assistance for automotive electronics and connected-device solutions.',

      'Our customer support team assists with product inquiries, technical issues, SIM connectivity and after-sales coordination during designated service hours.'

    ]
  }

];
/* =========================================
   ABOUT, INVESTORS, DEALER & CUSTOMER
   ========================================= */

export const corporate: ContentPage[] = [

  // ==========================================
  // ABOUT - OUR STORY
  // ==========================================
  {
    slug: 'our-story',
    title: 'Our Story',
    group: 'About',
    eyebrow: 'About Containe',
    summary:
      'Established in 2008, Containe Technologies Limited (CTPL) focuses on automotive safety, IoT and Machine-to-Machine (M2M) technologies. From electronic speed limiting devices to advanced vehicle tracking and connectivity solutions, CTPL works towards safer roads, reliable mobility and technology-driven transportation.',
    image: 'assets/images/our-story.jpg',
    source: 'https://containe.in/our-story/',
    bullets: [
      'Company Overview: Containe Technologies Limited was established in 2008 with a focus on automotive electronics, vehicle safety and innovative technology solutions.',

      'Our Journey: CTPL began with electronic Speed Limiting Devices (SLDs) and subsequently expanded its product portfolio into Vehicle Location Tracking Devices (VLTDs), embedded e-SIM connectivity and IoT-based systems.',

      'Technology Expertise: Our capabilities include embedded electronics, GPS-based tracking, M2M communication, automotive software and connected vehicle technologies.',

      'Product Development: CTPL develops solutions such as MotorEye EFRT, LIMITS EPI, Geo-Limits GSLD, TRANO PRO VLTD, embedded e-SIM and TRANOGO-4G.',

      'Manufacturing Excellence: Our operations combine electronics manufacturing, engineering, quality management and product testing to support reliable automotive solutions.',

      'Quality Commitment: CTPL emphasizes ISO 9001:2015 quality-management practices and applicable automotive safety standards.',

      'Research and Innovation: Engineering and software development activities support product improvement, connected mobility and emerging automotive technology requirements.',

      'Customer Support: Our support ecosystem includes technical assistance, product-related services and dealer relationships across India.',

      'Corporate Development: CTPL achieved an important milestone with its listing on the BSE SME Platform in 2022.',

      'Our Commitment: We continue to focus on practical technologies that contribute to safer journeys, improved connectivity and dependable automotive solutions.'
    ]
  },

  // ==========================================
  // ABOUT - VISION, MISSION & VALUES
  // ==========================================
  {
    slug: 'vision-mission-values',
    title: 'Vision, Mission & Values',
    group: 'About',
    eyebrow: 'What Drives CTPL',
    summary:
      'At CTPL, our purpose is to improve road safety and connected mobility through reliable automotive technologies. Our vision, mission and values guide our focus on innovation, engineering excellence, ethical practices, customer satisfaction and continuous improvement.',
    image: 'assets/images/vision-mission.jpg',
    source: 'https://containe.in/our-story/',
    bullets: [
      'Our Vision: To become a globally recognized and reliable manufacturer of IoT, M2M and automotive safety technologies that support smarter, safer and more connected transportation.',

      'Our Mission: To design, develop and manufacture innovative electronic solutions that improve vehicle safety, strengthen connectivity and address evolving automotive industry requirements.',

      'Growth Ambition: CTPL has stated an ambition to reach one million IoT device installations in India by 2030, subject to confirmation of the current corporate target.',

      'Innovation: We encourage research, creativity and the development of practical solutions for emerging automotive and connected mobility challenges.',

      'Quality and Reliability: We emphasize dependable product performance, consistent quality processes and continuous improvement.',

      'Integrity and Ethics: We value transparency, responsible business conduct, accountability and professional relationships.',

      'Customer Commitment: We focus on understanding customer requirements and delivering responsive technical support and product-related assistance.',

      'Safety and Compliance: We prioritize technologies designed to support road safety and conformity with applicable automotive standards.',

      'Teamwork and Collaboration: We value cooperation among employees, engineers, suppliers, channel partners and stakeholders.',

      'Continuous Learning: We encourage technical development, employee growth and adaptation to new technologies and industry practices.',

      'Responsible Growth: We aim to build long-term value through innovation, operational efficiency and sustainable business relationships.'
    ]
  },

  // ==========================================
  // ABOUT - STRENGTH & INFRASTRUCTURE
  // ==========================================
  {
    slug: 'strength-infrastructure',
    title: 'Strength & Infrastructure',
    group: 'About',
    eyebrow: 'Engineering & Manufacturing',
    summary:
      'CTPL combines electronics manufacturing, research and development, software engineering, technical assistance and quality-focused operations. Our infrastructure supports the development, production and servicing of automotive safety and connected mobility technologies.',
    image: 'assets/images/infrastructure.jpg',
    source: 'https://containe.in/our-story/',
    bullets: [
      'Manufacturing Infrastructure: CTPL maintains electronics manufacturing capabilities supporting the production of automotive safety devices and related technology products.',

      'Electronics Production: Our manufacturing activities involve electronic assemblies, product integration and processes designed to support consistent production quality.',

      'Research and Development: Engineering activities focus on automotive electronics, embedded systems, vehicle tracking, communication technologies and product improvements.',

      'Software Development: CTPL develops and supports software solutions associated with connected devices, vehicle monitoring and M2M communication.',

      'Quality Management: The company emphasizes ISO 9001:2015 quality-management practices, documented processes and continuous improvement.',

      'Automotive Standards: Product development and testing activities consider applicable AIS, BIS and other relevant regulatory requirements.',

      'Product Testing: Technical evaluation and quality-control processes support product reliability, performance and compliance requirements.',

      'Enterprise Resource Planning: Digital ERP processes assist with operational coordination, inventory management and business administration.',

      'Technical Support: Product assistance and service-related resources support customers, dealers and business partners.',

      'Dealer and Service Ecosystem: CTPL works with distribution and service partners to support product accessibility and customer requirements.',

      'Operational Excellence: Our focus includes efficient workflows, technology improvements, engineering collaboration and dependable customer support.'
    ]
  },

  // ==========================================
  // ABOUT - MARKET PRESENCE
  // ==========================================
  {
    slug: 'market-presence',
    title: 'Market Presence',
    group: 'About',
    eyebrow: 'India & Global Reach',
    summary:
      'CTPL serves automotive safety and connected mobility requirements through its distribution network, dealer relationships and transport technology integrations. The company focuses on strengthening its presence across India while exploring opportunities in international markets.',
    image: 'assets/images/market-presence.jpg',
    source: 'https://containe.in/our-story/',
    bullets: [
      'Pan-India Presence: CTPL describes a nationwide distribution and service network supporting its automotive safety and vehicle tracking products.',

      'Dealer Network: Authorized dealers and channel partners help customers access product information, device-related assistance and service resources.',

      'Speed Limiting Devices: CTPL products support applicable commercial vehicle speed regulation and automotive safety requirements.',

      'Vehicle Location Tracking: VLTD technologies support connected vehicle monitoring and integration with relevant transport applications.',

      'State-Level VLTD Integrations: CTPL provides information about transport and mining-related systems across multiple Indian states and union territories.',

      'Southern India: Referenced VLTD integration locations include Andhra Pradesh, Telangana, Karnataka, Kerala and Tamil Nadu.',

      'Northern India: Referenced locations include Delhi, Himachal Pradesh, Punjab, Uttar Pradesh, Uttarakhand and Ladakh.',

      'Western and Central India: Referenced locations include Rajasthan, Maharashtra and Madhya Pradesh.',

      'Eastern and Northeastern India: Referenced locations include Odisha, West Bengal, Nagaland and Tripura.',

      'International Reach: Corporate website references include Mauritius, Europe, Dubai in the United Arab Emirates, Africa, Singapore, Malaysia and the Philippines.',

      'Customer Support: Dealer and technical support relationships help facilitate product-related assistance and service requirements.',

      'Future Opportunities: CTPL aims to strengthen its market relationships and explore opportunities in automotive electronics, IoT, M2M and intelligent transport solutions.'
    ]
  },
  /* =========================================
     INVESTOR RELATIONS
     ========================================= */

  {
    slug: 'corporate-information',
    title: 'Corporate Information',
    group: 'Investors',
    eyebrow: 'Investor relations',
    summary:
      'Corporate profile, management and statutory information.',
    source: 'https://containe.in/Corporate%20Information/'
  },

  {
    slug: 'corporate-governance',
    title: 'Corporate Governance',
    group: 'Investors',
    eyebrow: 'Investor relations',
    summary:
      'Governance records, policies, and investor-facing company disclosures.',
    source: 'https://containe.in/corporate-governance/'
  },

  {
    slug: 'ipo',
    title: 'Initial Public Offer (IPO)',
    group: 'Investors',
    eyebrow: 'Investor relations',
    summary:
      'IPO-related documents and disclosures, including the prospectus.',
    source: 'https://containe.in/initial-public-offer-ipo/'
  },

  {
    slug: 'rights-issue',
    title: 'Rights Issue',
    group: 'Investors',
    eyebrow: 'Investor relations',
    summary:
      'Rights issue communications and related investor documents.',
    source: 'https://containe.in/rights-issue/'
  },

  {
    slug: 'results-reports',
    title: 'Results & Reports',
    group: 'Investors',
    eyebrow: 'Investor relations',
    summary:
      'Financial results, statutory filings and annual reports. Preserve original download files and reporting periods.',
    source: 'https://containe.in/results-reports/'
  },

  {
    slug: 'shareholdings',
    title: 'Shareholdings',
    group: 'Investors',
    eyebrow: 'Investor relations',
    summary:
      'Shareholding pattern and regulatory disclosures. Show reporting dates and retain underlying filings.',
    source: 'https://containe.in/shareholdings/'
  },

  /* =========================================
     DEALER CENTRE
     ========================================= */

  
{
  slug: 'rfc-service-centres',
  title: 'RFC / Service Centres',
  group: 'Dealer Centre',
  eyebrow: 'Find support',
  summary:
    'Authorized service locations, dealer servicing and RFC centre information.',
  source: 'https://containe.in/rfc-service-centers/',
  image: 'assets/images/rfc-service-centres.png'
},


  {
    slug: 'dealer-enquiry',
    title: 'Dealer Enquiry',
    group: 'Dealer Centre',
    eyebrow: 'Dealer support',
    summary:
      'Dealer enquiry and service support journey.',
    source: 'https://containe.in/dealer-enquiry/'
  },

  {
    slug: 'tranopro-sms-commands',
    title: 'TRANO PRO VLTD SMS Commands',
    group: 'Dealer Centre',
    eyebrow: 'Device assistance',
    summary:
      'SMS commands and support resources for authorized TRANO PRO VLTD users.',
    source: 'https://containe.in/trano-pro-vltd-sms-commands/'
  },

  {
    slug: 'vltd-data-validity',
    title: 'VLTD Data Validity',
    group: 'Dealer Centre',
    eyebrow: 'Recharge and status',
    summary:
      'VLT device recharge and data-validity service.',
    source:
      'https://containe.in/vlt-device-recharge-data-validity/'
  },

  {
    slug: 'esim-validity',
    title: 'E-SIM Validity',
    group: 'Dealer Centre',
    eyebrow: 'Connectivity status',
    summary:
      'Embedded SIM validity and service resources.',
    source: 'https://containe.in/e-sim-validity/'
  },

  {
    slug: 'approvals-sop',
    title: 'Approvals & SOP',
    group: 'Dealer Centre',
    eyebrow: 'Documentation',
    summary:
      'Approvals and operating procedures for dealer/device support.',
    source: 'https://containe.in/approvals-sop/'
  },

  /* =========================================
     CUSTOMER CENTRE
     ========================================= */

  {
    slug: 'customer-centre',
    title: 'Customer Centre',
    group: 'Customer Centre',
    eyebrow: 'Help and service',
    summary:
      'Customer service, device support, resources and assistance.',
    source: 'https://containe.in/customer-centre/',
    note:
      'Original customer-centre URL displayed unrelated shopping content during review. Verify it before reconnecting.'
  },

  /* =========================================
     CONTACT
     ========================================= */

  {
    slug: 'contact',
    title: 'Contact CTPL',
    group: 'Contact',
    eyebrow: 'Let’s talk',
    summary:
      'Get in touch with the Containe Technologies Limited team about products, distribution and technical support.',
    source: 'https://containe.in/'
  }
];

/* =========================================
   COMPLETE PAGE COLLECTION
   ========================================= */

export const pages: ContentPage[] = [
  ...corporate,
  ...products,
  ...services
];

/* =========================================
   WEBSITE NAVIGATION
   ========================================= */

export const groups = [
  {
    label: 'About',
    links: [
      'our-story',
      'vision-mission-values',
      'strength-infrastructure',
      'market-presence'
    ]
  },

  {
    label: 'Products',
    links: products.map(p => p.slug)
  },

  {
    label: 'Services',
    links: services.map(p => p.slug)
  },

  {
    label: 'Investors',
    links: [
      'corporate-information',
      'corporate-governance',
      'ipo',
      'rights-issue',
      'results-reports',
      'shareholdings'
    ]
  },

  {
    label: 'Dealer Centre',
    links: [
      'rfc-service-centres',
      'dealer-enquiry',
      'tranopro-sms-commands',
      'vltd-data-validity',
      'esim-validity',
      'approvals-sop'
    ]
  },

  {
    label: 'Customer Centre',
    links: [
      'customer-centre'
    ]
  }
];
