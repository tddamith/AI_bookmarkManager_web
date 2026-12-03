import Script from "next/script";

export const GTM_ID = "GTM-W7PKCVWL";

/**
 * Google Tag Manager with Google Consent Mode v2. Every consent type starts "denied" and is set from the visitor's saved choice
 * (cookie `tidypin_consent`, written by lib/consent.ts) before the container loads, so tags wait for permission.
 */
const snippet = `
window.dataLayer=window.dataLayer||[];
window.gtag=function(){dataLayer.push(arguments);};
(function(){
  var c={};try{var m=document.cookie.match(/(?:^|; )tidypin_consent=([^;]*)/);if(m)c=JSON.parse(decodeURIComponent(m[1]));}catch(e){}
  var a=c.a===1?'granted':'denied',k=c.m===1?'granted':'denied';
  gtag('consent','default',{analytics_storage:a,ad_storage:k,ad_user_data:k,ad_personalization:k});
})();
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');
`;

export function GoogleTagManager() {
  return <Script id="gtm" strategy="afterInteractive">{snippet}</Script>;
}
