import Link from "next/link";
import Reveal from "./Reveal";
import { clients } from "@/lib/clients";

const ArrowIcon = () => (
  <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d="M5 15 15 5M7 5h8v8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function ClientWork() {
  return (
    <section id="clients" className="ag-section ag-clients">
      <div className="ag-shell">
        <Reveal>
          <div className="ag-head-row">
            <div>
              <span className="ag-eyebrow">Live client websites</span>
              <h2 className="ag-h2">Real businesses. Real websites. Running today.</h2>
            </div>
            <div className="ag-mini-stats" style={{ minWidth: 240 }}>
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
          {clients.map((client, index) => (
            <Reveal key={client.domain} delay={(index % 3) * 70} className="ag-cell">
              <article className="ag-client">
                <div className="ag-client-top">
                  <span className="ag-client-mark" aria-hidden="true">
                    {client.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="ag-client-live">
                    <i aria-hidden="true" />
                    Live
                  </span>
                </div>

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

                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ag-client-link"
                >
                  <span>{client.domain}</span>
                  <ArrowIcon />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="ag-work-foot">
          <p>
            Client websites are listed with their owner&apos;s permission. We do
            not publish client names we cannot point to a live domain for.
          </p>
          <Link href="/start-project" className="ag-btn ag-btn-outline ag-btn-sm">
            Get a website like these
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
