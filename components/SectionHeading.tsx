import type { ReactNode } from "react";

type Props = {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: Props) {
  return (
    <div className={`ag-section-head ${align === "center" ? "is-center" : ""} ${className}`}>
      <span className="ag-eyebrow">
        {index ? <span className="ag-eyebrow-index">{index}</span> : null}
        {eyebrow}
      </span>
      <h2 className="ag-h2">{title}</h2>
      {description ? <p className="ag-lede">{description}</p> : null}
    </div>
  );
}
