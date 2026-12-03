import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Every image on this site (menu items, events, homepage sections) is a
    // URL the admin pastes in by hand — from the built-in Media uploader, a
    // Supabase storage link, or any other photo host. Next.js's Image
    // Optimizer requires every remote hostname to be allow-listed up front,
    // which isn't practical for admin-picked URLs from anywhere on the web.
    // Turning optimization off trades automatic resizing/format conversion
    // for "any image URL just works," which matters more here.
    unoptimized: true,
  },
  // Lets the dev server's JS/CSS/HMR assets load when the site is opened
  // from another device on the LAN (e.g. a phone hitting this Mac's IP)
  // instead of localhost — otherwise Next.js blocks those cross-origin
  // dev requests by default and the page renders blank.
  allowedDevOrigins: ["192.168.1.41", "192.168.1.42", "192.168.1.124", "192.168.1.143"],
  experimental: {
    // Default is 1MB, which rejects most photos straight from a phone
    // camera (the Media uploader posts the file through a Server Action).
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
};

export default nextConfig;
