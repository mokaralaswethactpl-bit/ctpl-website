
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  DomSanitizer,
  SafeResourceUrl
} from '@angular/platform-browser';

@Component({
  selector: 'app-customer-centre',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './customer-centre.html',
  styleUrl: './customer-centre.scss'
})
export class CustomerCentreComponent {

  /* ==========================================
     SERVICES
  ========================================== */

  private fb = inject(FormBuilder);
  private sanitizer = inject(DomSanitizer);

  /* ==========================================
     FORM STATE
  ========================================== */

  formNotice = '';
  isSubmitting = false;

  /* ==========================================
     GOOGLE MAP
  ========================================== */

  readonly mapUrl: SafeResourceUrl =
    this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://maps.google.com/maps?q=' +
      encodeURIComponent(
        '3-13-142 Gokul Nagar Mallapur Hyderabad Telangana 500076 India'
      ) +
      '&z=11&output=embed'
    );

  /* ==========================================
     CONTACT FORM
  ========================================== */

  contactForm = this.fb.nonNullable.group({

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

  /* ==========================================
     FIELD VALIDATION
  ========================================== */

  showError(field: string): boolean {

    const control = this.contactForm.get(field);

    return !!control &&
      control.invalid &&
      (control.touched || control.dirty);

  }

  /* ==========================================
     SEND ENQUIRY TO CTPL EMAIL
  ========================================== */

 
async submitContact(): Promise<void> {

  if (this.isSubmitting) {
    return;
  }

  this.formNotice = '';

  if (this.contactForm.invalid) {
    this.contactForm.markAllAsTouched();

    this.formNotice =
      'Please complete all required fields correctly.';

    return;
  }

  this.isSubmitting = true;

  const data = this.contactForm.getRawValue();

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
          _subject: 'New Customer Enquiry - CTPL Website',
          _template: 'table'
        })
      }
    );

    const result: {
      success?: boolean | string;
      message?: string;
    } = await response.json();

    console.log('FormSubmit response:', {
      status: response.status,
      result
    });

    if (
      !response.ok ||
      (result.success !== true &&
       result.success !== 'true')
    ) {
      throw new Error(
        result.message ||
        'Submission failed. HTTP ' + response.status
      );
    }

    this.formNotice =
      'Your enquiry has been submitted successfully. ' +
      'Thank you for contacting CTPL.';

    this.contactForm.reset();

  } catch (error) {

    console.error('CTPL FormSubmit error:', error);

    this.formNotice =
      'Unable to submit your enquiry. ' +
      'Please try again or email info@containe.in.';

  } finally {

    this.isSubmitting = false;

  }
}

}
