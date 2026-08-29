import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Vehicle } from '../../models/vehicle.model';
import { FALLBACK_VEHICLES, localVehicleImage, dailyRate } from '../../data/vehicles.data';
import { AnalyticsService } from '../../services/analytics.service';
import { SeoService } from '../../services/seo.service';

const GST_RATE = 0.18;

@Component({
    selector: 'app-checkout-page',
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './checkout-page.component.html'
})
export class CheckoutPageComponent implements OnInit {
  vehicle: Vehicle = FALLBACK_VEHICLES[1]; // Swift Dzire — sensible default if no ?vehicle= id given
  form: FormGroup;
  submitted = false;

  readonly locations = [
    'Kempegowda International Airport (BLR)',
    'Bangalore City Railway Station',
    'Vignanagar (Head Office)',
    'Jayanagar (Branch Office)'
  ];
  readonly idProofTypes = ['Aadhar Card', 'Passport', 'Voter ID'];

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
      pickupLocation: [this.locations[0], Validators.required],
      returnDifferentLocation: [false],
      dropoffLocation: [{ value: this.locations[0], disabled: true }, Validators.required],
      pickupDateTime: ['', Validators.required],
      dropoffDateTime: ['', Validators.required],

      fullName: ['', [Validators.required, Validators.maxLength(120)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],

      dateOfBirth: ['', Validators.required],
      nationality: ['Indian', Validators.required],
      idProofType: [this.idProofTypes[0], Validators.required],
      idNumber: ['', Validators.required],
      address: ['', Validators.required]
    });

    // A chauffeur drives, so the customer only needs to say WHERE the car
    // comes back to — same place by default, a different one only if asked.
    this.form.get('returnDifferentLocation')!.valueChanges.subscribe((different: boolean) => {
      const dropoff = this.form.get('dropoffLocation')!;
      if (different) {
        dropoff.enable({ emitEvent: false });
      } else {
        dropoff.setValue(this.form.value.pickupLocation, { emitEvent: false });
        dropoff.disable({ emitEvent: false });
      }
    });
    this.form.get('pickupLocation')!.valueChanges.subscribe((loc: string) => {
      if (!this.form.value.returnDifferentLocation) {
        this.form.get('dropoffLocation')!.setValue(loc, { emitEvent: false });
      }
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

  localImage(): string {
    return localVehicleImage(this.vehicle);
  }

  // Rough duration in whole days between the two datetime-local inputs.
  // Minimum of 1 so the summary never shows a zero/negative rental.
  get durationDays(): number {
    const pickup = this.form.value.pickupDateTime;
    const dropoff = this.form.value.dropoffDateTime;
    if (!pickup || !dropoff) return 1;
    const ms = new Date(dropoff).getTime() - new Date(pickup).getTime();
    if (isNaN(ms) || ms <= 0) return 1;
    return Math.max(1, Math.ceil(ms / (1000 * 60 * 60 * 24)));
  }

  // True once both dates are filled in and drop-off is actually after pick-up.
  get hasInvalidDateRange(): boolean {
    const pickup = this.form.value.pickupDateTime;
    const dropoff = this.form.value.dropoffDateTime;
    if (!pickup || !dropoff) return false;
    return new Date(dropoff).getTime() <= new Date(pickup).getTime();
  }

  get baseRate(): number {
    return dailyRate(this.vehicle);
  }

  get subtotal(): number {
    return this.baseRate * this.durationDays;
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
    if (this.form.invalid || this.hasInvalidDateRange) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    this.analytics.trackEvent('checkout_continue', {
      vehicle_name: this.vehicle.name,
      duration_days: this.durationDays,
      total: this.total
    });

    const message =
      `Hi Rent A Drive, I'd like to book the ${this.vehicle.name}.\n\n` +
      `Pick-up: ${v.pickupLocation} at ${this.formatDate(v.pickupDateTime)}\n` +
      `Drop-off: ${v.dropoffLocation} at ${this.formatDate(v.dropoffDateTime)}\n` +
      `Estimated total: ₹${this.total.toLocaleString('en-IN')} (${this.durationDays} day(s))\n\n` +
      `Name: ${v.fullName}\nPhone: ${v.phone}\nEmail: ${v.email}\n` +
      `${v.idProofType}: ${v.idNumber}`;

    const whatsappLink = 'https://wa.me/919900010356?text=' + encodeURIComponent(message);
    window.open(whatsappLink, '_blank', 'noopener');
    this.submitted = true;
  }
}
