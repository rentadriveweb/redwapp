import {
  AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Vehicle } from '../../models/vehicle.model';
import { FALLBACK_VEHICLES, localVehicleImage, dailyRate } from '../../data/vehicles.data';
import { AnalyticsService } from '../../services/analytics.service';
import { SeoService } from '../../services/seo.service';
import { GoogleMapsLoaderService } from '../../services/google-maps-loader.service';

const GST_RATE = 0.18;

@Component({
    selector: 'app-checkout-page',
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './checkout-page.component.html'
})
export class CheckoutPageComponent implements OnInit, AfterViewInit {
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

  @ViewChild('pickupInput') private pickupInputRef?: ElementRef<HTMLInputElement>;
  @ViewChild('dropoffInput') private dropoffInputRef?: ElementRef<HTMLInputElement>;
  @ViewChildren('extraInput') private extraInputRefs?: QueryList<ElementRef<HTMLInputElement>>;
  private readonly autocompletedInputs = new WeakSet<HTMLInputElement>();

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private analytics: AnalyticsService,
    private seo: SeoService,
    private mapsLoader: GoogleMapsLoaderService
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
      pickupDateTime: ['', Validators.required],
      dropoffLocation: [this.locations[0], Validators.required],
      multiDestination: [false],
      additionalDropoffs: this.fb.array<FormControl<string>>([]),

      fullName: ['', [Validators.required, Validators.maxLength(120)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],

      dateOfBirth: ['', Validators.required],
      nationality: ['Indian', Validators.required],
      idProofType: [this.idProofTypes[0], Validators.required],
      idNumber: ['', Validators.required],
      address: ['', Validators.required]
    });

    // "Multiple Destinations" only controls whether the extra-stops list is
    // shown — Drop-off Location itself is always a free, editable field.
    this.form.get('multiDestination')!.valueChanges.subscribe((multi: boolean) => {
      if (!multi) this.additionalDropoffs.clear();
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

  ngAfterViewInit(): void {
    // Only attaches real address-search suggestions if environment.googleMapsApiKey
    // is set — otherwise these fields just stay plain typed text with the
    // datalist's 4 preset suggestions, no error, no broken UI.
    this.mapsLoader.load().then((loaded) => {
      if (!loaded) return;

      if (this.pickupInputRef) {
        this.attachAutocomplete(this.pickupInputRef.nativeElement, this.form.get('pickupLocation')!);
      }
      if (this.dropoffInputRef) {
        this.attachAutocomplete(this.dropoffInputRef.nativeElement, this.form.get('dropoffLocation')!);
      }

      // Extra destination rows are added/removed dynamically, so attach to
      // whatever's there now and again whenever the list changes.
      this.attachToExtraInputs();
      this.extraInputRefs?.changes.subscribe(() => this.attachToExtraInputs());
    });
  }

  private attachToExtraInputs(): void {
    this.extraInputRefs?.forEach((ref, i) => {
      const control = this.additionalDropoffs.at(i);
      if (control) this.attachAutocomplete(ref.nativeElement, control);
    });
  }

  private attachAutocomplete(input: HTMLInputElement, control: AbstractControl): void {
    if (this.autocompletedInputs.has(input)) return;
    this.autocompletedInputs.add(input);

    const autocomplete = new window.google.maps.places.Autocomplete(input, {
      componentRestrictions: { country: 'in' },
      fields: ['name', 'formatted_address']
    });
    autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace();
      const value =
        place.name && place.formatted_address
          ? `${place.name}, ${place.formatted_address}`
          : place.formatted_address || place.name || input.value;
      control.setValue(value);
      control.markAsTouched();
    });
  }

  get f() {
    return this.form.controls;
  }

  get additionalDropoffs(): FormArray<FormControl<string>> {
    return this.form.get('additionalDropoffs') as FormArray<FormControl<string>>;
  }

  addLocation(): void {
    this.additionalDropoffs.push(this.fb.control(this.locations[0], { nonNullable: true }));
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

    const message =
      `Hi Rent A Drive, I'd like to book the ${this.vehicle.name}.\n\n` +
      `Pick-up: ${v.pickupLocation} at ${this.formatDate(v.pickupDateTime)}\n` +
      `Drop-off: ${stops}\n` +
      `Estimated total: ₹${this.total.toLocaleString('en-IN')} (8 hrs/80kM package)\n\n` +
      `Name: ${v.fullName}\nPhone: ${v.phone}\nEmail: ${v.email}\n` +
      `${v.idProofType}: ${v.idNumber}`;

    const whatsappLink = 'https://wa.me/919900010356?text=' + encodeURIComponent(message);
    window.open(whatsappLink, '_blank', 'noopener');
    this.submitted = true;
  }
}
