"use client";

import { createContext, useCallback, useContext, useState } from "react";
import type { CursorVariant } from "@/types";

type CursorContextValue = {
  variant: CursorVariant;
  setVariant: (v: CursorVariant) => void;
};

const CursorContext = createContext<CursorContextValue>({
  variant: "default",
  setVariant: () => {},
});

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [variant, setVariantState] = useState<CursorVariant>("default");
  const setVariant = useCallback((v: CursorVariant) => setVariantState(v), []);
  return (
    <CursorContext.Provider value={{ variant, setVariant }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}

export function useCursorHandlers(variant: CursorVariant = "link") {
  const { setVariant } = useCursor();
  return {
    onMouseEnter: () => setVariant(variant),
    onMouseLeave: () => setVariant("default"),
  };
}
