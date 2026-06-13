"use client";

import { useReducedMotion } from "framer-motion";

// Small wrapper so we can import from one place.
export function usePrefersReducedMotion() {
  return useReducedMotion();
}

