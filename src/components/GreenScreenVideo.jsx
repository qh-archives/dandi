import { useEffect, useRef } from 'react';

/**
 * Removes a green screen from a video using HSL-based chroma keying.
 * Pixels whose hue falls in the green range are made fully transparent.
 * Near-green pixels are feathered and their green spill is suppressed.
 */
export default function GreenScreenVideo({ src, style }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    function processFrame() {
      if (video.readyState >= video.HAVE_CURRENT_DATA) {
        // Clear first so removed pixels become truly transparent
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imageData.data;

        for (let i = 0; i < d.length; i += 4) {
          const r = d[i] / 255;
          const g = d[i + 1] / 255;
          const b = d[i + 2] / 255;

          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const delta = max - min;

          // Skip near-black pixels (dark areas of the background)
          if (max < 0.08) {
            d[i + 3] = 0;
            continue;
          }

          const sat = max === 0 ? 0 : delta / max;

          // Hue in degrees
          let hue = 0;
          if (delta > 0) {
            if (max === r) hue = (((g - b) / delta) % 6) * 60;
            else if (max === g) hue = ((b - r) / delta + 2) * 60;
            else hue = ((r - g) / delta + 4) * 60;
            if (hue < 0) hue += 360;
          }

          // Green hue band: 80–165°, requires meaningful saturation
          if (hue >= 80 && hue <= 165 && sat > 0.25) {
            // How "green" is this pixel — drives transparency
            const hueFactor = 1 - Math.min(Math.abs(hue - 120) / 45, 1);
            const satFactor = Math.min((sat - 0.25) / 0.35, 1);
            const greenness = hueFactor * satFactor;

            d[i + 3] = Math.round((1 - greenness) * 255);

            // Green spill suppression on semi-transparent edge pixels
            if (greenness < 1) {
              d[i + 1] = Math.round(d[i + 1] * (1 - greenness * 0.6));
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
      }
      rafRef.current = requestAnimationFrame(processFrame);
    }

    video.play().catch(() => {});
    rafRef.current = requestAnimationFrame(processFrame);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        style={{ display: 'none' }}
      />
      <canvas
        ref={canvasRef}
        width={340}
        height={330}
        style={{ ...style, imageRendering: 'auto', display: 'block' }}
      />
    </>
  );
}
