import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../../services/contact.service';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
    selector: 'app-callback-form',
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './callback-form.component.html'
})
export class CallbackFormComponent {
  form: FormGroup;
  submitting = false;
  resultMessage = '';
  resultIsError = false;
  whatsappFallbackLink = '';

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService,
    private analytics: AnalyticsService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(120)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],
      message: ['', [Validators.required, Validators.maxLength(2000)]]
    });
  }

  get f() {
    return this.form.controls;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.resultMessage = '';
    this.whatsappFallbackLink = '';

    const values = this.form.value;

    this.contactService.submit(values).subscribe({
      next: (res) => {
        this.submitting = false;
        this.resultIsError = false;
        this.resultMessage = res.message || "Thanks — our team will call you back shortly.";
        this.analytics.trackEvent('contact_form_submit', { form_location: 'callback_form' });
        this.form.reset();
      },
      error: () => {
        this.submitting = false;
        this.resultIsError = true;
        this.resultMessage =
          "Couldn't send that automatically — tap below to send it on WhatsApp instead, or call us directly.";
        this.whatsappFallbackLink =
          'https://wa.me/919900010356?text=' +
          encodeURIComponent(
            `Hi Rent A Drive, my name is ${values.name}. ${values.message}\n\nContact: ${values.phone} / ${values.email}`
          );
        this.analytics.trackEvent('contact_form_error', { form_location: 'callback_form' });
      }
    });
  }
}
