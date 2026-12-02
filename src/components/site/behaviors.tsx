"use client";

import { useEffect } from "react";

// The original theme scripts (jQuery, Swiper, AOS, frontend.js), loaded in order after hydration
// so their DOM changes never collide with React's.
const SCRIPTS = ["https://code.jquery.com/jquery-3.7.1.min.js", "https://cdn.jsdelivr.net/npm/swiper@11.2.10/swiper-bundle.min.js", "NAD-core.min.js", "SmoothScroll.min.js", "frontend.js", "site.js"];

type Props = { i18n: Record<string, string>; ttI18n: Record<string, string>; email: string };

export function Behaviors({ i18n, ttI18n, email }: Props) {
  useEffect(() => {
    Object.assign(window, { translateText: i18n, ttI18n, siteEmail: email });
    let cancelled = false;
    (async () => {
      for (const src of SCRIPTS) {
        if (cancelled) return;
        await new Promise((resolve) => {
          const s = document.createElement("script");
          s.src = src.startsWith("http") ? src : `/js/${src}`;
          s.onload = s.onerror = resolve;
          document.body.appendChild(s);
        });
      }
      // jQuery's ready() already fired before these loaded; it still runs queued handlers immediately.
    })();
    return () => {
      cancelled = true;
    };
  }, [i18n, ttI18n, email]);
  return null;
}
