/**
 * Hydration-safe word-mask heading component for GSAP staggered typography reveals.
 * Renders an accessible `sr-only` string for screen readers & SEO, while splitting
 * visual words into masked overflow spans (`[data-gsap-word]`) for ScrollTrigger.
 */
export default function EditorialHeading({
  as: Tag = "h2",
  text,
  className = "",
  highlightWord = "",
  highlightClassName = "text-[#365CF5]",
}) {
  const words = String(text || "").trim().split(/\s+/);

  return (
    <Tag data-gsap-words className={className} aria-label={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, idx) => {
          const cleanWord = word.replace(/[.,!?;:]/g, "");
          const isHighlighted =
            highlightWord &&
            cleanWord.toLowerCase() === highlightWord.toLowerCase();

          return (
            <span
              key={`${word}-${idx}`}
              className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
            >
              <span
                data-gsap-word
                className={`inline-block will-change-transform ${
                  isHighlighted ? highlightClassName : ""
                }`}
              >
                {word}
              </span>
              {idx < words.length - 1 ? "\u00A0" : ""}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
