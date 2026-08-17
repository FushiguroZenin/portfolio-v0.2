"use client";

import type { CSSProperties } from "react";

export interface OrbProps {
  hoverIntensity?: number;
  rotateOnHover?: boolean;
  hue?: number;
  forceHoverState?: boolean;
  backgroundColor?: string;
  className?: string;
  style?: CSSProperties;
}

export default function Orb({
  hoverIntensity = 1,
  rotateOnHover = false,
  hue = 220,
  forceHoverState = false,
  backgroundColor = "#000000",
  className = "",
  style,
}: OrbProps) {
  const orbStyle: CSSProperties = {
    background: `radial-gradient(circle at 30% 30%, hsla(${(hue + 40) % 360} 100% 70% / 0.95), hsla(${hue} 100% 60% / 0.7), hsla(${(hue + 30) % 360} 100% 50% / 0.18), transparent 70%)`,
    boxShadow: `0 0 ${30 + hoverIntensity * 20}px hsla(${hue} 100% 60% / 0.65), 0 0 ${90 + hoverIntensity * 40}px hsla(${hue} 100% 60% / 0.2)`,
    transform: rotateOnHover || forceHoverState ? `scale(${1 + hoverIntensity * 0.12}) rotate(${forceHoverState ? 12 : 0}deg)` : "scale(1)",
    backgroundColor,
    ...style,
  };

  return (
    <div
      aria-label="orb background"
      className={`pointer-events-none absolute inset-0 m-auto h-[28rem] w-[28rem] rounded-full blur-3xl filter ${className}`.trim()}
      style={orbStyle}
    />
  );
}
