import { useState } from "react";
import LiquidGlass from "liquid-glass-react";

/**
 * liquid-glass-react, fitted to the page. The library stacks its layers
 * absolutely around one centre point, so it cannot sit in normal flow: this
 * gives it a box to float in (size the box with `className`) and centres the
 * glass inside. The cursor-follow stretch is turned off for reduced motion.
 * Refraction shows in Chromium only; Safari and Firefox get the blur.
 */
const Glass = ({
  children,
  className = "",
  padding = "0",
}: {
  children: React.ReactNode;
  className?: string;
  padding?: string;
}) => {
  const [still] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  return (
    <div className={`relative ${className}`}>
      <LiquidGlass
        cornerRadius={999}
        padding={padding}
        displacementScale={48}
        blurAmount={0.08}
        saturation={120}
        aberrationIntensity={1}
        elasticity={still ? 0 : 0.12}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          pointerEvents: "auto",
        }}
      >
        {children}
      </LiquidGlass>
    </div>
  );
};

export default Glass;
