"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { inquiryPackages, packages } from "@/lib/site";

const plans = [
  ["Show my services", "Up to five pages with a gallery, enquiry form, WhatsApp and directions. We handle future edits on request."],
  ["Update my own website", "Your team can edit services, replace photos and track enquiries from a dashboard. Useful when stock or schedules change often."],
  ["Sell products online", "Manage products, orders and inventory. Customers can use a cart and checkout. The quote depends on payment and shipping requirements."],
];

export default function PackagePicker() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    function readHash() {
      const i = packages.findIndex(p => p.tier === location.hash.slice(1));
      if (i >= 0) setActive(i);
    }
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);
  const plan = packages[active];
  return <div className="plan-book">
    <div role="group" aria-label="Select a website package">
      {packages.map((p,i)=><button key={p.tier} id={p.tier} aria-pressed={i===active}
        onClick={() => { setActive(i); history.replaceState(history.state, "", "#"+p.tier); }}>
        <span>{plans[i][0]}<small>{p.name}</small></span><b>{p.price}</b>
      </button>)}
    </div>
    <div aria-live="polite" className="plan-summary">
      <small>{plan.name}</small><strong>{plan.price}</strong>
      <p>{plans[active][1]}</p>
      <Link className="ag-btn ag-btn-violet" href={`/start-project?package=${encodeURIComponent(inquiryPackages[active])}`}>Request this package →</Link>
      <p>Domain, hosting and applicable GST are extra.</p>
    </div>
  </div>;
}
