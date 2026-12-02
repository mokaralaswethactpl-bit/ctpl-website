/* ======================================================
   CTPL GEO-LIMITS GSLD PRODUCT COMPONENT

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
  selector: 'app-geo-limits-gsld',

  standalone: true,

  imports: [
    RouterLink
  ],

  templateUrl: './gsld.html',

  styleUrl: './gsld.scss'
})


export class GeoLimitsGsldComponent {


  // ====================================================
  // 03. PRODUCT INFORMATION
  // ====================================================

  title = 'Geo-Limits · GSLD';

  eyebrow = 'GEO-FENCING SPEED MANAGEMENT';

  summary = `Geo-Limits GSLD is a vehicle speed management solution associated with geographical speed limiting applications. It is designed around the concept of location-based speed control, supporting different speed management requirements across defined geographical areas. The solution forms part of CTPL's vehicle safety and speed management product portfolio.`;


  // ====================================================
  // 04. ORIGINAL PRODUCT IMAGE
  // ====================================================

  image = 'assets/images/geo-limits-gsld.png';

}


/* ======================================================
   END — CTPL GEO-LIMITS GSLD PRODUCT COMPONENT
====================================================== */