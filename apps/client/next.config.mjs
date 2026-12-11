/** @type {import('next').NextConfig} */
const CANONICAL_HOST = "www.artfulaestheticmedicine.com";
const APEX_HOST = "artfulaestheticmedicine.com";

const nextConfig = {
  transpilePackages: ["@artful/shared"],
  // Canonical URLs omit trailing slashes (except bare "/").
  trailingSlash: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // Specific paths first, then catch-alls. permanent: true → 308.
      // Fragments are in the Location header so old URLs land on the one-page anchors.
      { source: "/blog/microneedling-englewood-texture", destination: "/#microneedling", permanent: true },
      { source: "/blog/sculptra-denver-collagen", destination: "/#sculptra", permanent: true },
      { source: "/blog/dermal-filler-englewood-denver", destination: "/#dermal-filler", permanent: true },
      { source: "/blog/dermal-fillers-real-scoop", destination: "/#dermal-filler", permanent: true },
      { source: "/blog/lip-filler-denver-metro", destination: "/#lip-filler", permanent: true },
      { source: "/blog/best-botox-near-denver", destination: "/#neurotoxin-treatment", permanent: true },
      { source: "/blog/preventative-botox-maintenance", destination: "/#neurotoxin-treatment", permanent: true },
      { source: "/blog/how-botox-works", destination: "/#neurotoxin-treatment", permanent: true },
      { source: "/blog/facial-botox-injection-sites", destination: "/#neurotoxin-treatment", permanent: true },
      { source: "/blog/dissolving-dermal-fillers", destination: "/#dissolver", permanent: true },
      { source: "/blog/neofound-skin-rejuvenation", destination: "/#skin", permanent: true },
      { source: "/blog/laser-treatments-acne", destination: "/#skin", permanent: true },
      { source: "/blog/medical-grade-skincare", destination: "/#skin", permanent: true },
      { source: "/blog/exercise-skincare-routine", destination: "/#skin", permanent: true },
      { source: "/blog/modern-aesthetic-journey", destination: "/", permanent: true },

      { source: "/services/injectables/:slug", destination: "/#:slug", permanent: true },
      { source: "/services/skin/:slug", destination: "/#:slug", permanent: true },
      { source: "/services/weight-loss/:slug", destination: "/#:slug", permanent: true },
      { source: "/services/laser-hair-removal/:slug", destination: "/#:slug", permanent: true },
      { source: "/services/wellness/:slug", destination: "/#:slug", permanent: true },
      { source: "/services/cellulite-treatment/:slug", destination: "/#:slug", permanent: true },
      { source: "/services/microblading/:slug", destination: "/#microblading", permanent: true },
      { source: "/services/:category", destination: "/#:category", permanent: true },
      { source: "/services", destination: "/#treatments", permanent: true },

      { source: "/englewood", destination: "/#visit", permanent: true },
      { source: "/denver", destination: "/#visit", permanent: true },
      { source: "/consultation", destination: "/#consultation", permanent: true },
      { source: "/book", destination: "/#book", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },

      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: true },

      // Apex + trailing slash → www without slash (avoids www slash-strip hop).
      {
        source: "/:path+/",
        has: [{ type: "host", value: APEX_HOST }],
        destination: `https://${CANONICAL_HOST}/:path+`,
        permanent: true,
      },
      // Apex → www (paths without trailing slash, including "/").
      {
        source: "/:path*",
        has: [{ type: "host", value: APEX_HOST }],
        destination: `https://${CANONICAL_HOST}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
