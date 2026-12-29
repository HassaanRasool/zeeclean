'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { TRACKING_CONFIG } from '@/data/trackingConfig';
import { trackLead } from '@/lib/tracking';

const { gtmId, ga4Id } = TRACKING_CONFIG;

export const Analytics = () => {
  useEffect(() => {
    // One listener covers every WhatsApp and phone link, including ones added later.
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest('a') : null;
      // Job and partner messages are not customer leads.
      if (!link || link.dataset.lead === 'no') return;
      if (link.protocol === 'tel:') {
        trackLead('call_click');
      } else if (link.hostname === 'wa.me') {
        trackLead('whatsapp_click');
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  if (gtmId) {
    return (
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
      </Script>
    );
  }

  if (ga4Id) {
    return (
      <>
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config','${ga4Id}');`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="afterInteractive" />
      </>
    );
  }

  return null;
};
