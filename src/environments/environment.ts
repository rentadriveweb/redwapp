export const environment = {
  production: false,
  apiUrl: 'http://localhost:5080/api',
  siteUrl: 'http://localhost:4200',
  gtmId: 'GTM-XXXXXXX',   // Replace with your real Google Tag Manager container ID
  ga4Id: 'G-XXXXXXXXXX',  // Replace with your real GA4 measurement ID
  // Free tier, no credit card required: sign up at https://locationiq.com,
  // grab the access token from your dashboard, paste it here. Location
  // autocomplete on the checkout page falls back to plain typing (no
  // suggestions) when this is left blank — it doesn't break anything.
  locationIqApiKey: 'pk.4afb28666c7994064899a5437efea773'
};
