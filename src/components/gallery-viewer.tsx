"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { useDialogTabLoop } from "./use-dialog-tab-loop";

type GalleryItem = { src: string; width: number; height: number; alt: string };

export function GalleryViewer({ items, children }: { items: GalleryItem[]; children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  useDialogTabLoop(dialog);
  const active = index === null ? null : items[index];

  function move(direction: number) {
    setIndex(current => current === null ? current : (current + direction + items.length) % items.length);
  }

  return (
    <>
      <div onClick={event => {
        const trigger = (event.target as Element).closest<HTMLButtonElement>("button[data-gallery-index]");
        if (!trigger) return;
        opener.current = trigger;
        setIndex(Number(trigger.dataset.galleryIndex));
        dialog.current?.showModal();
      }}>
        {children}
      </div>
      <dialog className="lightbox" ref={dialog} aria-label="Gallery image viewer" onClose={() => {
        setIndex(null);
        opener.current?.focus({ preventScroll: true });
      }} onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }} onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
        <div className="lightbox-inner">
          <button type="button" className="icon-button lightbox-close" aria-label="Close image viewer" onClick={() => dialog.current?.close()}><X aria-hidden /></button>
          {/* The included WebP is already optimized and is fetched only when opened. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {active && <img {...active} alt={active.alt} decoding="async" />}
          <div className="lightbox-controls">
            <button type="button" className="icon-button" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft aria-hidden /></button>
            <p aria-live="polite">{index !== null && `${index + 1} / ${items.length}`} <span>{active?.alt}</span></p>
            <button type="button" className="icon-button" aria-label="Next image" onClick={() => move(1)}><ArrowRight aria-hidden /></button>
          </div>
        </div>
      </dialog>
    </>
  );
}
