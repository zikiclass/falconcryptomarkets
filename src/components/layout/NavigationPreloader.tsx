"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function NavigationPreloader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setLoading(false);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, [pathname]);

  useEffect(() => {
    const handleNavigation = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest("a");
      if (!link) return;

      const href = link.getAttribute("href");

      if (
        !href ||
        href.startsWith("#") ||
        link.target === "_blank" ||
        link.hasAttribute("download") ||
        link.rel === "external"
      )
        return;

      const destination = new URL(href, window.location.href);

      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname) return;

      setLoading(true);

      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      timeoutRef.current = setTimeout(() => {
        setLoading(false);
      }, 12000);
    };

    document.addEventListener("click", handleNavigation, true);

    return () => {
      document.removeEventListener("click", handleNavigation, true);

      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  if (!loading) return null;

  const candles = [
    { height: 28, delay: "0s" },
    { height: 48, delay: "0.18s" },
    { height: 35, delay: "0.36s" },
  ];

  return (
    <div className="navigation-preloader" role="status" aria-live="polite">
      <div className="preloader-content">
        <div className="trading-chart">
          <div className="candles">
            {candles.map((candle, index) => (
              <div
                key={index}
                className="candle"
                style={{
                  animationDelay: candle.delay,
                  height: `${candle.height}px`,
                }}
              />
            ))}
          </div>
        </div>

        <p className="trading-loading">LOADING</p>

        <div className="preloader-caption">
          Preparing your trading experience
        </div>
      </div>
    </div>
  );
}
