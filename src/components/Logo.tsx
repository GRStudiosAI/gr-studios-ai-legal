import { useBranding } from "../contexts/BrandingContext";

export default function Logo({
  size = "md",
  vertical = false,
  hideText = false,
}: {
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  vertical?: boolean;
  hideText?: boolean;
}) {
  const { branding } = useBranding();

  const containerSize = {
    sm: "w-12 h-12",
    md: "w-16 h-16",
    lg: "w-24 h-24",
    xl: "w-56 h-56",
    "2xl": "w-72 h-72",
  }[size];

  const titleSize = {
    sm: "text-sm",
    md: "text-xl",
    lg: "text-3xl",
    xl: "text-6xl",
    "2xl": "text-7xl",
  }[size];

  return (
    <div
      className={`flex ${
        vertical ? "flex-col items-center" : "items-center"
      } gap-4`}
    >
      {/* Logo Image */}
      <div
        className={`relative ${containerSize} flex items-center justify-center shrink-0`}
      >
        <img
          src={`${import.meta.env.BASE_URL}android-chrome-512x512.png`}
          alt={branding.siteName}
          className="w-[70%] h-[70%] object-contain"
          draggable={false}
        />
      </div>

      {/* Branding Text */}
      {!hideText && (
        <div
          className={`flex flex-col ${
            vertical ? "items-center text-center" : ""
          }`}
        >
          <span
            className={`${titleSize} font-black uppercase tracking-wider text-white`}
          >
            {branding.siteName}
          </span>

          <span className="mt-1 text-xs uppercase tracking-[0.3em] text-yellow-300">
            {branding.tagline}
          </span>
        </div>
      )}
    </div>
  );
}
