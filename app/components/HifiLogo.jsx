/* Exact supplied HIFI Pay lockup: logo-icon.png (41x41) + logo-wordmark.png (162x41).
   Geometry matches public/design-references/logo-watermark.png (216x45) exactly. */
export function HifiLogo({ className = "hifi-logo", alt = "HIFI Pay" }) {
  return (
    <span className={className}>
      <img
        className="hifi-logo-icon"
        src="/design-references/logo-icon.png"
        width={41}
        height={41}
        alt=""
        aria-hidden="true"
      />
      <img
        className="hifi-logo-wordmark"
        src="/design-references/logo-wordmark.png"
        width={162}
        height={41}
        alt={alt}
      />
    </span>
  );
}

/* Exact Figma "Watermark" component (126x32) used in the dashboard side nav. */
export function HifiWatermark({ className = "dashboard-watermark", alt = "HIFI Pay" }) {
  return (
    <img
      className={className}
      src="/design-references/dashboard-watermark.png"
      width={126}
      height={32}
      alt={alt}
    />
  );
}
