import { interior } from "./interior";
import { makeup } from "./makeup";
import { realestate } from "./realestate";
import { dental } from "./dental";
import { wedding } from "./wedding";
import { photographer } from "./photographer";
import { coaching } from "./coaching";
import { hotel } from "./hotel";
import { jewellery } from "./jewellery";
import type { Industry, Tier } from "./types";

export type { Industry, Tier } from "./types";

export const industries: Industry[] = [
  interior,
  makeup,
  realestate,
  dental,
  wedding,
  photographer,
  coaching,
  hotel,
  jewellery,
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}

export function isTier(value: string): value is Tier {
  return value === "basic" || value === "pro";
}

export const tierLabel: Record<Tier, string> = {
  basic: "Basic Website",
  pro: "Business Pro",
};
