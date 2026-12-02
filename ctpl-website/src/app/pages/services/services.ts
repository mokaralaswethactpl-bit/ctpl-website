import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { services } from '../../content';


@Component({
  selector: 'app-services',

  standalone: true,

  imports: [
    RouterLink
  ],

  templateUrl: './services.html',

  styleUrl: './services.scss'
})


export class Services {


  // ==========================================
  // 01. CTPL SERVICES DATA
  // ==========================================

  readonly services = services;


  // ==========================================
  // 02. SERVICE PAGE ROUTES
  // ==========================================

  private readonly serviceRoutes: Record<string, string> = {

    // Manufacturing & eSIM Solutions

    'manufacturing-esim':
      '/services/manufacturing-esim',


    // Research & Development

    'research-development':
      '/services/research-development',


    // Technical & Customer Support Services

    'technical-support':
      '/services/technical-support',


    // User Applications

    'user-applications':
      '/services/user-applications',


    // ITMS — Coming Soon

    'itms':
      '/services/itms',


    // Customer Support Timings

    'support-timings':
      '/services/support-timings'

  };


  // ==========================================
  // 03. GET SERVICE PAGE ROUTE
  // ==========================================

  getServiceRoute(slug: string): string {

    return this.serviceRoutes[slug]
      ?? '/page/' + slug;

  }

}