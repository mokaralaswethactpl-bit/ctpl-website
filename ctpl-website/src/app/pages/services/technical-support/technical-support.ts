
/* ======================================================
   CTPL TECHNICAL & CUSTOMER SUPPORT SERVICES

   Technical Support
   Customer Support Journey
   Customer Support Timings
   Live IST Clock + Automatic Sleep Mode
====================================================== */

import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  Inject,
  PLATFORM_ID,
  signal
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';


// ======================================================
// 01. DATA INTERFACES
// ======================================================

interface SupportService {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

interface SupportStage {
  number: string;
  title: string;
  description: string;
}

interface SupportInformation {
  label: string;
  value: string;
  icon: string;
}


// ======================================================
// 02. COMPONENT CONFIGURATION
// ======================================================

@Component({
  selector: 'app-technical-support',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './technical-support.html',
  styleUrl: './technical-support.scss'
})
export class TechnicalSupportComponent
  implements AfterViewInit, OnDestroy {

  // ====================================================
  // 03. ELEMENT REFERENCES
  // ====================================================

  @ViewChild('supportGrid')
  private supportGrid?: ElementRef<HTMLElement>;

  @ViewChild('supportJourney')
  private supportJourney?: ElementRef<HTMLElement>;

  @ViewChild('supportIllustration')
  private supportIllustration?: ElementRef<HTMLElement>;

  @ViewChild('supportTimings')
  private supportTimings?: ElementRef<HTMLElement>;

  private observer?: IntersectionObserver;

  private clockInterval?: ReturnType<typeof setInterval>;


  constructor(
    @Inject(PLATFORM_ID)
    private platformId: object
  ) {}


  // ====================================================
  // 04. CUSTOMER SUPPORT INTRODUCTION
  // ====================================================

  readonly introduction = [

    'At CTPL, our commitment extends beyond product manufacturing and delivery.',

    'We provide comprehensive technical and customer support throughout the product lifecycle, from device fitment and activation to certificate generation, troubleshooting and after-sales assistance.',

    'Our team assists customers, OEMs, dealers and fitment partners with installation and operation of our devices.'

  ];


  // ====================================================
  // 05. TECHNICAL SUPPORT SERVICES
  // ====================================================

  readonly supportServices: SupportService[] = [

    {
      id: 'installation',
      number: '01',
      category: 'Installation Support',
      title: 'Device Fitment & Installation Support',
      icon: 'build',

      description:
        'End-to-end technical guidance during the fitment and installation of all CTPL-supplied devices, including VLTD, SLD, OBD and electronic and mechanical throttle control systems.',

      features: [
        'Vehicle Location Tracking Devices (VLTD)',
        'Speed Limiting Devices (SLD)',
        'OBD-based devices',
        'Electronic and mechanical throttle control systems',
        'Technical installation guidance'
      ]
    },

    {
      id: 'certification',
      number: '02',
      category: 'Regulatory Assistance',
      title: 'Certificate Generation & Government Portal Support',
      icon: 'verified',

      description:
        'Assistance with device fitment certificate generation, device registration, data submission and related processes through the VAHAN portal and other applicable government portals, in accordance with relevant requirements.',

      features: [
        'Device fitment certificate generation assistance',
        'VAHAN portal assistance',
        'Device registration support',
        'Government portal data submission assistance',
        'Applicable regulatory documentation support'
      ]
    },

    {
      id: 'activation',
      number: '03',
      category: 'Device Setup',
      title: 'Device Activation & Configuration',
      icon: 'settings',

      description:
        'Technical assistance with device activation, initial configuration, parameter settings and communication setup to support proper device functionality.',

      features: [
        'Device activation assistance',
        'Initial device configuration',
        'Device parameter settings',
        'Communication setup',
        'Device functionality support'
      ]
    },

    {
      id: 'connectivity',
      number: '04',
      category: 'Connectivity Support',
      title: 'eSIM & IoT Connectivity Support',
      icon: 'sim_card',

      description:
        'Dedicated assistance with embedded SIM and plastic IoT SIM activation, network connectivity, communication issues and SIM-related technical queries.',

      features: [
        'Embedded SIM activation assistance',
        'Plastic IoT SIM support',
        'Network connectivity assistance',
        'Communication issue resolution',
        'SIM-related technical queries'
      ]
    },

    {
      id: 'troubleshooting',
      number: '05',
      category: 'Technical Assistance',
      title: 'Technical Troubleshooting & Issue Resolution',
      icon: 'monitor_heart',

      description:
        'Assistance in identifying and resolving device-related issues, communication failures, configuration challenges and vehicle integration concerns.',

      features: [
        'Device-related technical assistance',
        'Communication failure troubleshooting',
        'Configuration issue support',
        'Vehicle integration assistance',
        'Technical issue identification and resolution'
      ]
    },

    {
      id: 'after-sales',
      number: '06',
      category: 'Continued Support',
      title: 'After-Sales & Customer Assistance',
      icon: 'support_agent',

      description:
        'Continued product support for domestic and international customers, including operational guidance, technical documentation and coordination with our engineering teams.',

      features: [
        'Domestic customer assistance',
        'International customer assistance',
        'Operational guidance',
        'Technical documentation support',
        'Engineering team coordination'
      ]
    }

  ];


  // ====================================================
  // 06. CUSTOMER GROUPS
  // ====================================================

  readonly customerGroups = [

    {
      number: '01',
      icon: 'groups',
      title: 'Customers',
      description:
        'Device-related guidance and operational assistance.'
    },

    {
      number: '02',
      icon: 'factory',
      title: 'OEMs',
      description:
        'Technical assistance for supplied devices and connected applications.'
    },

    {
      number: '03',
      icon: 'storefront',
      title: 'Dealers',
      description:
        'Device installation and customer service coordination.'
    },

    {
      number: '04',
      icon: 'engineering',
      title: 'Fitment Partners',
      description:
        'Technical guidance during device fitment and configuration.'
    }

  ];


  // ====================================================
  // 07. CUSTOMER SUPPORT JOURNEY
  // ====================================================

  readonly supportStages: SupportStage[] = [

    {
      number: '01',
      title: 'Product Delivery',
      description:
        'Customer receives the device.'
    },

    {
      number: '02',
      title: 'Fitment Assistance',
      description:
        'Technical guidance during device installation.'
    },

    {
      number: '03',
      title: 'Activation & Configuration',
      description:
        'Device setup and connectivity assistance.'
    },

    {
      number: '04',
      title: 'Certificate Generation',
      description:
        'VAHAN and applicable government portal assistance.'
    },

    {
      number: '05',
      title: 'Operational Support',
      description:
        'Device functionality and troubleshooting.'
    },

    {
      number: '06',
      title: 'After-Sales Support',
      description:
        'Continued technical and customer assistance.'
    }

  ];


  // ====================================================
  // 08. CUSTOMER COMMITMENT
  // ====================================================

  readonly commitment = [

    'At CTPL, we believe that delivering a quality product is only the beginning.',

    'Our goal is to ensure a seamless customer experience through dependable technical assistance, streamlined fitment processes, regulatory documentation support and continued after-sales service.'

  ];


  // ====================================================
  // 09. CUSTOMER SUPPORT TIMINGS
  // ====================================================

  readonly supportInformation: SupportInformation[] = [

    {
      label: 'Working Days',
      value: 'To be confirmed',
      icon: 'calendar_month'
    },

    {
      label: 'Support Hours',
      value: 'To be confirmed',
      icon: 'schedule'
    },

    {
      label: 'Time Zone',
      value: 'Indian Standard Time (IST)',
      icon: 'public'
    },

    {
      label: 'Contact Number',
      value: 'To be confirmed',
      icon: 'call'
    },

    {
      label: 'Support Email',
      value: 'To be confirmed',
      icon: 'mail'
    }

  ];


  // ====================================================
  // 10. CUSTOMER ASSISTANCE CATEGORIES
  // ====================================================

  readonly assistanceCategories = [

    {
      icon: 'inventory_2',
      title: 'Product Enquiries'
    },

    {
      icon: 'engineering',
      title: 'Technical Assistance'
    },

    {
      icon: 'sim_card',
      title: 'SIM Connectivity'
    },

    {
      icon: 'support_agent',
      title: 'After-Sales Support'
    }

  ];


  // ====================================================
  // 11. LIVE INDIAN STANDARD TIME CLOCK
  // ====================================================

  readonly currentTime = signal('--:--:--');
  readonly currentDate = signal('');

  readonly hourRotation = signal(0);
  readonly minuteRotation = signal(0);
  readonly secondRotation = signal(0);

  readonly clockPaused = signal(false);

  // NEW: Automatic Sleep Mode
  // Sleep at 6 PM IST, wake at 6 AM IST.

  readonly sleepMode = signal(false);


  // CLOCK MINUTE MARKINGS

  readonly clockTicks = Array.from(
    { length: 60 },
    (_, index) => ({
      angle: index * 6,
      major: index % 5 === 0
    })
  );


  // ====================================================
  // 12. UPDATE CLOCK + AUTOMATIC SLEEP MODE
  // ====================================================

  
private updateClock(): void {

  const now = new Date();

  // Convert current time to IST
  const ist = new Date(
    now.getTime() + (330 * 60 * 1000)
  );

  const hours = ist.getUTCHours();
  const minutes = ist.getUTCMinutes();
  const seconds = ist.getUTCSeconds();

  // Sleep: 6:00 PM to 9:30 AM IST
  const currentMinutes = hours * 60 + minutes;
  const closingTime = 18 * 60;
  const openingTime = 9 * 60 + 30;

  this.sleepMode.set(
    currentMinutes >= closingTime ||
    currentMinutes < openingTime
  );

  // Digital clock
  this.currentTime.set(
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).format(now)
  );

  // Current date
  this.currentDate.set(
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    }).format(now)
  );

  // Analog clock hands
  this.hourRotation.set(
    (hours % 12) * 30 + minutes * 0.5
  );

  this.minuteRotation.set(
    minutes * 6 + seconds * 0.1
  );

  this.secondRotation.set(seconds * 6);
}



  // ====================================================
  // 13. PAUSE / RESUME CLOCK
  // ====================================================

  toggleClock(): void {

    this.clockPaused.update(
      paused => !paused
    );

    if (!this.clockPaused()) {
      this.updateClock();
    }

  }


  // ====================================================
  // 14. SCROLL TO SUPPORT TIMINGS
  // ====================================================

  scrollToTimings(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    this.supportTimings?.nativeElement.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start'
    });

  }


  // ====================================================
  // 15. INITIALIZE CLOCK AND ANIMATIONS
  // ====================================================

  ngAfterViewInit(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    // START LIVE CLOCK IMMEDIATELY

    this.updateClock();

    // ONE TIMER FOR CLOCK + SLEEP MODE

    this.clockInterval = setInterval(
      () => this.updateClock(),
      1000
    );

    // RESPECT REDUCED MOTION

    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {

      this.clockPaused.set(true);

      // Keep original static clock behavior.

      this.clockPaused.set(false);
      this.updateClock();
      this.clockPaused.set(true);

      return;
    }

    // INITIALIZE SCROLL ANIMATIONS

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.observer = new IntersectionObserver(
      entries => {

        for (const entry of entries) {

          if (!entry.isIntersecting) {
            continue;
          }

          entry.target.classList.add(
            'ts-animation-visible'
          );

          this.observer?.unobserve(entry.target);
        }

      },
      {
        root: null,
        threshold: 0,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    const sections = [
      this.supportIllustration?.nativeElement,
      this.supportGrid?.nativeElement,
      this.supportJourney?.nativeElement,
      this.supportTimings?.nativeElement
    ];

    for (const section of sections) {
      if (section) {
        this.observer.observe(section);
      }
    }

  }


  // ====================================================
  // 16. CLEAN UP
  // ====================================================

  ngOnDestroy(): void {

    this.observer?.disconnect();

    if (this.clockInterval !== undefined) {
      clearInterval(this.clockInterval);
    }

  }

}

/* ======================================================
   END — CTPL TECHNICAL SUPPORT
====================================================== */
