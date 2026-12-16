"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtranslateSettings?: {
      default_language: string;
      native_language_names?: boolean;
      detect_browser_language?: boolean;
      languages: string[];
      wrapper_selector: string;
      flag_size: number;
      flag_style: string;
      switcher_open_direction: string;
      switcher_horizontal_position: string;
      switcher_vertical_position: string;
      alt_flags?: Record<string, string>;
    };
  }
}

export default function LanguageSwitcher() {
  useEffect(() => {
    // Configure GTranslate.
    window.gtranslateSettings = {
      default_language: "en",
      native_language_names: false,
      detect_browser_language: false,

      languages: [
        // International languages
        "en", // English 🇺🇸
        "fr", // French 🇫🇷
        "es", // Spanish 🇪🇸
        "de", // German 🇩🇪
        "pt", // Portuguese 🇵🇹
        "ru", // Russian 🇷🇺
        "zh-CN", // Chinese Simplified 🇨🇳
        "zh-TW", // Chinese Traditional 🇹🇼
        "ja", // Japanese 🇯🇵
        "ko", // Korean 🇰🇷
        "it", // Italian 🇮🇹
        "nl", // Dutch 🇳🇱
        "tr", // Turkish 🇹🇷
        "pl", // Polish 🇵🇱
        "uk", // Ukrainian 🇺🇦
        "el", // Greek 🇬🇷
        "sv", // Swedish 🇸🇪
        "no", // Norwegian 🇳🇴
        "da", // Danish 🇩🇰
        "fi", // Finnish 🇫🇮

        // Africa
        "sw", // Swahili

        "af", // Afrikaans
        "am", // Amharic
        "zu", // Zulu
        "xh", // Xhosa
        "so", // Somali
        "ny", // Chichewa
        "sn", // Shona

        // Middle East and South Asia
        "ar", // Arabic 🇸🇦
        "hi", // Hindi 🇮🇳
        "ur", // Urdu 🇵🇰
        "bn", // Bengali 🇧🇩
        "fa", // Persian 🇮🇷
        "ps", // Pashto 🇦🇫
        "gu", // Gujarati 🇮🇳
        "pa", // Punjabi 🇮🇳
        "ta", // Tamil 🇮🇳
        "te", // Telugu 🇮🇳
        "mr", // Marathi 🇮🇳
        "ml", // Malayalam 🇮🇳
        "ne", // Nepali 🇳🇵
        "si", // Sinhala 🇱🇰

        // Southeast and East Asia
        "id", // Indonesian 🇮🇩
        "ms", // Malay 🇲🇾
        "vi", // Vietnamese 🇻🇳
        "th", // Thai 🇹🇭
        "tl", // Filipino 🇵🇭
        "my", // Burmese 🇲🇲
        "km", // Khmer 🇰🇭
        "lo", // Lao 🇱🇦
        "mn", // Mongolian 🇲🇳

        // Other major European languages
        "ro", // Romanian 🇷🇴
        "hu", // Hungarian 🇭🇺
        "cs", // Czech 🇨🇿
        "sk", // Slovak 🇸🇰
        "bg", // Bulgarian 🇧🇬
        "hr", // Croatian 🇭🇷
        "sr", // Serbian 🇷🇸
        "he", // Hebrew 🇮🇱
        "sq", // Albanian 🇦🇱
        "ca", // Catalan
        "et", // Estonian 🇪🇪
        "lt", // Lithuanian 🇱🇹
        "lv", // Latvian 🇱🇻
        "is", // Icelandic 🇮🇸

        // Americas and Caribbean
        "ht", // Haitian Creole 🇭🇹
        "ceb", // Cebuano 🇵🇭
        "haw", // Hawaiian 🇺🇸
      ],

      wrapper_selector: ".gtranslate_wrapper",
      flag_style: "2d",
      flag_size: 24,

      alt_flags: {
        en: "usa",
      },

      switcher_open_direction: "top",
      switcher_horizontal_position: "left",
      switcher_vertical_position: "bottom",
    };

    // Work around GTranslate's faulty hover/focus lazy-loader.
    // Actual language selection remains functional.
    const preventFaultyLazyLoader = (event: Event) => {
      const target = event.target;

      if (target instanceof Element && target.closest(".gt_float_switcher")) {
        event.stopImmediatePropagation();
      }
    };

    document.addEventListener("pointerenter", preventFaultyLazyLoader, true);

    document.addEventListener("focusin", preventFaultyLazyLoader, true);

    // Load the GTranslate script only once.
    if (!document.getElementById("gtranslate-script")) {
      const script = document.createElement("script");

      script.id = "gtranslate-script";
      script.src = "https://cdn.gtranslate.net/widgets/latest/float.js";
      script.async = true;

      document.body.appendChild(script);
    }

    return () => {
      document.removeEventListener(
        "pointerenter",
        preventFaultyLazyLoader,
        true,
      );

      document.removeEventListener("focusin", preventFaultyLazyLoader, true);
    };
  }, []);

  return (
    <>
      <div className="gtranslate_wrapper" />

      <style jsx global>{`
        .gtranslate_wrapper {
          position: relative;
          z-index: 999999 !important;
        }

        .gt_float_switcher {
          z-index: 999999 !important;
          font-family: inherit !important;
        }

        .gt_float_switcher .gt-selected {
          background: #ffffff !important;
          color: #111111 !important;
          border-radius: 5px !important;
          font-size: 13px !important;
        }

        .gt_float_switcher .gt_options {
          z-index: 999999 !important;
          min-width: 220px !important;
        }

        .gt_float_switcher .gt_options a {
          white-space: nowrap !important;
          font-size: 12px !important;
          padding: 8px 12px !important;
        }

        /* Mobile screens */
        @media (max-width: 640px) {
          .gt_float_switcher {
            max-width: none !important;
            font-size: 11px !important;
          }

          .gt_float_switcher .gt-selected {
            font-size: 10px !important;
            padding: 5px 8px !important;
          }

          /* Wider dropdown */
          .gt_float_switcher .gt_options {
            width: 250px !important;
            min-width: 250px !important;
            max-width: 90vw !important;
            max-height: 300px !important;
            overflow-y: auto !important;
            overflow-x: hidden !important;
            box-sizing: border-box !important;
          }

          .gt_float_switcher .gt_options a {
            font-size: 10px !important;
            padding: 8px 10px !important;
            white-space: nowrap !important;
            line-height: 1.5 !important;
          }
        }

        /* Very small phones */
        @media (max-width: 380px) {
          .gt_float_switcher .gt_options {
            width: 230px !important;
            min-width: 230px !important;
            max-width: 90vw !important;
          }

          .gt_float_switcher .gt_options a {
            font-size: 9px !important;
          }
        }
      `}</style>
    </>
  );
}
