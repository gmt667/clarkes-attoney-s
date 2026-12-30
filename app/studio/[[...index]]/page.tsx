export function generateStaticParams() {
  return [{ index: [] }];
}

import StudioClient from "@/components/studio-client";

export default function StudioPage() {
  return (
    <main className="studio-page">
      <StudioClient />
    </main>
  );
}
