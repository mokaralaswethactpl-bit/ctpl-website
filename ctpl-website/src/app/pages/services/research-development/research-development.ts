/* ======================================================
   CTPL RESEARCH & DEVELOPMENT
====================================================== */

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';


// ======================================================
// 01. DATA INTERFACES
// ======================================================

interface ResearchProject {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  features: string[];
}

interface EngineeringCapability {
  code: string;
  title: string;
  description: string;
}

interface DevelopmentStage {
  number: string;
  title: string;
  description: string;
}


// ======================================================
// 02. COMPONENT CONFIGURATION
// ======================================================

@Component({
  selector: 'app-research-development',

  standalone: true,

  imports: [
    RouterLink
  ],

  templateUrl: './research-development.html',

  styleUrl: './research-development.scss'
})


export class ResearchDevelopmentComponent {


  // ====================================================
  // 03. RESEARCH & DEVELOPMENT INTRODUCTION
  // ====================================================

  readonly introduction = [

    'Research and development is a key part of CTPL’s technology strategy.',

    'Our engineering efforts focus on practical, adaptable automotive electronics and intelligent vehicle systems for Indian and international markets.',

    'We work on customized product development, vehicle communication interfaces, electronic control systems and integrated mobility solutions.'

  ];


  // ====================================================
  // 04. RESEARCH & ENGINEERING PROJECTS
  // ====================================================

  readonly researchProjects: ResearchProject[] = [

    // CNG AUTO LOCK SYSTEM

    {
      id: 'cng',

      number: '01',

      category: 'International Development',

      title: 'CNG Auto Lock System - Nigeria',

      description:
        'Development of a CNG auto lock system for vehicle applications in the Nigerian market, focusing on a specialized electronic control solution adapted to intended vehicle requirements.',

      features: [
        'Customized electronic control solution',
        'Vehicle-specific development',
        'Nigerian market applications'
      ]
    },


    // OBD, SLD & VLTD INTEGRATION

    {
      id: 'integration',

      number: '02',

      category: 'Vehicle System Integration',

      title: 'OBD, SLD & VLTD Integration',

      description:
        'Development and integration of vehicle diagnostic interfaces, speed management systems and vehicle location tracking technologies for applications involving manufacturers such as Olectra and JBM.',

      features: [
        'Vehicle diagnostic interfaces',
        'Speed management systems',
        'Vehicle location tracking',
        'Applications involving Olectra and JBM'
      ]
    },


    // RFID INTEGRATION WITH VLTD

    {
      id: 'rfid',

      number: '03',

      category: 'Connected Identification',

      title: 'RFID Integration with VLTD',

      description:
        'Research into combining RFID technology with vehicle location tracking systems to enable identification-based functions.',

      features: [
        'RFID-based vehicle tracking integration',
        'Potential driver identification',
        'Potential authorized vehicle usage',
        'Potential improvements to operational records'
      ]
    },


    // VEHICLE COMMUNICATION

    {
      id: 'electronics',

      number: '04',

      category: 'Automotive Engineering',

      title: 'Vehicle Communication & Custom Electronics',

      description:
        'Engineering solutions for vehicle CAN communication, hardware and firmware integration, electronic interfaces and application-specific product development.',

      features: [
        'Vehicle CAN communication',
        'Hardware and firmware integration',
        'Electronic interfaces',
        'Customized product development'
      ]
    }

  ];


  // ====================================================
  // 05. CORE ENGINEERING CAPABILITIES
  // ====================================================

  readonly capabilities: EngineeringCapability[] = [

    {
      code: 'CAN',

      title: 'Vehicle Communication',

      description:
        'Vehicle CAN communication interfaces and related automotive electronic integration.'
    },

    {
      code: 'OBD',

      title: 'Diagnostic Interfaces',

      description:
        'Development of vehicle diagnostic interfaces and connected vehicle data solutions.'
    },

    {
      code: 'RFID',

      title: 'Identification Technology',

      description:
        'Research into RFID-based identification functions integrated with vehicle tracking technologies.'
    },

    {
      code: 'IOT',

      title: 'Connected Electronics',

      description:
        'Automotive electronic control systems, embedded technologies and integrated mobility solutions.'
    }

  ];


  // ====================================================
  // 06. HARDWARE & FIRMWARE ENGINEERING
  // ====================================================

  readonly engineeringAreas = [

    {
      number: '01',

      title: 'Hardware Development',

      description:
        'Application-specific automotive electronics and electronic control systems.'
    },

    {
      number: '02',

      title: 'Firmware Integration',

      description:
        'Integration of firmware and hardware for automotive electronic applications.'
    },

    {
      number: '03',

      title: 'Vehicle Interfaces',

      description:
        'Vehicle communication interfaces and integration with compatible automotive systems.'
    },

    {
      number: '04',

      title: 'Customized Solutions',

      description:
        'Product development adapted to specific vehicle platforms and application requirements.'
    }

  ];


  // ====================================================
  // 07. ILLUSTRATIVE DEVELOPMENT WORKFLOW
  // ====================================================

  readonly developmentStages: DevelopmentStage[] = [

    {
      number: '01',

      title: 'Requirements',

      description:
        'Understanding vehicle requirements and intended product applications.'
    },

    {
      number: '02',

      title: 'Engineering',

      description:
        'Planning electronic interfaces, hardware and firmware requirements.'
    },

    {
      number: '03',

      title: 'Development',

      description:
        'Developing application-specific automotive electronic solutions.'
    },

    {
      number: '04',

      title: 'Integration',

      description:
        'Integrating electronic solutions with compatible vehicle systems.'
    }

  ];

}