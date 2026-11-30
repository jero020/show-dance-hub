import type { NextConfig } from "next";
import { ipsLocales } from "./scripts/red-local.mjs";

const nextConfig: NextConfig = {
  // Permite abrir el modo desarrollo desde el celular en la red local.
  allowedDevOrigins: ipsLocales(),
};

export default nextConfig;
