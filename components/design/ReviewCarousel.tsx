"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Testimonial } from "@/lib/site";

const Arrow = ({ dir }: { dir: "prev" | "next" }) => (
  <svg
    viewBox="0 0 20 20"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
    style={dir === "prev" ? { transform: "scaleX(-1)" } : undefined}
  >
    <path d="M4 10h11M11 5.5 15.5 10 11 14.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Stars = ({ count }: { count: number }) => (
  <span className="ag-testi-stars" role="img" aria-label={`${count} out of 5`}>
    {Array.from({ length: 5 }).map((_, index) => (
      <svg
        key={index}
        viewBox="0 0 16 16"
        width="13"
        height="13"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M8 1.4 9.9 5.4l4.4.6-3.2 3.1.8 4.4L8 11.4l-3.9 2.1.8-4.4L1.7 6l4.4-.6L8 1.4Z" />
      </svg>
    ))}
  </span>
);

type Metrics = { track: HTMLDivElement; step: number; max: number };

export default function ReviewCarousel({ reviews }: { reviews: Testimonial[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(1);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const measure = useCallback((): Metrics | null => {
    const track = trackRef.current;
    const card = track?.children[0] as HTMLElement | undefined;
    if (!track || !card) return null;

    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const step = card.getBoundingClientRect().width + gap;
    if (step <= 0) return null;

    return { track, step, max: Math.max(0, track.scrollWidth - track.clientWidth) };
  }, []);

  const sync = useCallback(() => {
    const metrics = measure();
    if (!metrics) return;
    const { track, step, max } = metrics;

    const pageCount = Math.max(1, Math.round(max / step) + 1);
    setPages(pageCount);
    setActive(Math.min(pageCount - 1, Math.round(track.scrollLeft / step)));
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < max - 4);
  }, [measure]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync, reviews.length]);

  const goToPage = (index: number) => {
    const metrics = measure();
    if (!metrics) return;
    const { track, step, max } = metrics;
    const target = Math.min(max, Math.max(0, index) * step);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: target, behavior: reduce ? "auto" : "smooth" });
  };

  if (!reviews.length) {
    return (
      <div className="ag-carousel-empty">
        <span className="ag-quote-mark" aria-hidden="true">
          &rdquo;
        </span>
        <p className="ag-carousel-empty-label">No reviews published yet</p>
        <h3>We would rather show nothing than invent a quote.</h3>
        <p>
          We are collecting our first client reviews. Each card in this carousel
          will be a real client&apos;s own words, approved by them, with their
          business name and the package they chose. Until then ask us directly
          and we will point you to people we have worked with.
        </p>
        <div className="ag-carousel-empty-actions">
          <Link href="/contact" className="ag-btn ag-btn-violet ag-btn-sm">
            Ask for a reference
          </Link>
          <Link href="/portfolio" className="ag-btn ag-btn-outline ag-btn-sm">
            See the portfolio builds
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="ag-carousel">
      <div
        className="ag-carousel-track"
        ref={trackRef}
        role="region"
        aria-label="Client reviews"
        tabIndex={0}
      >
        {reviews.map((review, index) => (
          <figure className="ag-testi ag-carousel-card" key={`${review.name}-${index}`}>
            <span className="ag-quote-mark" aria-hidden="true">
              &rdquo;
            </span>
            <span className="ag-testi-service">{review.service}</span>
            <Stars count={review.rating} />
            <blockquote>{review.quote}</blockquote>
            <figcaption className="ag-testi-author">
              <span className="ag-testi-avatar" aria-hidden="true">
                {review.initials}
              </span>
              <div>
                <b>{review.name}</b>
                <span>
                  {review.role} · {review.location}
                </span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="ag-carousel-bar">
        <div className="ag-carousel-dots">
          {Array.from({ length: pages }).map((_, index) => (
            <button
              key={`page-${index}`}
              type="button"
              className={`ag-carousel-dot ${index === active ? "is-active" : ""}`}
              onClick={() => goToPage(index)}
              aria-label={`Go to slide ${index + 1} of ${pages}`}
              aria-current={index === active}
            />
          ))}
        </div>
        <div className="ag-carousel-nav">
          <button
            type="button"
            className="ag-carousel-btn"
            onClick={() => goToPage(active - 1)}
            disabled={!canPrev}
            aria-label="Previous reviews"
          >
            <Arrow dir="prev" />
          </button>
          <button
            type="button"
            className="ag-carousel-btn"
            onClick={() => goToPage(active + 1)}
            disabled={!canNext}
            aria-label="Next reviews"
          >
            <Arrow dir="next" />
          </button>
        </div>
      </div>
    </div>
  );
}
