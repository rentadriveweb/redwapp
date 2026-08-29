export const environment = {
  production: false,
  apiUrl: 'http://localhost:5080/api',
  siteUrl: 'http://localhost:4200',
  gtmId: 'GTM-XXXXXXX',   // Replace with your real Google Tag Manager container ID
  ga4Id: 'G-XXXXXXXXXX',  // Replace with your real GA4 measurement ID
  // Google Cloud Console → APIs & Services → Credentials → create an API key,
  // restrict it to the "Places API" and your domain(s), then paste it here.
  // Location autocomplete on the checkout page falls back to plain typing
  // (no suggestions) when this is left blank — it doesn't break anything.
  googleMapsApiKey: ''
};
