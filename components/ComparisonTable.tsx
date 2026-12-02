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
  { label: "Starting price", values: ["₹5,999", "₹12,000", "₹12,000 – ₹15,000+"] },
];

function Mark({ value }: { value: string }) {
  if (value === "Yes") {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-lime text-ink">
        <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="m3.5 8.4 2.9 2.8 6-6.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }
  if (value === "—") {
    return <span className="text-slate/40">—</span>;
  }
  return <span className="text-[12px] leading-snug text-charcoal/80">{value}</span>;
}

export default function ComparisonTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-cream">
      <div className="thin-scroll overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <caption className="sr-only">
            Comparison of Basic, Business Pro and E-commerce & Custom website
            packages
          </caption>
          <thead>
            <tr className="border-b border-line bg-paper/80">
              <th scope="col" className="px-5 py-4 text-[10px] font-bold uppercase tracking-[0.14em] text-slate">
                What is included
              </th>
              <th scope="col" className="px-5 py-4 text-[11.5px] font-extrabold text-ink">
                Basic
                <span className="mt-0.5 block text-[10px] font-medium text-slate">₹5,999</span>
              </th>
              <th scope="col" className="bg-ink px-5 py-4 text-[11.5px] font-extrabold text-white">
                Business Pro
                <span className="mt-0.5 block text-[10px] font-medium text-lime/80">₹12,000</span>
              </th>
              <th scope="col" className="px-5 py-4 text-[11.5px] font-extrabold text-ink">
                E-commerce & Custom
                <span className="mt-0.5 block text-[10px] font-medium text-slate">₹12,000 – ₹15,000</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.label}
                className={`border-b border-line/70 last:border-0 ${index % 2 === 0 ? "bg-cream" : "bg-[#f7f8f3]"}`}
              >
                <th scope="row" className="px-5 py-3.5 text-[12.5px] font-medium text-charcoal/85">
                  {row.label}
                </th>
                {row.values.map((value, columnIndex) => (
                  <td
                    key={`${row.label}-${columnIndex}`}
                    className={`px-5 py-3.5 align-middle ${columnIndex === 1 ? "bg-ink/[0.03]" : ""}`}
                  >
                    <Mark value={value} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
