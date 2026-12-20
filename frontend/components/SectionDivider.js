export default function SectionDivider() {
  return (
    <div
      data-gsap-divider
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
    />
  );
}
