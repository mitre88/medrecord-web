import Image from "next/image";

/**
 * A precise iPhone frame around an app screenshot (1206×2622 source).
 * Titanium rail, rounded screen, Dynamic Island. CSS-only, no image assets.
 */
export function DeviceFrame({
  src,
  alt,
  priority = false,
  width = 280,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  width?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative max-w-full ${className}`}
      style={{ width }}
    >
      <div
        className="relative rounded-[2.7rem] p-[3px]"
        style={{
          background:
            "linear-gradient(145deg, color-mix(in srgb, var(--ink) 55%, transparent), color-mix(in srgb, var(--clinical-green) 70%, black))",
          boxShadow:
            "0 2px 2px rgba(0,0,0,0.18), 0 40px 80px -28px color-mix(in srgb, var(--clinical-green) 60%, transparent)",
        }}
      >
        <div className="relative overflow-hidden rounded-[2.45rem] bg-paper ring-1 ring-black/20">
          <Image
            src={src}
            alt={alt}
            width={1206}
            height={2622}
            priority={priority}
            sizes="(max-width: 768px) 70vw, 320px"
            className="block h-auto w-full"
          />
          {/* Dynamic Island */}
          <div className="pointer-events-none absolute left-1/2 top-[1.4%] h-[3.0%] w-[33%] -translate-x-1/2 rounded-full bg-black/95" />
          {/* Subtle screen glare */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 38%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
