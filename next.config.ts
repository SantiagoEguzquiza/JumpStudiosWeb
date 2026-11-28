import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Evita que `next dev` modifique AGENTS.md, que contiene las
  // directrices del equipo.
  agentRules: false,
};

export default nextConfig;
