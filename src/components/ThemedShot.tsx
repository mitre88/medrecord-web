import { DeviceFrame } from "@/components/DeviceFrame";

/**
 * Renders the light + dark variant of a screenshot and shows the one that
 * matches the active theme (CSS class toggle — no client JS, no flash).
 */
export function ThemedShot({
  light,
  dark,
  alt,
  width = 280,
  priority = false,
  className = "",
}: {
  light: string;
  dark: string;
  alt: string;
  width?: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`} style={{ width }}>
      <div className="dark:hidden">
        <DeviceFrame src={light} alt={alt} width={width} priority={priority} />
      </div>
      <div className="hidden dark:block">
        <DeviceFrame src={dark} alt={alt} width={width} priority={priority} />
      </div>
    </div>
  );
}
