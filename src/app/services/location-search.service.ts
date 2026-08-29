import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface LocationSuggestion {
  displayName: string;
}

interface LocationIqResult {
  display_name: string;
}

/**
 * Address search via LocationIQ's free-tier Autocomplete API (5,000
 * requests/day, no credit card required — unlike raw OpenStreetMap Nominatim,
 * LocationIQ's terms explicitly permit autocomplete/search-as-you-type use).
 * https://locationiq.com
 */
@Injectable({ providedIn: 'root' })
export class LocationSearchService {
  private readonly baseUrl = 'https://api.locationiq.com/v1/autocomplete';

  constructor(private http: HttpClient) {}

  search(query: string): Observable<LocationSuggestion[]> {
    if (!environment.locationIqApiKey || query.trim().length < 3) {
      return of([]);
    }

    const params = new URLSearchParams({
      key: environment.locationIqApiKey,
      q: query,
      countrycodes: 'in',
      limit: '5',
      format: 'json'
    });

    return this.http.get<LocationIqResult[]>(`${this.baseUrl}?${params.toString()}`).pipe(
      map((results) => (results || []).map((r) => ({ displayName: r.display_name }))),
      // LocationIQ 404s when a query matches nothing at all — treat that the
      // same as "no results" rather than surfacing it as a real error.
      catchError(() => of([]))
    );
  }
}
