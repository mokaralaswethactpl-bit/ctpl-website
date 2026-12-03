
// ==========================================
// CTPL APPROVALS & SOP
// STATE-WISE PDF DOCUMENTS
// ==========================================

export interface SopDocument {
  title: string;
  url: string;
  kind: 'sop' | 'approval';
}

export const SOP_DOCUMENTS_BY_STATE:
  Record<string, SopDocument[]> = {

  'Andhra Pradesh': [
    {
      title: 'SOP',
      kind: 'sop',
      url: 'assets/documents/approvals-sop/andhra-pradesh/Andhra_Pradesh_sop.pdf'
    },
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/andhra-pradesh/approval.pdf'
    }
  ],

  'Delhi': [
    {
      title: 'SOP',
      kind: 'sop',
      url: 'assets/documents/approvals-sop/delhi/sop.pdf'
    },
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/delhi/Delhi_approval.pdf'
    }
  ],

  'Karnataka': [],

  'Kerala': [
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/kerala/Kerala_approval.pdf'
    }
  ],

  'Ladakh': [
    {
      title: 'SOP',
      kind: 'sop',
      url: 'assets/documents/approvals-sop/ladakh/Ladakh_sop.pdf'
    },
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/ladakh/approval.pdf'
    }
  ],

  'Gujarat': [],

  'Himachal Pradesh': [
    {
      title: 'SOP',
      kind: 'sop',
      url: 'assets/documents/approvals-sop/himachal-pradesh/Himachal_Pradesh_sop.pdf'
    },
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/himachal-pradesh/approval.pdf'
    }
  ],

  'Madhya Pradesh': [
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/madhya-pradesh/Madhya_Pradesh_approval.pdf'
    }
  ],

  'Maharashtra': [
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/maharashtra/Maharashtra_approval.pdf'
    }
  ],

  'Nagaland': [
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/nagaland/Nagaland_approval.pdf'
    }
  ],

  'Jammu & Kashmir': [],

  'Odisha': [
    {
      title: 'SOP',
      kind: 'sop',
      url: 'assets/documents/approvals-sop/odisha/sop.pdf'
    },
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/odisha/Odisha_approval.pdf'
    }
  ],

  'Rajasthan': [
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/rajasthan/Rajasthan_approval.pdf'
    }
  ],

  'Telangana': [
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/telangana/Telangana_approval.pdf'
    }
  ],

  'Tripura': [
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/tripura/Tripura_approval.pdf'
    }
  ],

  'Uttar Pradesh': [
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/uttar-pradesh/Uttar_Pradesh_approval.pdf'
    }
  ],

  'Uttarakhand': [
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/uttarakhand/Uttarakhand_approval.pdf'
    }
  ],

  'West Bengal': [
    {
      title: 'SOP',
      kind: 'sop',
      url: 'assets/documents/approvals-sop/west-bengal/sop.pdf'
    },
    {
      title: 'Approval',
      kind: 'approval',
      url: 'assets/documents/approvals-sop/west-bengal/approval.pdf'
    }
  ],

  'Goa': [],

  'Punjab': [
    {
      title: 'SOP',
      kind: 'sop',
      url: 'assets/documents/approvals-sop/punjab/Punjab_sop.pdf'
    }
  ],

  'Haryana': [
    {
      title: 'SOP',
      kind: 'sop',
      url: 'assets/documents/approvals-sop/haryana/sop.pdf'
    }
  ],

  'Assam': [
    {
      title: 'SOP',
      kind: 'sop',
      url: 'assets/documents/approvals-sop/assam/Assam_sop.pdf'
    }
  ],

  'Tamil Nadu': [],

  'Jharkhand': [],

  'Bihar': []

};
