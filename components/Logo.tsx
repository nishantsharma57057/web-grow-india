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
      aria-label="Grow Online India — home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span
        className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-[11px] transition-transform duration-300 group-hover:-rotate-6 ${
          isDark ? "bg-lime text-ink" : "bg-ink text-lime"
        }`}
      >
        <span
          className="font-display text-[17px] font-extrabold leading-none"
          aria-hidden="true"
        >
          G
        </span>
        <span
          className={`absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border-2 ${
            isDark ? "border-ink bg-electric" : "border-paper bg-electric"
          }`}
        />
      </span>
      <span className="leading-[0.92]">
        <span className="block font-display text-[13.5px] font-extrabold tracking-[-0.02em]">
          GROW ONLINE
        </span>
        <span className="mt-[3px] block text-[8.5px] font-bold tracking-[0.33em] opacity-60">
          INDIA
        </span>
      </span>
    </Link>
  );
}
