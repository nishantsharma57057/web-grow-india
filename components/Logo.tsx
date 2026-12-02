import Link from "next/link";

export default function Logo({
  tone = "light",
  href = "/",
  className = "",
}: {
  tone?: "light" | "dark";
  href?: string;
  className?: string;
}) {
  const isDark = tone === "dark";
  return (
    <Link
      href={href}
      aria-label="WEB GROW INDIA — home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span
        className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-[11px] transition-transform duration-300 group-hover:-rotate-6 ${
          isDark ? "bg-lime text-ink" : "bg-ink text-lime"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-[18px] w-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3.5 7.5 6.6 17l3.2-6.2 3.2 6.2 3.1-9.5" />
          <path d="M18.5 7.5h2" />
        </svg>
        <span
          className={`absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border-2 ${
            isDark ? "border-ink bg-electric" : "border-paper bg-electric"
          }`}
        />
      </span>
      <span className="leading-[0.92]">
        <span className="block font-display text-[13.5px] font-extrabold tracking-[-0.02em]">
          WEB GROW
        </span>
        <span className="mt-[3px] block text-[8.5px] font-bold tracking-[0.33em] opacity-60">
          INDIA
        </span>
      </span>
    </Link>
  );
}
