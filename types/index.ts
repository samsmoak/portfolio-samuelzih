export type ProjectSection = {
  heading: string;
  body: string[];
};

export type ProjectScreen = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  oneLiner: string;
  description: string[];
  /** Optional deeper sections rendered below the main description in the panel. */
  sections?: ProjectSection[];
  /** Optional in-app screenshots rendered as a gallery grid in the panel. */
  screens?: ProjectScreen[];
  stack: string[];
  features: string[];
  metrics?: { label: string; value: string }[];
  thumbnail: string;
  hero: string;
  liveUrl?: string;
  githubUrl?: string;
  year: string;
  role: string;
  accent?: string;
};

export type CursorVariant = "default" | "link" | "open";
