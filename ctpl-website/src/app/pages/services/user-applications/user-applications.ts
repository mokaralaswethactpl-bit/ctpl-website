/* ======================================================
   CTPL USER APPLICATIONS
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
// 01. DATA INTERFACES
// ======================================================

interface ApplicationFeature {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
}

type ApplicationView = 'location' | 'status' | 'alerts';


// ======================================================
// 02. COMPONENT CONFIGURATION
// ======================================================

@Component({
  selector: 'app-user-applications',

  standalone: true,

  imports: [
    RouterLink
  ],

  templateUrl: './user-applications.html',

  styleUrl: './user-applications.scss'
})


export class UserApplicationsComponent
  implements AfterViewInit, OnDestroy {


  // ====================================================
  // 03. ANIMATION REFERENCES
  // ====================================================

  @ViewChild('applicationVisual')
  private applicationVisual?: ElementRef<HTMLElement>;

  @ViewChild('featuresGrid')
  private featuresGrid?: ElementRef<HTMLElement>;

  @ViewChild('connectivityVisual')
  private connectivityVisual?: ElementRef<HTMLElement>;

  private observer?: IntersectionObserver;


  constructor(
    @Inject(PLATFORM_ID)
    private platformId: object
  ) {}


  // ====================================================
  // 04. APPLICATION INTRODUCTION
  // ====================================================

  readonly introduction = [

    'CTPL’s user application offering is focused on making automotive device information more accessible and useful for customers.',

    'Depending on the application and connected hardware, potential functions may include vehicle location visibility, device status information, alerts, user access and operational reporting.'

  ];


  // ====================================================
  // 05. POTENTIAL APPLICATION FEATURES
  // ====================================================

  readonly applicationFeatures: ApplicationFeature[] = [

    {
      id: 'location',

      number: '01',

      title: 'Vehicle Location Visibility',

      description:
        'Access to available vehicle location information through compatible connected devices.',

      icon: 'location_on'
    },

    {
      id: 'status',

      number: '02',

      title: 'Device Status Information',

      description:
        'Visibility into available connected-device status information, depending on the application and connected hardware.',

      icon: 'monitor_heart'
    },

    {
      id: 'alerts',

      number: '03',

      title: 'Alerts & Notifications',

      description:
        'Potential access to relevant vehicle and device alerts through supported application functions.',

      icon: 'notifications_active'
    },

    {
      id: 'access',

      number: '04',

      title: 'User Access',

      description:
        'Convenient access to supported automotive device information through user applications.',

      icon: 'person'
    },

    {
      id: 'reports',

      number: '05',

      title: 'Operational Reporting',

      description:
        'Access to available operational information and reports, depending on supported application capabilities.',

      icon: 'analytics'
    }

  ];


  // ====================================================
  // 06. CONNECTED TECHNOLOGY CONCEPT
  // ====================================================

  readonly connectivityStages = [

    {
      number: '01',

      title: 'Connected Device',

      description:
        'Compatible automotive electronic devices.',

      icon: 'directions_car'
    },

    {
      number: '02',

      title: 'Connectivity',

      description:
        'Communication between compatible connected systems.',

      icon: 'cloud_sync'
    },

    {
      number: '03',

      title: 'User Application',

      description:
        'Accessible vehicle and device information.',

      icon: 'smartphone'
    }

  ];


  // ====================================================
  // 07. INTERACTIVE APPLICATION DEMONSTRATION
  //
  // All values are illustrative.
  // No live vehicle information is retrieved.
  // ====================================================

  activeView: ApplicationView = 'location';

  motionPaused = false;


  readonly applicationTabs: {

    id: ApplicationView;

    label: string;

  }[] = [

    {
      id: 'location',
      label: 'Location'
    },

    {
      id: 'status',
      label: 'Status'
    },

    {
      id: 'alerts',
      label: 'Alerts'
    }

  ];


  readonly sampleDeviceStatus = [

    {
      label: 'Device Connection',

      value: 'Sample: Connected',

      icon: 'sensors'
    },

    {
      label: 'Vehicle Status',

      value: 'Sample: Active',

      icon: 'directions_car'
    },

    {
      label: 'Last Update',

      value: 'Demonstration data',

      icon: 'schedule'
    }

  ];


  readonly sampleAlerts = [

    {
      title: 'Device Status Update',

      description:
        'Illustrative device status notification.',

      icon: 'sensors'
    },

    {
      title: 'Vehicle Activity',

      description:
        'Illustrative vehicle activity notification.',

      icon: 'directions_car'
    }

  ];


  // ====================================================
  // 08. SWITCH APPLICATION DEMONSTRATION VIEW
  // ====================================================

  selectView(view: ApplicationView): void {

    this.activeView = view;

  }


  // ====================================================
  // 09. PAUSE / RESUME ILLUSTRATION MOTION
  // ====================================================

  toggleMotion(): void {

    this.motionPaused = !this.motionPaused;

  }


  // ====================================================
  // 10. VIEWPORT ANIMATION INITIALIZATION
  // ====================================================

  ngAfterViewInit(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }


    this.observer = new IntersectionObserver(

      (entries) => {

        for (const entry of entries) {

          if (!entry.isIntersecting) {
            continue;
          }

          entry.target.classList.add(
            'ua-animation-visible'
          );

          // Animate each section once.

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

      this.applicationVisual?.nativeElement,

      this.featuresGrid?.nativeElement,

      this.connectivityVisual?.nativeElement

    ];


    for (const section of sections) {

      if (section) {

        this.observer.observe(section);

      }

    }

  }


  // ====================================================
  // 11. CLEAN UP OBSERVER
  // ====================================================

  ngOnDestroy(): void {

    this.observer?.disconnect();

  }

}


/* ======================================================
   END — CTPL USER APPLICATIONS
====================================================== */