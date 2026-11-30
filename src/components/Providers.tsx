"use client";

import { useEffect } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { ReactLenis, useLenis } from "lenis/react";
import { Toaster } from "sonner";
import { setLenis } from "@/lib/utils";
import ContextCursor from "@/components/ContextCursor";
import { PageTransitionProvider } from "@/components/PageTransition";

function LenisBridge() {
  const lenis = useLenis();
  useEffect(() => {
    setLenis(lenis);
    return () => setLenis(undefined);
  }, [lenis]);
  return null;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <PageTransitionProvider>
        {reduceMotion ? (
          children
        ) : (
          <ReactLenis root options={{ lerp: 0.12 }}>
            <LenisBridge />
            {children}
          </ReactLenis>
        )}
      </PageTransitionProvider>
      <ContextCursor />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: { background: "#111111", color: "#f5f4f0", border: "none", fontFamily: "var(--font-geist)" },
        }}
      />
    </MotionConfig>
  );
}
