/** Decorative background of the facility photos in hexagon frames (no text). */
const fade = "radial-gradient(ellipse 78% 85% at 50% 50%, #000 50%, transparent 100%)";

export default function HexagonBackdrop({ opacity = 0.25, className = "" }: { opacity?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute inset-0 bg-no-repeat bg-center bg-[length:190%_auto] md:bg-[length:min(1600px,118%)_auto]"
        style={{
          opacity,
          backgroundImage: "url('/images/facility-hexagon-gallery.webp')",
          WebkitMaskImage: fade,
          maskImage: fade,
        }}
      />
    </div>
  );
}
