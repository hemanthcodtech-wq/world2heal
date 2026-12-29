"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/data/site";

export type CursorState = "default" | "link" | "view" | "explore" | "drag" | "play" | "native";

interface CursorContextValue {
  cursorState: CursorState;
  setCursorState: (state: CursorState) => void;
  locale: Locale;
}

const CursorContext = createContext<CursorContextValue>({
  cursorState: "default",
  setCursorState: () => {},
  locale: "pt",
});

export function CursorProvider({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const pathname = usePathname();

  useEffect(() => {
    setCursorState("default");
  }, [pathname]);

  return (
    <CursorContext.Provider value={{ cursorState, setCursorState, locale }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}
