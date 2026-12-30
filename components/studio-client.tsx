"use client";

import dynamic from "next/dynamic";

// The Studio only works in the browser, so it is left out of the prerendered page.
const Studio = dynamic(
  () =>
    Promise.all([import("sanity"), import("@/sanity.config")]).then(
      ([sanity, config]) =>
        function StudioWithConfig() {
          return <sanity.Studio config={config.default} />;
        }
    ),
  { ssr: false }
);

export default function StudioClient() {
  return <Studio />;
}
