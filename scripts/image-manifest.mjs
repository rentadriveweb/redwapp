// Central manifest: local asset key -> source URL on the old WordPress site.
// Used by scripts/download-images.mjs. Add new entries here if new photos are used.
// NOTE: 'logo' and 'logo-large' are intentionally NOT listed here — they're now
// the actual company logo (src/assets/images/logo*.png), not a WordPress fetch.
// Re-running the download script must never overwrite them.
export const IMAGE_MANIFEST = [
  { key: 'chauffeur',         url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-22-at-11.57.03-AM-360x480.jpeg' },
  { key: 'founder-manjunath', url: 'https://rentadrive.in/wp-content/uploads/2021/12/Rad-Pics-01.png' },
  { key: 'infra-01',          url: 'https://rentadrive.in/wp-content/uploads/2021/12/RaD-Car-images-01.png' },
  { key: 'believe-01',        url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-22-at-2.26.06-PM-96x96.jpeg' },
  { key: 'believe-02',        url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-22-at-2.26.15-PM-96x96.jpeg' },
  { key: 'believe-03',        url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-22-at-2.26.25-PM-96x96.jpeg' },
  { key: 'believe-04',        url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-22-at-2.26.37-PM-96x96.jpeg' },
  { key: 'believe-05',        url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-22-at-2.26.46-PM-96x96.jpeg' },
  { key: 'believe-06',        url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-22-at-2.26.56-PM-96x96.jpeg' },
  { key: 'believe-07',        url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-22-at-2.27.05-PM-96x96.jpeg' },
  { key: 'believe-08',        url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-22-at-2.27.15-PM-96x96.jpeg' },
  { key: 'why-rotor',         url: 'https://rentadrive.in/wp-content/uploads/2021/03/rotor.png' },
  { key: 'why-shocks',        url: 'https://rentadrive.in/wp-content/uploads/2021/03/shocks.png' },
  { key: 'why-tyre',          url: 'https://rentadrive.in/wp-content/uploads/2021/03/tyre-service.png' },
  { key: 'why-ac',            url: 'https://rentadrive.in/wp-content/uploads/2021/03/ac-repairs.png' },
  { key: 'testi-1',           url: 'https://rentadrive.in/wp-content/uploads/2020/06/ava-2.jpg' },
  { key: 'testi-2',           url: 'https://rentadrive.in/wp-content/uploads/2020/06/ava-1.jpg' },
  { key: 'car-etios',         url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-23-at-11.57.30-AM-480x336.jpeg' },
  { key: 'car-dzire',         url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-23-at-11.57.31-AM-480x336.jpeg' },
  { key: 'car-altis',         url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-23-at-11.57.31-AM-1-480x336.jpeg' },
  { key: 'car-sunny',         url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-23-at-11.57.31-AM-2-480x336.jpeg' },
  { key: 'car-innova',        url: 'https://rentadrive.in/wp-content/uploads/2022/01/Untitled-design-13.png' },
  { key: 'car-cclass',        url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-23-at-11.57.32-AM-480x336.jpeg' },
  { key: 'car-eclass',        url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-23-at-11.57.32-AM-1-480x336.jpeg' },
  { key: 'car-sclass',        url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-23-at-11.57.33-AM-480x336.jpeg' },
  { key: 'car-fortuner',      url: 'https://rentadrive.in/wp-content/uploads/2022/01/fortuner-exterior-right-front-three-quarter-19-1915x1082-e1642669580224-1024x546.jpeg' },
  { key: 'car-bmw',           url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-23-at-11.57.33-AM-1-480x336.jpeg' },
  { key: 'car-commuter',      url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-23-at-11.57.34-AM-480x336.jpeg' },
  { key: 'car-tempo',         url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-23-at-11.57.34-AM-1-480x336.jpeg' },
  { key: 'car-bus48',         url: 'https://rentadrive.in/wp-content/uploads/2021/12/WhatsApp-Image-2021-12-23-at-11.57.35-AM-480x336.jpeg' },
];
