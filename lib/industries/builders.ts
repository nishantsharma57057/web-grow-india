import type { AdminModule, GalleryItem, SampleInquiry, ServiceItem } from "./types";

export function galleryModule(
  label: string,
  items: GalleryItem[],
  rowsLabel = "Published",
  primaryAction = "Upload new",
  key = "content",
): AdminModule {
  return {
    key,
    label,
    columns: ["Title", "Details", "Status"],
    rows: items.map((item) => [item.title, item.meta, rowsLabel]),
    primaryAction,
  };
}

export function serviceModule(
  label: string,
  services: ServiceItem[],
  primaryAction = "Add service",
): AdminModule {
  return {
    key: "services",
    label,
    columns: ["Name", "Price", "Status"],
    rows: services.map((service) => [
      service.name,
      service.price ?? "On request",
      "Live",
    ]),
    primaryAction,
  };
}

export function inquiryModule(
  label: string,
  inquiries: SampleInquiry[],
  primaryAction = "Export inquiries",
): AdminModule {
  return {
    key: "inquiries",
    label,
    columns: ["Client", "Contact", "Requirement", "Status", "Received"],
    rows: inquiries.map((inquiry) => [
      inquiry.name,
      inquiry.contact,
      inquiry.requirement,
      inquiry.status,
      inquiry.date,
    ]),
    primaryAction,
  };
}

export function testimonialModule(
  label: string,
  testimonials: { name: string; meta: string }[],
): AdminModule {
  return {
    key: "testimonials",
    label,
    columns: ["Client", "Context", "Status"],
    rows: testimonials.map((item) => [item.name, item.meta, "Published"]),
    primaryAction: "Request review",
  };
}

export function customModule(
  key: string,
  label: string,
  columns: string[],
  rows: string[][],
  primaryAction: string,
): AdminModule {
  return { key, label, columns, rows, primaryAction };
}
