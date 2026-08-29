import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Vehicle } from '../../models/vehicle.model';
import { FALLBACK_VEHICLES, localVehicleImage, dailyRate } from '../../data/vehicles.data';
import { AnalyticsService } from '../../services/analytics.service';
import { SeoService } from '../../services/seo.service';
import { LocationInputComponent } from '../../components/location-input/location-input.component';

const GST_RATE = 0.18;

interface IdProofFormat {
  pattern: RegExp;
  placeholder: string;
  hint: string;
}

// Real-world formats for each Indian ID type, used to validate + guide the
// ID Number field as the customer switches ID Proof.
const ID_PROOF_FORMATS: Record<string, IdProofFormat> = {
  'Aadhar Card': { pattern: /^\d{4}\s?\d{4}\s?\d{4}$/, placeholder: '1234 5678 9012', hint: '12 digits' },
  'Passport': { pattern: /^[A-Za-z]\d{7}$/, placeholder: 'A1234567', hint: '1 letter followed by 7 digits' },
  'Voter ID': { pattern: /^[A-Za-z]{3}\d{7}$/, placeholder: 'ABC1234567', hint: '3 letters followed by 7 digits' },
  // "Other" covers anything (PAN, driving licence, ration card, etc.) — no
  // fixed shape, so only require it's non-empty.
  'Other': { pattern: /^.+$/, placeholder: 'Document number', hint: 'Any government-issued ID number' }
};

@Component({
    selector: 'app-checkout-page',
    imports: [CommonModule, ReactiveFormsModule, RouterLink, LocationInputComponent],
    templateUrl: './checkout-page.component.html'
})
export class CheckoutPageComponent implements OnInit {
  vehicle: Vehicle = FALLBACK_VEHICLES[1]; // Swift Dzire — sensible default if no ?vehicle= id given
  form: FormGroup;
  submitted = false;

  readonly idProofTypes = ['Aadhar Card', 'Passport', 'Voter ID', 'Other'];
  readonly idProofFormats = ID_PROOF_FORMATS;

  // Nothing before "now" makes sense for a pick-up.
  readonly minDateTime = new Date().toISOString().slice(0, 16);

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private analytics: AnalyticsService,
    private seo: SeoService
  ) {
    // Read the vehicle id from router navigation state (set via [state] on the
    // "Book Now" links) rather than a query param, so the URL stays a clean
    // /checkout with no ?vehicle=... in it. getCurrentNavigation() is only
    // populated during the constructor phase of the navigation, hence doing
    // this here rather than in ngOnInit.
    const state = this.router.getCurrentNavigation()?.extras?.state as { vehicleId?: number } | undefined;
    const found = state?.vehicleId ? FALLBACK_VEHICLES.find(v => v.id === state.vehicleId) : null;
    if (found) this.vehicle = found;

    this.form = this.fb.group({
      pickupLocation: ['', Validators.required],
      pickupDateTime: ['', Validators.required],
      dropoffLocation: ['', Validators.required],
      multiDestination: [false],
      additionalDropoffs: this.fb.array<FormControl<string>>([]),

      fullName: ['', [Validators.required, Validators.maxLength(120)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],

      dateOfBirth: ['', Validators.required],
      nationality: ['Indian', Validators.required],
      idProofType: [this.idProofTypes[0], Validators.required],
      idNumber: ['', [Validators.required, Validators.pattern(ID_PROOF_FORMATS[this.idProofTypes[0]].pattern)]],
      otherDocumentName: [''],
      address: ['', Validators.required]
    });

    // "Multiple Destinations" only controls whether the extra-stops list is
    // shown — Drop-off Location itself is always a free, editable field.
    this.form.get('multiDestination')!.valueChanges.subscribe((multi: boolean) => {
      if (!multi) this.additionalDropoffs.clear();
    });

    // ID Number's expected format (and whether "specify document" is
    // required) depends entirely on which ID Proof type is selected.
    const idNumber = this.form.get('idNumber')!;
    const otherDocumentName = this.form.get('otherDocumentName')!;
    this.form.get('idProofType')!.valueChanges.subscribe((type: string) => {
      const format = ID_PROOF_FORMATS[type];
      idNumber.setValidators([Validators.required, Validators.pattern(format.pattern)]);
      idNumber.updateValueAndValidity();

      if (type === 'Other') {
        otherDocumentName.setValidators([Validators.required]);
      } else {
        otherDocumentName.clearValidators();
        otherDocumentName.setValue('');
      }
      otherDocumentName.updateValueAndValidity();
    });
  }

  ngOnInit(): void {
    this.seo.setPage({
      title: `Book ${this.vehicle.name} — Rent A Drive Bangalore`,
      description: `Complete your booking details for the ${this.vehicle.name} — chauffeur-driven rental from Rent A Drive Bangalore.`,
      path: '/checkout',
      // Per-visitor booking form, not content — shouldn't show up in search results.
      noindex: true
    });
  }

  get f() {
    return this.form.controls;
  }

  get additionalDropoffs(): FormArray<FormControl<string>> {
    return this.form.get('additionalDropoffs') as FormArray<FormControl<string>>;
  }

  addLocation(): void {
    this.additionalDropoffs.push(this.fb.control('', { nonNullable: true }));
  }

  removeLocation(index: number): void {
    this.additionalDropoffs.removeAt(index);
  }

  localImage(): string {
    return localVehicleImage(this.vehicle);
  }

  get baseRate(): number {
    return dailyRate(this.vehicle);
  }

  get subtotal(): number {
    return this.baseRate;
  }

  get taxes(): number {
    return Math.round(this.subtotal * GST_RATE);
  }

  get total(): number {
    return this.subtotal + this.taxes;
  }

  formatDate(value: string): string {
    if (!value) return '—';
    const d = new Date(value);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  // There's no payment/booking API behind this yet, so "continue" sends the
  // full trip request to the team over WhatsApp instead of pretending to
  // process a payment or move to a real "add-ons" step.
  onContinue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    this.analytics.trackEvent('checkout_continue', {
      vehicle_name: this.vehicle.name,
      total: this.total
    });

    const stops = [v.dropoffLocation, ...v.additionalDropoffs].join(' → ');
    const idLabel = v.idProofType === 'Other' ? v.otherDocumentName : v.idProofType;

    const message =
      `Hi Rent A Drive, I'd like to book the ${this.vehicle.name}.\n\n` +
      `Pick-up: ${v.pickupLocation} at ${this.formatDate(v.pickupDateTime)}\n` +
      `Drop-off: ${stops}\n` +
      `Estimated total: ₹${this.total.toLocaleString('en-IN')} (8 hrs/80kM package)\n\n` +
      `Name: ${v.fullName}\nPhone: ${v.phone}\nEmail: ${v.email}\n` +
      `${idLabel}: ${v.idNumber}`;

    const whatsappLink = 'https://wa.me/919900010356?text=' + encodeURIComponent(message);
    window.open(whatsappLink, '_blank', 'noopener');
    this.submitted = true;
  }
}
