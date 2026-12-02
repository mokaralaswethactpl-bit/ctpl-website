/* ======================================================
   CTPL EMBEDDED e-SIM PRODUCT COMPONENT

   Product Information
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
  selector: 'app-embedded-esim',

  standalone: true,

  imports: [
    RouterLink
  ],

  templateUrl: './e-sim.html',

  styleUrl: './e-sim.scss'
})

export class EmbeddedEsimComponent {


  // ====================================================
  // 03. PRODUCT INFORMATION
  // ====================================================

  title = 'Embedded e-SIM';

  eyebrow = 'IOT CONNECTIVITY';

  summary = `Embedded e-SIM technology supports connectivity for compatible connected devices. It provides a digital SIM-based approach to device connectivity, helping support communication between devices and relevant digital platforms. It forms part of CTPL's connected mobility and IoT technology portfolio.`;


  // ====================================================
  // 04. ORIGINAL PRODUCT IMAGE
  // ====================================================

  image = 'assets/images/esim.png';

}


/* ======================================================
   END — CTPL EMBEDDED e-SIM PRODUCT COMPONENT
====================================================== */