
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type RightsIssueItem = {
  title: string;
  description: string;
  url: string;
};

@Component({
  selector: 'app-rights-issue',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './rights-issue.html',
  styleUrl: './rights-issue.scss'
})
export class RightsIssueComponent {

  // ==========================================
  // CTPL RIGHTS ISSUE — ACTUAL PDF DOCUMENTS
  // ==========================================

  readonly rightsItems: RightsIssueItem[] = [

    {
      title: 'DRAFT LETTER OF OFFER',
      description:
        'Containe Technologies Ltd - Rights Issued Draft Letter of Offer',
      url:
        'assets/documents/rights-issue/DLOF_CTPL_21-07-2026.pdf'
    },

    {
      title: 'BOARD MEETING OUTCOME',
      description:
        'Containe Technologies Ltd - Rights Issued Board Meeting Outcome',
      url:
        'assets/documents/rights-issue/5.-17-08-2026_BM-Outcome-for-second-BM-for-approval-of-rights.pdf'
    },

    {
      title: 'LETTER OF OFFER',
      description:
        'Containe Technologies Ltd - Letter of Offer',
      url:
        'assets/documents/rights-issue/LOF_CTPL_20-08-2026_clean-version.pdf'
    },

    {
      title: 'RE',
      description:
        'Containe Technologies Ltd - RE',
      url:
        'assets/documents/rights-issue/CTPL_RE.pdf'
    },

    {
      title: 'CAF',
      description:
        'Containe Technologies Ltd - CAF',
      url:
        'assets/documents/rights-issue/CTPL_CAF.pdf'
    }

  ];

}
