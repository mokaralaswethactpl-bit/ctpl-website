import {
  Component,
  computed,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';

import {
  SOP_DOCUMENTS_BY_STATE,
  type SopDocument
} from './sop-documents.data';

@Component({
  selector: 'app-approvals-sop',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './approvals.html',
  styleUrl: './approvals.scss'
})
export class ApprovalsSopComponent {

  readonly states = Object.keys(SOP_DOCUMENTS_BY_STATE);

  readonly selectedState = signal<string>('Andhra Pradesh');

  readonly selectedDocuments = computed<SopDocument[]>(() => {
    const state = this.selectedState();
    return SOP_DOCUMENTS_BY_STATE[state] ?? [];
  });

  selectState(state: string): void {
    this.selectedState.set(state);
  }

  // =====================================
  // STATE LOGOS
  // =====================================

  readonly stateLogos: Record<string, string> = {
    'Andhra Pradesh': 'assets/images/APMVTS.jpg',
    'Delhi': 'assets/images/delhi.png',
    'Karnataka': 'assets/images/karnataka.png',
    'Kerala': 'assets/images/Kerala.jpg',
    'Ladakh': 'assets/images/Ladakh.png',
    'Gujarat': 'assets/images/gujarat.jpg',
    'Himachal Pradesh': 'assets/images/Himachal-Pradesh.png',
    'Madhya Pradesh': 'assets/images/madhya-pradesh.png',
    'Maharashtra': 'assets/images/maharashtra.png',
    'Nagaland': 'assets/images/nagaland.png',
    'Jammu & Kashmir': 'assets/images/Jammu_Kashmir.png',
    'Odisha': 'assets/images/odisha-govt-authority.jpg',
    'Rajasthan': 'assets/images/Rajasthan.png',
    'Telangana': 'assets/images/Telangana.png',
    'Tripura': 'assets/images/GovtOfTripura.png',
    'Uttar Pradesh': 'assets/images/uttar-pradesh.png',
    'Uttarakhand': 'assets/images/uttrakhandShasan.png',
    'West Bengal': 'assets/images/WestBengalTransportDepartmentDIMTS-1.png',
    'Goa': 'assets/images/GOA.png',
    'Punjab': 'assets/images/punjab.png',
    'Haryana': 'assets/images/haryana.png',
    'Assam': 'assets/images/assam.png',
    'Tamil Nadu': 'assets/images/tamil-nadu.jpg',
    'Jharkhand': 'assets/images/jharkhand.png',
    'Bihar': 'assets/images/bihar.png'
  };

  readonly selectedStateLogo = computed(() => {
    const state = this.selectedState();
    return this.stateLogos[state] || 'assets/images/default.png';
  });

}