const rows: { label: string; values: [string, string, string] }[] = [
  { label: "Pages included", values: ["Up to 5", "Up to 10 + dynamic sections", "Scoped to project"] },
  { label: "Custom design (not a template)", values: ["Yes", "Yes", "Yes"] },
  { label: "Mobile responsive", values: ["Yes", "Yes", "Yes"] },
  { label: "Contact form", values: ["Yes", "Yes, with inquiry dashboard", "Yes, advanced forms"] },
  { label: "WhatsApp integration", values: ["Yes", "Yes", "Yes"] },
  { label: "Google Maps", values: ["Yes", "Yes", "Yes"] },
  { label: "Basic on-page SEO", values: ["Yes", "Yes", "Yes"] },
  { label: "Admin dashboard", values: ["—", "Yes", "Yes"] },
  { label: "Manage content, galleries, services", values: ["—", "Yes", "Yes"] },
  { label: "Inquiry management", values: ["—", "Yes", "Yes"] },
  { label: "Product catalogue & cart", values: ["—", "Optional add-on", "Yes"] },
  { label: "Payment gateway", values: ["—", "Optional add-on", "Yes"] },
  { label: "Booking systems & workflows", values: ["—", "Optional add-on", "Yes"] },
  { label: "Database integration", values: ["—", "Where required", "Yes"] },
  { label: "Starting price", values: ["₹5,999", "₹12,000", "₹12,000 – ₹15,000"] },
];

function Mark({ value }: { value: string }) {
  if (value === "Yes") {
    return (
      <span className="ag-mark">
        <svg
          viewBox="0 0 16 16"
          width="11"
          height="11"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          aria-hidden="true"
        >
          <path d="m3.5 8.4 2.9 2.8 6-6.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === "—") {
    return (
      <span>
        <span aria-hidden="true">—</span>
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span>{value}</span>;
}

export default function ComparisonTable() {
  return (
    <div className="ag-table-wrap">
      <div className="thin-scroll overflow-x-auto">
        <table className="ag-table">
          <caption className="sr-only">
            Comparison of Basic, Business Pro and E-commerce &amp; Custom website
            packages
          </caption>
          <thead>
            <tr>
              <th scope="col">
                <small>What is included</small>
              </th>
              <th scope="col">
                Basic
                <small>₹5,999</small>
              </th>
              <th scope="col" className="is-featured">
                <span className="pro-label">Recommended</span>
                Business Pro
                <small>₹12,000</small>
              </th>
              <th scope="col">
                E-commerce &amp; Custom
                <small>₹12,000 – ₹15,000</small>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.values.map((value, columnIndex) => (
                  <td
                    key={`${row.label}-${columnIndex}`}
                    className={columnIndex === 1 ? "is-featured" : undefined}
                  >
                    <Mark value={value} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="ag-note" style={{ marginTop: 14 }}>
        E-commerce and custom projects start at ₹12,000 and are quoted up to
        ₹15,000 for a standard store. Larger catalogues, custom workflows and
        paid third-party services are quoted separately before development.
      </p>
    </div>
  );
}
