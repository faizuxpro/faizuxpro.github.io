"use client";

import { useEffect, useState, type ReactNode } from "react";

// The address is never written into the page's HTML or JS as plain text,
// so scrapers that harvest emails from static pages can't pick it up.
// It is put together in the browser only.
const PARTS = ["moc.liamg", "nassahluziaf.olleh"];

function buildAddress() {
  const [domain, user] = PARTS.map((p) => p.split("").reverse().join(""));
  return `${user}@${domain}`;
}

export function EmailLink({
  subject,
  className,
  children,
  showAddress = false,
}: {
  subject?: string;
  className?: string;
  children: ReactNode;
  /** Show the address as the link text once the page has loaded in a browser. */
  showAddress?: boolean;
}) {
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    if (showAddress) setAddress(buildAddress());
  }, [showAddress]);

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
      {address ?? children}
    </a>
  );
}
