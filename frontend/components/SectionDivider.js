export default function SectionDivider({ tone = "blue" }) {
  const gradientMap = {
    blue: "from-transparent via-[#365CF5]/35 to-transparent",
    cyan: "from-transparent via-[#0891B2]/35 to-transparent",
    emerald: "from-transparent via-[#10B981]/35 to-transparent",
  };

  return (
    <div
      data-gsap-divider
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${gradientMap[tone] || gradientMap.blue}`}
    />
  );
}
