export const environment = {
  production: true,
  apiUrl: '/api',
  siteUrl: 'https://www.rentadrive.in',
  gtmId: 'GTM-XXXXXXX',   // Replace with your real Google Tag Manager container ID
  ga4Id: 'G-XXXXXXXXXX',  // Replace with your real GA4 measurement ID
  // Google Cloud Console → APIs & Services → Credentials → create an API key,
  // restrict it to the "Places API" and www.rentadrive.in, then paste it here.
  // Location autocomplete on the checkout page falls back to plain typing
  // (no suggestions) when this is left blank — it doesn't break anything.
  googleMapsApiKey: ''
};
