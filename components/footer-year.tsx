"use client";

import { useEffect, useState } from "react";

// The site is built once as plain files, so the year is read again in the visitor's browser.
export function FooterYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
