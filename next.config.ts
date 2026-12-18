import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  // The finder used to live at /course-finder; keep old links working.
  async redirects() {
    return [
      { source: "/course-finder", destination: "/cohort-finder", permanent: true },
      { source: "/guides/why-no-demo-classes", destination: "/guides/book-a-demo-then-first-month", permanent: true },
      // Cohorts merged into the ten flagship cohorts (Dec 2026); keep old links working.
      { source: "/programs/c-programming", destination: "/programs/programming-dsa-placement", permanent: true },
      { source: "/programs/cpp", destination: "/programs/programming-dsa-placement", permanent: true },
      { source: "/programs/python", destination: "/programs/programming-dsa-placement", permanent: true },
      { source: "/programs/java", destination: "/programs/programming-dsa-placement", permanent: true },
      { source: "/programs/dsa", destination: "/programs/programming-dsa-placement", permanent: true },
      { source: "/programs/java-dsa", destination: "/programs/programming-dsa-placement", permanent: true },
      { source: "/programs/aptitude-interview-prep", destination: "/programs/programming-dsa-placement", permanent: true },
      { source: "/programs/launchpad", destination: "/programs/programming-dsa-placement", permanent: true },
      { source: "/programs/web-development", destination: "/programs/full-stack", permanent: true },
      { source: "/programs/mern-genai", destination: "/programs/full-stack", permanent: true },
      { source: "/programs/java-full-stack", destination: "/programs/full-stack", permanent: true },
      { source: "/programs/python-full-stack", destination: "/programs/full-stack", permanent: true },
      { source: "/programs/backend-node", destination: "/programs/full-stack", permanent: true },
      { source: "/programs/frontend-creative", destination: "/programs/full-stack", permanent: true },
      { source: "/programs/immersive-bootcamp", destination: "/programs/full-stack", permanent: true },
      { source: "/programs/data-analytics", destination: "/programs/data-science-ml", permanent: true },
      { source: "/programs/data-science", destination: "/programs/data-science-ml", permanent: true },
      { source: "/programs/data-science-analytics", destination: "/programs/data-science-ml", permanent: true },
      { source: "/programs/ai-ml", destination: "/programs/data-science-ml", permanent: true },
      { source: "/programs/generative-ai", destination: "/programs/ai-agentic-ai", permanent: true },
      { source: "/programs/ai-automation", destination: "/programs/ai-agentic-ai", permanent: true },
      { source: "/programs/buildx", destination: "/programs/ai-agentic-ai", permanent: true },
      { source: "/programs/spark-innovator", destination: "/programs/ai-agentic-ai", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
