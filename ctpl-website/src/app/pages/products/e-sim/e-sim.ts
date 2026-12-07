/* ======================================================
   CTPL — EMBEDDED e-SIM PRODUCT COMPONENT
====================================================== */

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';


/* ======================================================
   01. COMPONENT CONFIGURATION
====================================================== */

@Component({
  selector: 'app-embedded-esim',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './e-sim.html',
  styleUrl: './e-sim.scss'
})

export class EmbeddedEsimComponent {

  /* ====================================================
     02. PRODUCT INFORMATION
  ==================================================== */

  readonly title = 'Embedded e-SIM';

  readonly eyebrow = 'IOT CONNECTIVITY';

  readonly summary = `Embedded e-SIM technology supports connectivity for compatible connected devices. It provides a digital SIM-based approach to device connectivity, helping support communication between devices and relevant digital platforms. It forms part of CTPL's connected mobility and IoT technology portfolio.`;

  /* ====================================================
     03. ORIGINAL PRODUCT IMAGE
  ==================================================== */

  readonly image = 'assets/images/esim.png';

}

/* END — EMBEDDED e-SIM COMPONENT */