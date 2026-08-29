import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

declare global {
  interface Window {
    google?: any;
  }
}

/**
 * Lazily loads the Google Maps JavaScript API (Places library) exactly once,
 * client-side only. Used for address autocomplete on the checkout page.
 *
 * If environment.googleMapsApiKey is blank, load() resolves to `false` instead
 * of throwing — callers should fall back to a plain text input with no
 * suggestions rather than break the page.
 */
@Injectable({ providedIn: 'root' })
export class GoogleMapsLoaderService {
  private loadPromise: Promise<boolean> | null = null;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  load(): Promise<boolean> {
    if (!isPlatformBrowser(this.platformId)) return Promise.resolve(false);
    if (!environment.googleMapsApiKey) return Promise.resolve(false);
    if (window.google?.maps?.places) return Promise.resolve(true);
    if (this.loadPromise) return this.loadPromise;

    this.loadPromise = new Promise<boolean>((resolve) => {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${environment.googleMapsApiKey}&libraries=places&loading=async`;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(!!window.google?.maps?.places);
      script.onerror = () => resolve(false);
      document.head.appendChild(script);
    });

    return this.loadPromise;
  }
}
