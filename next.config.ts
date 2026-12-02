import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/cases", destination: "/", permanent: true },
      { source: "/industrieen", destination: "/over-ons", permanent: true },
      { source: "/over-dennis", destination: "/over-ons", permanent: true },
      { source: "/diensten", destination: "/inhuren", permanent: true },
      { source: "/diensten/data-engineering", destination: "/inhuren/data-engineer", permanent: true },
      { source: "/diensten/analytics-engineering", destination: "/inhuren/analytics-engineer", permanent: true },
      { source: "/diensten/data-analytics", destination: "/inhuren/data-analist", permanent: true },
      { source: "/diensten/ai-interface", destination: "/inhuren/ai-engineer", permanent: true },
      { source: "/diensten/modern-data-stack", destination: "/inhuren", permanent: true },
      { source: "/diensten/dbt-consultancy", destination: "/inhuren/analytics-engineer", permanent: true },
      { source: "/diensten/azure-data-engineering", destination: "/inhuren/data-engineer", permanent: true },
      { source: "/data-consultant-breda", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
