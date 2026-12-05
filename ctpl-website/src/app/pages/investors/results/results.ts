
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type ReportDocument = {
  year: string;
  label: string;
  url: string | null;
};

@Component({
  selector: 'app-results-reports',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './results.html',
  styleUrl: './results.scss'
})
export class ResultsReportsComponent {

  activeTab = signal(0);

  selectTab(index: number): void {
    this.activeTab.set(index);
  }

  tabs: string[] = [
    'Annual Reports',
    'Financial Results',
    'Un-claimed Dividend',
    'Scrutinizer Report',
    'Newspaper Publication',
    'Annual Return',
    'Voting Results',
    'Public Notice'
  ];

  annualReports: ReportDocument[] = [
    {
      year: '2025 – 2026',
      label: 'VIEW PDF',
      url: 'assets/documents/results/annual reports/Containe_Annual-Report_2025-26_Final.pdf'
    },
    {
      year: '2024 – 2025',
      label: 'VIEW PDF',
      url: 'assets/documents/results/annual reports/Contanine-Technologies_Annual-report_F-Yr.-2024-25.pdf'
    },
    {
      year: '2023 – 2024',
      label: 'VIEW PDF',
      url:'assets/documents/results/annual reports/CTL_Annual-Report-Intimation_Signed.pdf'

    },
    {
      year: '2022 – 2023',
      label: 'VIEW PDF',
       url: 'assets/documents/results/annual reports/Submission-of-Annual-Report-for-the-Financial-Year-2022-23.pdf'

    }
  ];

  financialResults = [
    {
      year: '2025 – 26',
      sixMonthsUrl: 'assets/documents/results/financial results/Financial_Results_H1_2025-26.pdf',
      fullYearUrl: 'assets/documents/results/financial results/Board_Meeting_Outcome_25.05.2026.pdf'
    },
    {
      year: '2024 – 25',
      sixMonthsUrl:'assets/documents/results/financial results/Financial_Results_H1_2024-25.pdf' ,
      fullYearUrl: 'assets/documents/results/financial results/Financial_Results_H2_2024-25.pdf'
    },
    {
      year: '2023 – 24',
      sixMonthsUrl: 'assets/documents/results/financial results/Financial_Results_H1_2023-24.pdf',
      fullYearUrl: 'assets/documents/results/financial results/Financial_Results_H2_2023-24.pdf'
    },
    {
      year: '2022 – 23',
      sixMonthsUrl: 'assets/documents/results/financial results/Financial_Results_H1_2022-23.pdf',
      fullYearUrl: 'assets/documents/results/financial results/Financial_Results_H2_2022-23.pdf'
    }
  ];

  scrutinizerReports: ReportDocument[] = [
    {
      year: '2024 – 2025',
      label: 'VIEW PDF',
      url:'assets/documents/results/scrutinizer reports/Scrutinizers-Report2024-25.pdf'
    },
    {
      year: '2023 – 2024',
      label: 'VIEW PDF',
      url: 'assets/documents/results/scrutinizer reports/Scrutinizers-Report2023-24.pdf'
    },
    {
      year: '2022 – 2023',
      label: 'VIEW PDF',
      url: 'assets/documents/results/scrutinizer reports/Scrutinizers-Report2022-23.pdf'
    }
  ];

  annualReturns: ReportDocument[] = [
    {
      year: '2024 – 2025',
      label: 'MGT-7',
      url: 'assets/documents/results/annual returns/Annual_Returns_2025.pdf'
    },
    {
      year: '2023 – 2024',
      label: 'MGT-7',
      url: 'assets/documents/results/annual returns/Annual_Returns_2024.pdf'
    },
    {
      year: '2022 – 2023',
      label: 'MGT-7',
      url: 'assets/documents/results/annual returns/Annual_Returns_2023.pdf'
    }
  ];

}
