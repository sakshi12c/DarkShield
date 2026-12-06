export const BackgroundFX = () => (
  <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
    <div className="absolute inset-0 ds-grid-bg" />
    <div className="ds-orb w-[520px] h-[520px] -top-40 -left-32 bg-[#3B82F6]/20" />
    <div className="ds-orb w-[460px] h-[460px] top-1/3 -right-40 bg-[#8B5CF6]/15" />
    <div className="ds-orb w-[380px] h-[380px] bottom-0 left-1/3 bg-[#06B6D4]/10" />
    <div className="absolute inset-0 ds-noise" />
  </div>
);
