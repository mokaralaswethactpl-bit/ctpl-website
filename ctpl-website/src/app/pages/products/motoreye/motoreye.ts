/* ======================================================
   CTPL MOTOREYE EFRT PRODUCT COMPONENT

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

  selector: 'app-motoreye-efrt',

  standalone: true,

  imports: [
    RouterLink
  ],

  templateUrl: './motoreye.html',

  styleUrl: './motoreye.scss'

})

export class MotoreyeEfrtComponent {


  // ====================================================
  // 03. ORIGINAL PRODUCT INFORMATION
  // ====================================================

  title = 'MotorEye · EFRT';

  eyebrow = 'SPEED MANAGEMENT';

  summary = `Advanced speed limiting solution for legacy commercial vehicles.`;


  // ====================================================
  // 04. ORIGINAL PRODUCT IMAGE
  // ====================================================

  image = 'assets/images/motoreye.png';


  // ====================================================
  // 05. SOURCE WEBSITE
  // ====================================================

  source = 'https://containe.in/motoreye-model-efrt/';

}


/* ======================================================
   END — CTPL MOTOREYE EFRT PRODUCT COMPONENT
====================================================== */