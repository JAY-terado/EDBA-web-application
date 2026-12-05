import React, { useEffect } from "react";
import AppRoutes from "@/routes/AppRoutes";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { scrollToSection } from "@/utils/scroll";

export const App: React.FC = () => {
  useEffect(() => {
    // Strip '#' from URL on initial load or if hashchange occurs
    const cleanHash = () => {
      if (window.location.hash) {
        const targetId = window.location.hash.replace("#", "");
        // Remove '#' from browser address bar immediately without reloading
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
        if (targetId) {
          setTimeout(() => {
            scrollToSection(targetId, window.location.pathname);
          }, 120);
        }
      }
    };

    cleanHash();
    window.addEventListener("hashchange", cleanHash);
    return () => window.removeEventListener("hashchange", cleanHash);
  }, []);

  return (
    <SmoothScroll>
      <AppRoutes />
    </SmoothScroll>
  );
};

export default App;
