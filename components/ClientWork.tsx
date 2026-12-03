"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Reveal from "./Reveal";
import { clients } from "@/lib/clients";

const ArrowIcon = () => (
  <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d="M5 15 15 5M7 5h8v8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

type ClientWorkProps = {
  variant?: "full" | "home";
  perPage?: number;
};

export default function ClientWork({ variant = "full", perPage = 6 }: ClientWorkProps) {
  const [page, setPage] = useState(1);
  const isHome = variant === "home";
  const pageCount = Math.max(1, Math.ceil(clients.length / perPage));
  const start = (page - 1) * perPage;
  const visible = isHome ? clients.slice(0, perPage) : clients.slice(start, start + perPage);

  const goToPage = (next: number) => {
    const target = Math.min(Math.max(next, 1), pageCount);
    setPage(target);
    document.getElementById("clients")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="clients" className={`ag-section ag-clients${isHome ? " is-home" : ""}`}>
      <div className="ag-shell">
        <Reveal>
          <div className="ag-head-row">
            <div>
              <span className="ag-eyebrow">Live client websites</span>
              <h2 className="ag-h2">
                {isHome
                  ? "Real businesses, live on the internet right now."
                  : "Real businesses. Real websites. Running today."}
              </h2>
            </div>
            <div className="ag-mini-stats is-light" style={{ minWidth: 240 }}>
              <div>
                <strong>{clients.length}</strong>
                <span>client websites live</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>online and maintained by us</span>
              </div>
            </div>
          </div>
          <p className="ag-lede">
            These are not mockups. Every website below belongs to a business we
            designed and built for, and each one is online right now for its own
            customers. Open any of them — the content inside is the client&apos;s
            own.
          </p>
        </Reveal>

        <div className="ag-client-grid">
          {visible.map((client, index) => (
            <Reveal key={client.domain} delay={(index % 3) * 70} className="ag-cell">
              <a
                className="ag-client"
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${client.name} — ${client.domain} (opens in a new tab)`}
              >
                <div className="ag-client-media">
                  {client.image ? (
                    <Image
                      src={client.image}
                      alt={`Home page of the ${client.name} website`}
                      fill
                      sizes="(max-width: 700px) 92vw, (max-width: 1024px) 46vw, 30vw"
                    />
                  ) : (
                    <div className="ag-client-fallback" aria-hidden="true">
                      <span>{initials(client.name)}</span>
                      <small>{client.domain}</small>
                    </div>
                  )}
                  <span className="ag-client-live">
                    <i aria-hidden="true" />
                    Live
                  </span>
                </div>

                <div className="ag-client-body">
                  <small className="ag-client-niche">
                    {client.niche} · {client.location}
                  </small>
                  <h3>{client.name}</h3>
                  <p>{client.summary}</p>

                  <div className="ag-tags">
                    {client.tags.map((tag) => (
                      <span className="ag-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="ag-client-link">
                    <span>{client.domain}</span>
                    <ArrowIcon />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {!isHome && pageCount > 1 ? (
          <div className="ag-clients-pager">
            <button
              type="button"
              className="ag-pager-btn"
              onClick={() => goToPage(page - 1)}
              disabled={page === 1}
            >
              Previous
            </button>

            <div className="ag-pager-nums">
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                <button
                  key={number}
                  type="button"
                  className={`ag-pager-num${number === page ? " is-active" : ""}`}
                  onClick={() => goToPage(number)}
                  aria-label={`Page ${number} of ${pageCount}`}
                  aria-current={number === page ? "page" : undefined}
                >
                  {number}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="ag-pager-btn"
              onClick={() => goToPage(page + 1)}
              disabled={page === pageCount}
            >
              Next
            </button>
          </div>
        ) : null}

        {isHome ? (
          <Reveal className="ag-work-foot">
            <p>
              Seven client websites are live today. Two more are in build — we
              add them here only after launch.
            </p>
            <Link href="/portfolio#clients" className="ag-btn ag-btn-outline ag-btn-sm">
              See all client websites
            </Link>
          </Reveal>
        ) : (
          <Reveal className="ag-work-foot">
            <p>
              Client websites are listed with their owner&apos;s permission. We do
              not publish client names we cannot point to a live domain for.
            </p>
            <Link href="/start-project" className="ag-btn ag-btn-outline ag-btn-sm">
              Get a website like these
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
