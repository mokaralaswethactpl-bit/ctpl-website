/* ======================================================
   CTPL LIMITS EPI PRODUCT COMPONENT

   Original Product Information
   Original Product Image
   Automatic CSS Packaging Animation
====================================================== */


// ======================================================
// 01. ANGULAR IMPORTS
// ======================================================

import { Component } from '@angular/core';

import { RouterLink } from '@angular/router';


// ======================================================
// 02. COMPONENT CONFIGURATION
// ======================================================

@Component({

  selector: 'app-limits-epi',

  standalone: true,

  imports: [
    RouterLink
  ],

  templateUrl: './limits.html',

  styleUrl: './limits.scss'

})

export class LimitsEpiComponent {


  // ====================================================
  // 03. ORIGINAL PRODUCT INFORMATION
  // ====================================================

  title = 'Limits · EPI';

  eyebrow = 'ELECTRONIC PEDAL INTERFACE';

  summary = `Limits EPI is an electronic pedal interface solution associated with vehicle speed limiting applications. It is designed to support speed management requirements through an electronic interface with the vehicle's accelerator pedal system. The solution forms part of CTPL's vehicle safety and speed management product portfolio.`;


  // ====================================================
  // 04. ORIGINAL PRODUCT IMAGE
  // ====================================================

  image = 'assets/images/limits-epi.png';


  // ====================================================
  // 05. SOURCE WEBSITE
  // ====================================================

  source = 'https://containe.in/';

}


/* ======================================================
   END — CTPL LIMITS EPI PRODUCT COMPONENT
====================================================== */