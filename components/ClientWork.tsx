import Image from "next/image";
import Link from "next/link";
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

export default function ClientWork({ variant = "full", perPage }: ClientWorkProps) {
  const isHome = variant === "home";
  const projects = clients.filter(client => client.image);
  const visible = isHome && perPage ? projects.slice(0, perPage) : projects;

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
                  : "Selected client projects"}
              </h2>
            </div>
          </div>
          <p className="ag-lede">
            Open a project to see how customers browse products, book a table or make an enquiry.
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

        {!isHome && (
          <div className="project-links">
            {clients.filter(client => !client.image).map(client => (
              <a key={client.domain} href={client.url} target="_blank" rel="noopener noreferrer">
                {client.name} <ArrowIcon />
              </a>
            ))}
          </div>
        )}
        {isHome ? (
          <Reveal className="ag-work-foot">
            <p>
              Explore more projects in our portfolio.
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
