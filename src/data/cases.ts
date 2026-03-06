import { demoCases } from "@/data/demo-cases";

export type CaseCategory = "websites" | "bots" | "tma" | "ai" | "integrations";

export type PortfolioCase = {
  id: string;
  title: string;
  category: CaseCategory;
  summary: string;
  result: string;
  timeline: string;
  href: string;
  featured?: boolean;
};

export const caseCategories: Array<{ id: CaseCategory; label: string }> = [
  { id: "websites", label: "Websites" },
  { id: "bots", label: "Bots" },
  { id: "tma", label: "TMA" },
  { id: "ai", label: "AI" },
  { id: "integrations", label: "Integrations" },
];

export const portfolioCases: PortfolioCase[] = demoCases.map((demo, index) => ({
  id: demo.slug,
  title: demo.title,
  category: demo.category,
  summary: demo.summary,
  result: demo.result,
  timeline: demo.timeline,
  href: `/demo/${demo.slug}`,
  featured: index < 4,
}));
