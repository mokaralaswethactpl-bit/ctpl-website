/* ======================================================
   CTPL MANUFACTURING & ESIM SOLUTIONS
====================================================== */

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';


// ======================================================
// DATA INTERFACES
// ======================================================

interface ManufacturingSolution {
  id: string;
  number: string;
  title: string;
  description: string;
  features: string[];
}

interface InternationalProduct {
  model: string;
  title: string;
  description: string;
  image: string;
}

interface InternationalMarket {
  name: string;
  region: string;
}


// ======================================================
// COMPONENT
// ======================================================

@Component({
  selector: 'app-manufacturing-esim',

  standalone: true,

  imports: [
    RouterLink
  ],

  templateUrl: './manufacturing-esim.html',

  styleUrl: './manufacturing-esim.scss'
})

export class ManufacturingEsimComponent {


  // ====================================================
  // 01. COMPANY INTRODUCTION
  // ====================================================

  readonly introduction = [

    'CTPL manufactures automotive electronic systems designed to support vehicle safety, regulatory compliance, operational efficiency and connected mobility.',

    'Our product portfolio includes Vehicle Location Tracking Devices (VLTD), Speed Limiting Devices (SLD), electronic and mechanical throttle control solutions, OBD-based vehicle interfaces and IoT connectivity products.'

  ];


  // ====================================================
  // 02. AUTOMOTIVE MANUFACTURING SOLUTIONS
  // ====================================================

  readonly manufacturingSolutions: ManufacturingSolution[] = [

    {
      id: 'vltd',

      number: '01',

      title: 'Vehicle Location Tracking Devices (VLTD)',

      description:
        'CTPL manufactures vehicle tracking solutions for the Indian market, supporting vehicle location monitoring and connected fleet operations across India.',

      features: [
        'Vehicle location monitoring',
        'Connected fleet operations',
        'Automotive tracking solutions'
      ]
    },


    {
      id: 'sld',

      number: '02',

      title: 'Speed Limiting Devices (SLD)',

      description:
        'Our speed management product portfolio addresses different vehicle throttle configurations for commercial and specialized vehicle applications.',

      features: [
        'EPI — Designed for vehicles equipped with electronic throttle systems.',
        'EFRT — Designed for vehicles with mechanical throttle systems.'
      ]
    },


    {
      id: 'obd',

      number: '03',

      title: 'OBD & CAN Communication Solutions',

      description:
        'CTPL develops OBD-based interfaces to read vehicle CAN identifiers (CAN IDs) and related communication data.',

      features: [
        'Vehicle CAN communication',
        'Automotive diagnostic interfaces',
        'Vehicle data connectivity',
        'Subject to vehicle compatibility'
      ]
    },


    {
      id: 'esim',

      number: '04',

      title: 'Embedded SIM & IoT SIM Solutions',

      description:
        'We supply embedded SIM and plastic IoT SIM solutions to OEMs for connected-device applications.',

      features: [
        'Embedded SIM solutions',
        'Plastic IoT SIM solutions',
        'SIM-related technical assistance',
        'Connectivity support for supplied SIM products'
      ]
    }

  ];


  // ====================================================
  // 03. IN-HOUSE SMT MANUFACTURING
  // ====================================================

  readonly smtDescription =
    'Our dedicated Surface Mount Technology (SMT) production line enables in-house surface-mount PCB assembly for the devices we manufacture, supporting closer oversight of electronic assembly, production quality and coordination between engineering and production teams.';


  readonly manufacturingCapabilities = [

    {
      number: '01',

      title: 'In-house PCB Assembly',

      description:
        'Surface-mount electronic assembly for CTPL-manufactured devices.'
    },

    {
      number: '02',

      title: 'Electronic Assembly Oversight',

      description:
        'Closer oversight of electronic assembly and manufacturing activities.'
    },

    {
      number: '03',

      title: 'Production Quality',

      description:
        'Manufacturing processes supporting consistent production quality.'
    },

    {
      number: '04',

      title: 'Engineering Coordination',

      description:
        'Coordination between engineering and production teams.'
    }

  ];


  // ====================================================
  // 04. INTERNATIONAL PRODUCT PORTFOLIO
  // ====================================================

  readonly internationalProducts: InternationalProduct[] = [

    {
      model: 'ETL01',

      title: 'Universal Application',

      description:
        'A speed management solution for compatible vehicle platforms.',

      image: ''
    },

    {
      model: 'ETL01-IZ',

      title: 'ISUZU-Specific Application',

      description:
        'A dedicated product designed for specified ISUZU vehicle applications.',

      image: ''
    },

    {
      model: 'MTL01',

      title: 'Mechanical Throttle',

      description:
        'Designed for compatible mechanical throttle systems.',

      image: ''
    }

  ];


  // ====================================================
  // 05. INTERNATIONAL MARKETS
  // ====================================================

  readonly internationalMarkets: InternationalMarket[] = [

    {
      name: 'Singapore',
      region: 'Southeast Asia'
    },

    {
      name: 'Philippines',
      region: 'Southeast Asia'
    },

    {
      name: 'Malaysia',
      region: 'Southeast Asia'
    },

    {
      name: 'Saudi Arabia',
      region: 'Middle East'
    },

    {
      name: 'UAE (Dubai)',
      region: 'Middle East'
    },

    {
      name: 'North Africa',
      region: 'Africa'
    },

    {
      name: 'European Markets',
      region: 'Europe'
    }

  ];

}