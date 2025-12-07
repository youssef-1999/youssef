// ThreeBackground.jsx
import { useEffect, useRef } from "react";

export default function ThreeBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    function initUnicorn() {
      if (window.UnicornStudio && typeof window.UnicornStudio.init === "function") {
        window.UnicornStudio.init();
        window.UnicornStudio.isInitialized = true;
      }
    }

    if (!window.UnicornStudio) {
      window.UnicornStudio = { isInitialized: false };
      const script = document.createElement("script");
      script.src =
        "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.35/dist/unicornStudio.umd.js";
      script.async = true;
      script.onload = initUnicorn;
      document.head.appendChild(script);
    } else if (!window.UnicornStudio.isInitialized) {
      initUnicorn();
    }
  }, []);

  return (
    <div
      ref={containerRef}
      data-us-project="wKPCqR0YodX7ljSD3DKf"
      className="absolute inset-0 w-full h-full -z-10 "
    ></div>
  );
}
