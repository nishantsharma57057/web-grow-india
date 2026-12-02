import type { ReactNode } from "react";

type Props = {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: Props) {
  const isCenter = align === "center";
  return (
    <div
      className={`${isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <div
        className={`eyebrow ${isCenter ? "justify-center" : ""} ${
          tone === "dark" ? "text-white/55" : "text-slate"
        }`}
      >
        {index ? (
          <span className={tone === "dark" ? "text-lime" : "text-electric"}>
            {index}
          </span>
        ) : null}
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`mt-4 text-[clamp(1.9rem,4vw,3.15rem)] font-extrabold leading-[1.04] ${
          tone === "dark" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-[15px] leading-relaxed ${
            tone === "dark" ? "text-white/60" : "text-slate"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
