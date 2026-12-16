"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore, type ReactNode } from "react";

import { SplashCursor } from "./splash-cursor";

// The fluid shader emits neutral-grey RGB with matching alpha. That blends
// correctly over dark backgrounds, but becomes white-on-white in light mode.
// Inverting the canvas output in light mode turns the same alpha field into a
// dark trail without rebuilding the WebGL simulation.
const LIGHT_COLOR = "#7f7f7f";
const DARK_COLOR = "#bdbdbd";

function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

// The effect only follows a mouse cursor. On touch screens it still runs a
// full WebGL fluid simulation for nothing, so skip it where there is no fine
// pointer (phones, tablets).
function useHasFinePointer(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(pointer: fine)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(pointer: fine)").matches,
    () => false
  );
}

export function ThemedSplashCursor(): ReactNode {
  const mounted = useIsMounted();
  const hasFinePointer = useHasFinePointer();
  const { resolvedTheme } = useTheme();
  if (!mounted || !hasFinePointer) return null;

  const isLight = resolvedTheme === "light";
  const color = isLight ? LIGHT_COLOR : DARK_COLOR;

  return (
    <SplashCursor
      // Half the default dye resolution: visually indistinguishable for a
      // cursor trail, but four times fewer shaded pixels per frame.
      SIM_RESOLUTION={96}
      DYE_RESOLUTION={720}
      SPLAT_RADIUS={0.08}
      COLOR_UPDATE_SPEED={6}
      COLOR={color}
      INVERT_OUTPUT={isLight}
    />
  );
}
