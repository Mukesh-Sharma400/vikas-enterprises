"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import StyledComponentsRegistry from "./registry";
import { ThemeProvider } from "@/app/components/ThemeProvider";
import { ContactProvider } from "@/app/components/ContactProvider";

export function Providers({ children }) {
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 700,
      easing: "ease-out-cubic",
      offset: 40,
      // Skip scroll animations for people who ask for less motion
      disable: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  return (
    <StyledComponentsRegistry>
      <ThemeProvider>
        <ContactProvider>{children}</ContactProvider>
      </ThemeProvider>
    </StyledComponentsRegistry>
  );
}
