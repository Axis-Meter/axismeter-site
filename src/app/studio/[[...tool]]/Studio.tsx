"use client";

import dynamic from "next/dynamic";

// Browser only. Rendering the Studio on the server loads `jsdom`, which needs
// `require` of an ES module and fails on Vercel.
export const Studio = dynamic(
  async () => {
    const [{ NextStudio }, { default: config }] = await Promise.all([
      import("next-sanity/studio"),
      import("../../../../sanity.config"),
    ]);
    return function ConfiguredStudio() {
      return <NextStudio config={config} />;
    };
  },
  { ssr: false },
);
