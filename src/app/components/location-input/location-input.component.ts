import { Component, forwardRef, Input, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, takeUntil, tap } from 'rxjs/operators';
import { LocationSearchService, LocationSuggestion } from '../../services/location-search.service';

/**
 * Free-text location field with live address search suggestions (LocationIQ).
 * Drops into a reactive form exactly like a native input — bind it with
 * formControlName/[formControlName], same as any other control.
 *
 * If environment.locationIqApiKey is blank, LocationSearchService.search()
 * always returns an empty list, so this just behaves as a plain text field
 * with no dropdown — nothing breaks without a key configured.
 */
@Component({
    selector: 'app-location-input',
    standalone: true,
    imports: [CommonModule],
    providers: [
        { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LocationInputComponent), multi: true }
    ],
    template: `
    <div class="location-autocomplete">
      <input
        type="text"
        [value]="value"
        (input)="onInput($event)"
        (focus)="onFocus()"
        (blur)="onBlur()"
        [placeholder]="placeholder"
        [disabled]="disabled"
        autocomplete="off">
      <ul class="location-suggestions" *ngIf="showSuggestions && suggestions.length">
        <li *ngFor="let s of suggestions" (mousedown)="select(s)">{{ s.displayName }}</li>
      </ul>
      <div class="location-loading" *ngIf="loading">Searching…</div>
    </div>
  `
})
export class LocationInputComponent implements ControlValueAccessor, OnDestroy {
  @Input() placeholder = 'Type or pick a location';

  value = '';
  disabled = false;
  suggestions: LocationSuggestion[] = [];
  showSuggestions = false;
  loading = false;

  private readonly input$ = new Subject<string>();
  private readonly destroy$ = new Subject<void>();
  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private locationSearch: LocationSearchService) {
    this.input$
      .pipe(
        debounceTime(350),
        distinctUntilChanged(),
        tap(() => (this.loading = true)),
        switchMap((query) => this.locationSearch.search(query)),
        takeUntil(this.destroy$)
      )
      .subscribe((results) => {
        this.loading = false;
        this.suggestions = results;
        this.showSuggestions = results.length > 0;
      });
  }

  onInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.value = val;
    this.onChange(val);
    this.input$.next(val);
  }

  onFocus(): void {
    if (this.suggestions.length) this.showSuggestions = true;
  }

  // Delay hiding so a (mousedown) selection below still registers before
  // the input's blur would otherwise close the list first.
  onBlur(): void {
    setTimeout(() => (this.showSuggestions = false), 150);
    this.onTouched();
  }

  select(suggestion: LocationSuggestion): void {
    this.value = suggestion.displayName;
    this.onChange(this.value);
    this.suggestions = [];
    this.showSuggestions = false;
  }

  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: (val: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
