// Sample content. Replace with MDX-driven data once the content pipeline lands.
// Placeholder names, affiliations and identifiers are intentionally marked.

export const categories = [
  { slug: "structural-engineering", name: "Structural Engineering", index: "01" },
  { slug: "construction-technology", name: "Construction Technology", index: "02" },
  { slug: "industrial-engineering", name: "Industrial Engineering", index: "03" },
  { slug: "sustainable-infrastructure", name: "Sustainable Infrastructure", index: "04" },
  { slug: "digital-engineering", name: "Digital Engineering", index: "05" },
  { slug: "project-management", name: "Project & Site Management", index: "06" },
] as const;

export type Article = {
  slug: string;
  title: string;
  author: string;
  affiliation: string;
  category: (typeof categories)[number]["slug"];
  issue: string;
  publishedAt: string;
  abstract: string;
  readingMinutes: number;
  featured?: boolean;
};

export const currentIssue = {
  volume: 1,
  issue: 1,
  label: "Vol. 1 · Issue 1",
  publishedAt: "[Publication date — placeholder]",
  title: "Foundations of the Built Environment",
  editorial:
    "The first issue opens a conversation between the site and the studio: how research becomes practice, and how practice feeds back into research.",
};

export const articles: Article[] = [
  {
    slug: "modular-timber-high-rise-lifecycle",
    title: "Modular Timber in High-Rise Construction: A Lifecycle Comparison",
    author: "[Author Name]",
    affiliation: "[Institution — placeholder]",
    category: "sustainable-infrastructure",
    issue: "Vol. 1 · Issue 1",
    publishedAt: "2027-01-01",
    abstract:
      "A comparative lifecycle assessment of mass timber and reinforced concrete frames in mid-rise buildings, focusing on embodied carbon and erection time.",
    readingMinutes: 18,
    featured: true,
  },
  {
    slug: "digital-twins-plant-maintenance",
    title: "Digital Twins for Predictive Maintenance in Industrial Plants",
    author: "[Author Name]",
    affiliation: "[Company — placeholder]",
    category: "digital-engineering",
    issue: "Vol. 1 · Issue 1",
    publishedAt: "2027-01-01",
    abstract:
      "Field data from three process plants is used to evaluate how simulation-linked sensor models reduce unplanned downtime.",
    readingMinutes: 14,
    featured: true,
  },
  {
    slug: "load-path-retrofit-heritage",
    title: "Load-Path Retrofits in Unreinforced Masonry Heritage Buildings",
    author: "[Author Name]",
    affiliation: "[Institution — placeholder]",
    category: "structural-engineering",
    issue: "Vol. 1 · Issue 1",
    publishedAt: "2027-01-01",
    abstract:
      "A method for retrofitting masonry walls with minimal visual impact, validated through scaled shaking-table tests.",
    readingMinutes: 11,
  },
  {
    slug: "site-logistics-just-in-sequence",
    title: "Just-in-Sequence Logistics on Constrained Urban Sites",
    author: "[Author Name]",
    affiliation: "[Company — placeholder]",
    category: "project-management",
    issue: "Vol. 1 · Issue 1",
    publishedAt: "2027-01-01",
    abstract:
      "How sequencing deliveries against the programme reduced idle crane time and on-site material handling in a dense city project.",
    readingMinutes: 9,
  },
];

export const authors = [
  { name: "[Author Name]", affiliation: "[Institution — placeholder]", country: "[Country]" },
  { name: "[Author Name]", affiliation: "[Company — placeholder]", country: "[Country]" },
  { name: "[Author Name]", affiliation: "[Institution — placeholder]", country: "[Country]" },
];

export const callForPapers = {
  deadline: "[Submission deadline — placeholder]",
  next: "Vol. 1 · Issue 2",
};

export const issues = [
  {
    id: "1",
    volume: 1,
    issue: 1,
    title: "Foundations of the Built Environment",
    publishedAt: "[Publication date — placeholder]",
    editorial: currentIssue.editorial,
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

/** Placeholder body until the MDX pipeline is in place. */
export function placeholderBody(a: Article): string[] {
  return [
    a.abstract,
    "This is sample body text. It will be replaced by the article’s MDX content once the publishing pipeline is connected.",
    "Full references, figures and tables are rendered from the article’s own file, so each published article gets its own permanent layout without a bespoke page.",
  ];
}
