// ============================================
//  CINECART — tracking.js
//  GA4 + Meta Pixel initialisation
//  !! Replace placeholder IDs before going live !!
// ============================================

// ─────────────────────────────────────────────
//  STEP 1: Replace the two IDs below with your
//          real tracking IDs.
//
//  GA4_MEASUREMENT_ID  →  looks like "G-ABC123XYZ"
//  META_PIXEL_ID       →  looks like "1234567890123456"
// ─────────────────────────────────────────────

const CINECART_GA4_ID    = 'G-DSH8JFTHDG';   // ← replace
const CINECART_PIXEL_ID  = '27664587899796223'; // ← replace

// ── Google Analytics 4 ────────────────────────
(function loadGA4() {
  if (!CINECART_GA4_ID || CINECART_GA4_ID === 'G-XXXXXXXXXX') {
    console.warn('[CineCart] GA4 Measurement ID not set. Edit js/tracking.js.');
    return;
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${CINECART_GA4_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', CINECART_GA4_ID, {
    page_title: document.title,
    page_location: window.location.href,
    // Enhanced measurement is on by default in GA4
    // Uncomment below to disable specific auto-events:
    // send_page_view: true
  });

  console.log('[CineCart] GA4 initialised:', CINECART_GA4_ID);
})();


// ── Meta Pixel ────────────────────────────────
(function loadMetaPixel() {
  if (!CINECART_PIXEL_ID || CINECART_PIXEL_ID === 'XXXXXXXXXXXXXXXX') {
    console.warn('[CineCart] Meta Pixel ID not set. Edit js/tracking.js.');
    return;
  }

  /* eslint-disable */
  !function(f,b,e,v,n,t,s){
    if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)
  }(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */

  fbq('init', CINECART_PIXEL_ID);
  fbq('track', 'PageView');

  // NoScript fallback — inject into <body> if possible
  const noscript = document.createElement('noscript');
  noscript.innerHTML = `<img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=${CINECART_PIXEL_ID}&ev=PageView&noscript=1" />`;
  document.body?.appendChild(noscript);

  console.log('[CineCart] Meta Pixel initialised:', CINECART_PIXEL_ID);
})();


// ─────────────────────────────────────────────
//  HOW TO GET YOUR IDs
//
//  GA4 Measurement ID
//  1. Go to https://analytics.google.com
//  2. Admin → Data Streams → your web stream
//  3. Copy the Measurement ID  (e.g. G-ABC123XYZ)
//  4. Paste it as CINECART_GA4_ID above
//
//  Meta Pixel ID
//  1. Go to https://business.facebook.com/events_manager
//  2. Connect Data Sources → Web → Facebook Pixel → Create
//  3. Copy the Pixel ID  (16-digit number)
//  4. Paste it as CINECART_PIXEL_ID above
//
//  Custom Events fired by main.js:
//    add_to_cart          – when "Add to Cart" is clicked
//    view_item            – when a product card enters viewport
//    newsletter_signup    – on newsletter form submit
//    contact_form_submit  – on contact form submit
//    social_click         – on footer social link clicks
//    wishlist_add         – on heart icon click
// ─────────────────────────────────────────────
