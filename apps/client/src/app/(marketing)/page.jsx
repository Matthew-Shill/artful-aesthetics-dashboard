import { preload } from "react-dom";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getMedicalBusinessSchema } from "@/components/seo/schema";
import { EssentialHome } from "@/components/home/EssentialHome";

export const metadata = buildPageMetadata({
  title: "Artful | Botox, Filler & Med Spa in Englewood, CO",
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
  image: siteConfig.ogImage,
});

export default function HomePage() {
  preload("/images/hero-poster.jpg", { as: "image", fetchPriority: "high" });

  return (
    <>
      <link rel="canonical" href="https://www.artfulaestheticmedicine.com/" />
      <JsonLd data={getMedicalBusinessSchema()} />
      <EssentialHome />
    </>
  );
}
