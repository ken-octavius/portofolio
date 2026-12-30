import { useEffect, useState } from 'react';
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';

export default function ShaderBg() {
  // Hold the canvas invisible until the WebGL shader is warm, then fade it in
  // smoothly over the static fallback gradient so the first second never flashes.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        background: '#8B1A24',
        opacity: ready ? 1 : 0,
        transition: 'opacity 0.8s ease-out',
      }}
    >
      <ShaderGradientCanvas fov={45} pixelDensity={1} preserveDrawingBuffer>
        <ShaderGradient
          animate="on"
          toggleAxis={false}
          brightness={1.2}
          cAzimuthAngle={180}
          cDistance={3.6}
          cPolarAngle={90}
          cameraZoom={1}
          color1="#A64B63"
          color2="#DF9A9F"
          color3="#F5E1D3"
          envPreset="city"
          grain="on"
          lightType="3d"
          positionX={-1.4}
          positionY={0}
          positionZ={0}
          range="disabled"
          rangeEnd={40}
          rangeStart={0}
          reflection={0.1}
          rotationX={0}
          rotationY={10}
          rotationZ={50}
          shader="defaults"
          type="plane"
          uAmplitude={1}
          uDensity={1.3}
          uFrequency={5.5}
          uSpeed={0.4}
          uStrength={4}
          uTime={0}
          wireframe={false}
        />
      </ShaderGradientCanvas>
    </div>
  );
}
