"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useDialogTabLoop } from "./use-dialog-tab-loop";

import { Wordmark } from "./wordmark";

type NavLink = { label: string; href: string };

export function Header({ navigation }: { navigation: NavLink[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useDialogTabLoop(dialog);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.current?.close();
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("scroll", update);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  function openMenu() {
    dialog.current?.showModal();
    setOpen(true);
  }

  function followLink(href: string) {
    dialog.current?.close();
    if (window.location.pathname === "/") {
      requestAnimationFrame(() => document.querySelector<HTMLElement>(href.slice(1))?.focus({ preventScroll: true }));
    }
  }

  return (
    <header className="site-header" data-solid={scrolled}>
      <div className="header-inner">
        <Link className="wordmark-link" href="/#home" prefetch={false}><Wordmark /></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.slice(1, -1).map(link => <Link key={link.href} href={link.href} prefetch={false}>{link.label}</Link>)}
        </nav>
        <Link className="button desktop-cta" href="/#contact" prefetch={false}>Enquire <ArrowUpRight size={15} aria-hidden /></Link>
        <button className="icon-button menu-toggle" type="button" aria-label="Open menu" aria-haspopup="dialog" aria-controls="mobile-menu" aria-expanded={open} onClick={openMenu}>
          <Menu size={25} aria-hidden />
        </button>
      </div>
      <dialog id="mobile-menu" aria-label="Navigation menu" className="mobile-menu" ref={dialog} onClose={() => {
        setOpen(false);

      }}>
        <div className="mobile-menu-top">
          <Wordmark />
          <button type="button" className="icon-button" aria-label="Close menu" onClick={() => dialog.current?.close()}><X aria-hidden /></button>
        </div>
        <nav aria-label="Mobile navigation">
          {navigation.map(link => <Link key={link.href} href={link.href} prefetch={false} onClick={() => followLink(link.href)}>{link.label}<ArrowUpRight size={18} aria-hidden /></Link>)}
        </nav>
      </dialog>
    </header>
  );
}
