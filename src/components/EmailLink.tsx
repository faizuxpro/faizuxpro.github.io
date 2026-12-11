"use client";

import type { ReactNode } from "react";

// The address is never written into the page's HTML or JS as plain text,
// so scrapers that harvest emails from static pages can't pick it up.
// It is put together only when a visitor clicks.
const PARTS = ["moc.liamg", "nassahluziaf.olleh"];

function buildAddress() {
  const [domain, user] = PARTS.map((p) => p.split("").reverse().join(""));
  return `${user}@${domain}`;
}

export function EmailLink({
  subject,
  className,
  children,
}: {
  subject?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
        window.location.href = `mailto:${buildAddress()}${query}`;
      }}
    >
      {children}
    </a>
  );
}
