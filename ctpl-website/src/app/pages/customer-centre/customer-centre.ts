import {
  Component,
  inject,
  ChangeDetectorRef
} from '@angular/core';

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

  private fb = inject(FormBuilder);
  private sanitizer = inject(DomSanitizer);
  private cdr = inject(ChangeDetectorRef);

  /* FORM STATE */

  formNotice = '';
  isSubmitting = false;
  isSuccess = false;

  /* GOOGLE MAP */

  readonly mapUrl: SafeResourceUrl =
    this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://maps.google.com/maps?q=' +
      encodeURIComponent(
        '3-13-142 Gokul Nagar Mallapur Hyderabad Telangana 500076 India'
      ) +
      '&z=5&output=embed'
    );

  /* CONTACT FORM */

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

  /* FIELD VALIDATION */

  showError(field: string): boolean {

    const control = this.contactForm.get(field);

    return !!control &&
      control.invalid &&
      (control.touched || control.dirty);
  }

  /* SEND CUSTOMER ENQUIRY */

  async submitContact(): Promise<void> {

    if (this.isSubmitting) {
      return;
    }

    this.formNotice = '';
    this.isSuccess = false;

    if (this.contactForm.invalid) {

      this.contactForm.markAllAsTouched();

      this.formNotice =
        'Please complete all required fields correctly.';

      this.cdr.markForCheck();

      return;
    }

    this.isSubmitting = true;

    this.cdr.markForCheck();

    const data = this.contactForm.getRawValue();

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 20000);

    try {

      const response = await fetch(
        'https://formsubmit.co/ajax/info@containe.in',
        {
          method: 'POST',

          signal: controller.signal,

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
              'New Customer Enquiry - CTPL Website',

            _template: 'table'

          })
        }
      );

      const result: {
        success?: boolean | string;
        message?: string;
      } = await response.json();

      if (
        !response.ok ||
        (
          result.success !== true &&
          result.success !== 'true'
        )
      ) {
        throw new Error(
          result.message || 'Submission failed'
        );
      }

      /* SUCCESS */

      this.isSuccess = true;

      this.formNotice =
        'Thank you for contacting CTPL. ' +
        'Our team will get in touch with you shortly.';

      this.contactForm.reset();

    } catch (error) {

      this.isSuccess = false;

      if (controller.signal.aborted) {

        this.formNotice =
          'We could not confirm your submission. ' +
          'Please contact info@containe.in before submitting again.';

      } else {

        this.formNotice =
          'Unable to confirm your enquiry submission. ' +
          'Please contact info@containe.in for assistance.';

      }

      console.error('Contact form error:', error);

    } finally {

      clearTimeout(timeout);

      this.isSubmitting = false;

      this.cdr.markForCheck();

    }
  }
}