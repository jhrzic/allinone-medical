import type { Metadata } from "next";

type PageMeta = {
  title: string;
  description?: string;
};

export function createMetadata({ title, description }: PageMeta): Metadata {
  const fullTitle = title.includes("All In One Medical")
    ? title
    : `${title} | All In One Medical Group`;

  return {
    title: fullTitle,
    description:
      description ??
      "Portable oxygen concentrator rentals, travel and cruise support, and hospital discharge logistics across South Florida.",
  };
}
