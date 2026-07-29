"use client";

import { ReactNode } from "react";
import SmoothScrollProvider from "./SmoothScrollProvider";
import CursorProvider from "./CursorProvider";
import MotionProvider from "./MotionProvider";

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <SmoothScrollProvider>
      <CursorProvider>
        <MotionProvider>
          {children}
        </MotionProvider>
      </CursorProvider>
    </SmoothScrollProvider>
  );
}