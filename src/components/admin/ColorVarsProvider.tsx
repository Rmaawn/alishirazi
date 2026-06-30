"use client";

import { useEffect } from "react";
import { buildColorCss, loadColors } from "@/lib/admin/store";

export const COLORS_CHANGED_EVENT = "admin-colors-changed";
const STYLE_ID = "admin-color-overrides";

/**
 * Applies the admin's saved colour overrides to the whole site by injecting a
 * single <style> element. Per-browser (localStorage) by design — for a public,
 * permanent change the admin exports the palette and commits it to globals.css.
 */
export function ColorVarsProvider() {
  useEffect(() => {
    function apply() {
      const css = buildColorCss(loadColors());
      let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
      if (!css) {
        el?.remove();
        return;
      }
      if (!el) {
        el = document.createElement("style");
        el.id = STYLE_ID;
        document.head.appendChild(el);
      }
      el.textContent = css;
    }

    apply();
    window.addEventListener(COLORS_CHANGED_EVENT, apply);
    window.addEventListener("storage", apply);
    return () => {
      window.removeEventListener(COLORS_CHANGED_EVENT, apply);
      window.removeEventListener("storage", apply);
    };
  }, []);

  return null;
}
