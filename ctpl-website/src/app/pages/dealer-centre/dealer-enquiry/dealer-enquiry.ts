
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-dealer-enquiry',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './dealer-enquiry.html',
  styleUrl: './dealer-enquiry.scss'
})
export class DealerEnquiryComponent {

  private fb = inject(FormBuilder);

  /* =====================================
     FORM STATE
  ===================================== */

  formNotice = '';
  isSubmitting = false;

  /* =====================================
     DEALER ENQUIRY FORM
  ===================================== */

  dealerForm = this.fb.nonNullable.group({

    name: [
      '',
      Validators.required
    ],

    phone: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[0-9]{10}$/)
      ]
    ],

    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],

    enquiryType: [
      '',
      Validators.required
    ],

    message: [
      '',
      Validators.required
    ]

  });

  /* =====================================
     FIELD VALIDATION
  ===================================== */

  showError(field: string): boolean {

    const control = this.dealerForm.get(field);

    return !!control &&
      control.invalid &&
      (control.touched || control.dirty);

  }

  /* =====================================
     SEND DEALER ENQUIRY TO CTPL EMAIL
  ===================================== */

  async submitEnquiry(): Promise<void> {

    if (this.isSubmitting) {
      return;
    }

    this.formNotice = '';

    if (this.dealerForm.invalid) {
      this.dealerForm.markAllAsTouched();

      this.formNotice =
        'Please complete all required fields correctly.';

      return;
    }

    this.isSubmitting = true;

    const data = this.dealerForm.getRawValue();

    try {

      const response = await fetch(
        'https://formsubmit.co/ajax/info@containe.in',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },

          body: JSON.stringify({

            name: data.name.trim(),

            phone: data.phone.trim(),

            email: data.email.trim(),

            enquiry_type: data.enquiryType,

            message: data.message.trim(),

            _subject:
              'New Authorized Dealer Enquiry - CTPL Website',

            _template: 'table'

          })
        }
      );

      const result: {
        success?: boolean | string;
        message?: string;
      } = await response.json();

      console.log('CTPL dealer enquiry response:', {
        status: response.status,
        result
      });

      if (
        !response.ok ||
        (
          result.success !== true &&
          result.success !== 'true'
        )
      ) {
        throw new Error(
          result.message ||
          'Dealer enquiry submission failed.'
        );
      }

      /* SUCCESS */

      this.formNotice =
        'Your dealership enquiry has been submitted ' +
        'successfully. Thank you for contacting CTPL.';

      this.dealerForm.reset();

    } catch (error) {

      console.error(
        'CTPL dealer enquiry error:',
        error
      );

      this.formNotice =
        'Unable to submit your dealership enquiry. ' +
        'Please try again or email info@containe.in.';

    } finally {

      this.isSubmitting = false;

    }

  }

}
