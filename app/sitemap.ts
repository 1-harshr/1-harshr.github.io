import type { MetadataRoute } from "next";
import { daltonganjwalk } from "@/content/daltonganjwalk";
import { desicrics } from "@/content/desicrics";
import { gtedaltonganj } from "@/content/gtedaltonganj";
import { peakbud } from "@/content/peakbud";
import { profile } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: profile.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${profile.url}${profile.photo.src}`],
    },
    ...[peakbud.path, peakbud.privacyPath, desicrics.path, gtedaltonganj.path, daltonganjwalk.privacyPath].map((path) => ({ url: `${profile.url}${path}`, lastModified: new Date() })),
  ];
}
