"use client";

import { ArrowUpRight } from "lucide-react";

export function CategoryLink({ id, label }: { id: string; label: string }) {
  return (
    <a className="text-link" href="#contact" aria-label={`Enquire about ${label}`} onClick={() => {
      window.dispatchEvent(new CustomEvent("category-interest", { detail: id }));
    }}>
      Enquire <ArrowUpRight size={15} aria-hidden />
    </a>
  );
}
