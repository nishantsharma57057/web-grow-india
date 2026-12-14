"use client";

import WhatsAppIcon from "@/components/WhatsAppIcon";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { guidePath } from "@/lib/guides";
import { whatsappLink } from "@/lib/site";
import EnquiryPopup from "./EnquiryPopup";

const examples = [
  {
    label: "Real estate", guide: "real-estate-agents", image: "realestate-2", alt: "Poolside villa with a courtyard",
    question: "Can we see the property this weekend?",
    explanation: "Let buyers compare locations, prices and photos before they call. A site visit request tells you which property they want to see.",
    heading: "Book a site visit", field: "Choose a property",
    options: ["3 BHK villa · Agra", "Residential plot · Mathura Road", "2 BHK flat · Sikandra"],
    request: "I'd like a site visit for", action: "Request a visit",
    demo: "real-estate", link: "Explore property listings",
  },
  {
    label: "Schools", guide: "schools", image: "coaching-2", alt: "Sunlit classroom with desks and a whiteboard",
    question: "Are admissions open for my child’s class?",
    explanation: "Give parents fees, eligibility and transport details in one place. Your admissions team can follow up with the right class information.",
    heading: "Admissions enquiry", field: "Class for admission",
    options: ["Nursery", "Class 1", "Class 6", "Class 11"],
    request: "Please share fees and campus tour dates for", action: "Ask about admission",
    demo: "coaching-institutes", link: "Explore a coaching institute demo",
  },
  {
    label: "Doctors", guide: "doctors", image: "dental-2", alt: "Dental consultation room",
    question: "Can I get an appointment after work?",
    explanation: "Show your doctors, clinic hours and directions. Patients can request a convenient time and your reception team can confirm it.",
    heading: "Request an appointment", field: "Preferred time",
    options: ["Monday · 6 pm", "Wednesday · 5 pm", "Saturday · 10 am"],
    request: "Could you confirm an appointment for", action: "Request this time",
    demo: "dental-clinics", link: "Explore a dental clinic demo",
  },
  {
    label: "Fashion designers", guide: "fashion-designers", image: "photographer-2", alt: "A couple in traditional Indian wedding attire",
    question: "Can you make this for my wedding?",
    explanation: "Turn your lookbook into a starting point for a fitting. Customers can choose a design and ask about customisation before visiting.",
    heading: "Plan a fitting", field: "Choose a collection",
    options: ["Bridal lehengas", "Festive sarees", "Custom sherwanis"],
    request: "I'd like to book a fitting for", action: "Ask for a fitting",
    demo: "jewellery-boutiques", link: "Explore a jewellery boutique demo",
  },
];

export default function BusinessDemo() {
  const [index, choose] = useState(0);
  const [selection, setSelection] = useState(0);
  const [preview, show] = useState(false);
  const item = examples[index];
  const brief = `${item.label} website: ${item.heading}`;
  return (
    <section id="demos" className="ag-shell band showcase">
      <p className="agency-kicker">Try it as your customer</p>
      <h2>What kind of business do you run?</h2>
      <div className="sectors" role="group" aria-label="Business type">
        {examples.map((example, i) => (
          <button key={example.label} aria-pressed={index === i}
            onClick={() => { choose(i); setSelection(0); show(false); }}>
            {example.label}
          </button>
        ))}
      </div>
      <div className="duo">
        <div aria-live="polite">
          <h3>“{item.question}”</h3>
          <p className="pitch">{item.explanation}</p>
          <EnquiryPopup label="I want this for my business" brief={brief} />
          <a className="text-link" href={whatsappLink(`Hi Grow Online India, I liked the ${item.label} demo. Can we discuss a website with this feature — ${item.heading}?`)}><WhatsAppIcon /><span>Discuss this on WhatsApp</span></a>
        </div>
        <div className="sample">
          <Image key={item.image} src={`/demos/${item.image}.jpg`} width={780} height={350} sizes="(max-width:900px) 95vw, 560px" alt={item.alt} />
          <div>
            <small>Interactive demo · Nothing is sent</small>
            <h4>{item.heading}</h4>
            <label>{item.field}
              <select value={selection} onChange={event => { setSelection(Number(event.target.value)); show(false); }}>
                {item.options.map((option, i) => <option key={option} value={i}>{option}</option>)}
              </select>
            </label>
            <button onClick={() => show(!preview)} aria-expanded={preview}>{preview ? "Change request" : item.action + " →"}</button>
            <div aria-live="polite">{preview && <p><strong>Sample enquiry you’d receive</strong><br />{item.request} {item.options[selection]}.</p>}</div>
          </div>
        </div>
      </div>
      <div className="demo-links">
        <Link href={guidePath(item.guide)}>Features and costs for {item.label.toLowerCase()} →</Link>
        <Link href={`/demos/${item.demo}/basic`}>{item.link} ↗</Link>
        <Link href={`/demos/${item.demo}/pro`}>See the admin version ↗</Link>
        <Link href="/portfolio#designs">All nine industry demos →</Link>
      </div>
    </section>
  );
}
