"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import MiniSite, { type MiniPreset } from "./MiniSite";

type Preview = {
  preset: MiniPreset;
  label: string;
  badge: string;
};

const previews: Preview[] = [
  { preset: "interior", label: "Interior studio", badge: "Portfolio · 5 pages" },
  { preset: "realestate", label: "Real estate", badge: "Business Pro · Listings" },
  { preset: "store", label: "Online store", badge: "E-commerce · Cart" },
];

const floaters: {
  preset: MiniPreset;
  className: string;
  depth: number;
  rotate: string;
  duration: string;
  delay: string;
}[] = [
  {
    preset: "makeup",
    className: "left-0 top-6 w-[198px] xl:left-2 xl:w-[214px]",
    depth: 1.5,
    rotate: "-5deg",
    duration: "10s",
    delay: "0s",
  },
  {
    preset: "dental",
    className: "right-0 top-0 w-[206px] xl:right-2 xl:w-[224px]",
    depth: 2.2,
    rotate: "4deg",
    duration: "12s",
    delay: "-2s",
  },
  {
    preset: "wedding",
    className: "bottom-3 left-[4%] w-[176px] xl:w-[192px]",
    depth: 3,
    rotate: "3deg",
    duration: "13s",
    delay: "-5s",
  },
  {
    preset: "coaching",
    className: "bottom-8 right-[3%] w-[184px] xl:w-[200px]",
    depth: 2.6,
    rotate: "-4deg",
    duration: "11s",
    delay: "-3.5s",
  },
];

const pricePoints = [
  { label: "Basic website", price: "₹5,999", note: "5 pages" },
  { label: "Business Pro", price: "₹12,000", note: "Admin dashboard" },
  { label: "E-commerce & custom", price: "Up to ₹15,000", note: "Scoped to features" },
];

const marquee = [
  "Interior studios",
  "Dental clinics",
  "Real estate",
  "Makeup artists",
  "Wedding planners",
  "Photographers",
  "Coaching institutes",
  "Hotels & homestays",
  "Jewellery boutiques",
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % previews.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty("--mx", x.toFixed(3));
    stage.style.setProperty("--my", y.toFixed(3));
  };

  const resetPointer = () => {
    stageRef.current?.style.setProperty("--mx", "0");
    stageRef.current?.style.setProperty("--my", "0");
  };

  const current = previews[active];

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-70" />
        <div className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-electric/20 blur-[110px]" />
        <div className="pointer-events-none absolute -right-32 top-1/4 h-[420px] w-[420px] rounded-full bg-lime/10 blur-[120px]" />
        <div className="noise opacity-20" />

        <div className="container-x relative pb-10 pt-12 md:pb-14 md:pt-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/70">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
                  </span>
                  Website design studio · India
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10.5px] font-medium tracking-[0.04em] text-white/45">
                  Two founders · direct developer contact
                </span>
              </div>

              <h1 className="mt-7 max-w-[16ch] font-display text-[clamp(2.5rem,6.2vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">
                Your Business Needs More Than Just a{" "}
                <span className="relative inline-block whitespace-nowrap font-serif text-[1.06em] font-medium italic tracking-[-0.01em] text-lime">
                  Website
                  <svg
                    viewBox="0 0 220 14"
                    className="absolute -bottom-1.5 left-0 h-[10px] w-full text-lime/45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M3 9c38-6 92-7 214-3" />
                  </svg>
                </span>
                .
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pt-4">
              <p className="max-w-md text-[15px] leading-relaxed text-white/60">
                We create beautiful, professional and affordable websites that
                help Indian businesses build trust, attract customers and grow
                online.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/pricing" className="btn btn-primary">
                  Explore Website Packages
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <Link href="/portfolio" className="btn btn-ghost-light">
                  View Our Work
                </Link>
              </div>

              <div className="mt-7 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
                {pricePoints.map((point) => (
                  <div key={point.label} className="bg-ink/85 px-3.5 py-3">
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-white/35">
                      {point.label}
                    </p>
                    <p className="mt-1 font-display text-[15px] font-extrabold leading-none text-white">
                      {point.price}
                    </p>
                    <p className="mt-1 text-[10px] text-white/40">{point.note}</p>
                  </div>
                ))}
              </div>

              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[11.5px] text-white/45">
                {["Fixed package pricing", "Mobile-first builds", "Support after launch"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <svg viewBox="0 0 16 16" className="h-3 w-3 text-lime" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                        <path d="m3.5 8.4 2.9 2.8 6-6.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* interactive showcase */}
        <div className="container-x relative pb-14 md:pb-20">
          <div
            ref={stageRef}
            onPointerMove={onPointerMove}
            onPointerLeave={resetPointer}
            className="relative hidden h-[540px] select-none lg:block"
            style={{ "--mx": 0, "--my": 0 } as CSSProperties}
          >
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-white/8" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-white/6" />

            {floaters.map((floater, index) => (
              <div
                key={floater.preset}
                className={`absolute z-10 ${floater.className}`}
                style={{
                  transform: `translate3d(calc(var(--mx, 0) * ${floater.depth * 14}px), calc(var(--my, 0) * ${floater.depth * 12}px), 0)`,
                  transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                <div
                  className="animate-float-soft"
                  style={
                    {
                      "--tilt": floater.rotate,
                      animationDuration: floater.duration,
                      animationDelay: floater.delay,
                    } as CSSProperties
                  }
                >
                  <div className="group relative">
                    <MiniSite preset={floater.preset} priority={index < 2} />
                    <span className="pointer-events-none absolute -bottom-2.5 left-3 rounded-full border border-white/15 bg-ink/95 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.03em] text-white/75 opacity-0 shadow-lg backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                      {floater.preset === "makeup"
                        ? "Makeup artist"
                        : floater.preset === "dental"
                          ? "Dental clinic"
                          : floater.preset === "wedding"
                            ? "Wedding planner"
                            : "Coaching institute"}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            <div className="absolute left-1/2 top-1/2 z-20 w-[392px] -translate-x-1/2 -translate-y-1/2">
              <div
                className="relative rounded-[18px] border border-white/15 bg-white/[0.06] p-2.5 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.85)] backdrop-blur-md"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
              >
                <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-1.5">
                    {previews.map((preview, index) => (
                      <button
                        key={preview.preset}
                        type="button"
                        onClick={() => {
                          setActive(index);
                          setPaused(true);
                        }}
                        aria-pressed={index === active}
                        aria-label={`Preview ${preview.label} website`}
                        className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                          index === active
                            ? "bg-lime text-ink"
                            : "text-white/50 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {preview.label}
                      </button>
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-[9px] font-medium uppercase tracking-[0.12em] text-white/40">
                    <span className="h-1 w-1 rounded-full bg-lime" />
                    {current.badge}
                  </span>
                </div>

                <div key={current.preset} className="overflow-hidden rounded-[10px]">
                  <MiniSite preset={current.preset} priority />
                </div>

                <div className="absolute -bottom-5 -left-6 z-30 flex items-center gap-2.5 rounded-full bg-lime px-4 py-2.5 text-ink shadow-[0_18px_40px_-14px_rgba(203,247,81,0.55)]">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-ink/10">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M2.5 5.5h11v7h-11zM5 5.5V3.5h6v2M8 9.5v3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-[11px] font-bold leading-tight">
                    Your Website
                    <br />
                    <span className="text-[13px] font-extrabold">from ₹5,999</span>
                  </span>
                </div>

                <div className="absolute -right-3 -top-3 z-30 rounded-full border border-white/20 bg-ink px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-lime">
                  Live preview
                </div>
              </div>
            </div>

            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10.5px] font-medium uppercase tracking-[0.24em] text-white/25">
              Move your cursor to explore
            </div>
          </div>

          {/* mobile composition */}
          <div className="lg:hidden">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="flex gap-1 overflow-x-auto no-scrollbar">
                  {previews.map((preview, index) => (
                    <button
                      key={preview.preset}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-pressed={index === active}
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                        index === active
                          ? "bg-lime text-ink"
                          : "bg-white/8 text-white/55"
                      }`}
                    >
                      {preview.label}
                    </button>
                  ))}
                </div>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
              </div>
              <MiniSite preset={current.preset} priority />
              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-lime px-3.5 py-2.5 text-ink">
                <span className="text-[11px] font-bold leading-tight">
                  Your Website <span className="block text-[13px] font-extrabold">from ₹5,999</span>
                </span>
                <Link href="/pricing" className="text-[11px] font-bold underline underline-offset-2">
                  See packages
                </Link>
              </div>
            </div>

            <div className="mt-4 -mx-5 flex gap-3 overflow-x-auto px-5 pb-2 no-scrollbar">
              {(["makeup", "realestate", "dental", "wedding"] as MiniPreset[]).map((preset) => (
                <div key={preset} className="w-[168px] shrink-0">
                  <MiniSite preset={preset} />
                </div>
              ))}
            </div>
            <p className="mt-1 text-center text-[10px] uppercase tracking-[0.2em] text-white/25">
              Swipe to see more industries
            </p>
          </div>

          <div className="mt-10 hidden justify-center lg:flex">
            <a
              href="#packages"
              className="group inline-flex flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/35 transition-colors hover:text-white/70"
            >
              Scroll to explore
              <span className="relative block h-9 w-[1px] bg-white/15">
                <span className="animate-scroll-cue absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-lime" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <div className="marquee-mask overflow-hidden border-y border-line bg-cream py-4">
        <div className="marquee-track items-center gap-8">
          {[...marquee, ...marquee].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex shrink-0 items-center gap-8 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-slate/70"
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-electric/60" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
