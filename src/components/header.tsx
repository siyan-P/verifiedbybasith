"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useDialogTabLoop } from "./use-dialog-tab-loop";

import { Wordmark } from "./wordmark";

type NavLink = { label: string; href: string };

export function Header({ navigation }: { navigation: NavLink[] }) {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useDialogTabLoop(dialog);

  useEffect(() => {
    const sections = pathname === "/" ? navigation.map(link => ({
      href: link.href,
      element: document.getElementById(link.href.slice(2)),
    })).reverse() : [];
    const desktop = window.matchMedia("(min-width: 1024px)");
    let frame = 0;
    function update() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 24);
        const readingLine = (header.current?.offsetHeight ?? 0) + window.innerHeight * 0.2;
        setActive(sections.find(({ element }) => element && element.getBoundingClientRect().top <= readingLine)?.href ?? "");
      });
    }
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.current?.close();
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
      desktop.removeEventListener("change", closeOnDesktop);
      cancelAnimationFrame(frame);
    };
  }, [navigation, pathname]);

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
    <header className="site-header" ref={header} data-solid={scrolled}>
      <div className="header-inner">
        <Link className="wordmark-link" href="/#home" prefetch={false} aria-current={active === "/#home" ? "location" : undefined}><Wordmark /></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.slice(1, -1).map(link => <Link key={link.href} href={link.href} prefetch={false}
            aria-current={active === link.href ? "location" : undefined}>{link.label}</Link>)}
        </nav>
        <Link className="button desktop-cta" href="/#contact" prefetch={false} aria-current={active === "/#contact" ? "location" : undefined}>Enquire <ArrowUpRight size={15} aria-hidden /></Link>
        <button className="icon-button menu-toggle" type="button" aria-label="Open menu" aria-haspopup="dialog" aria-controls="mobile-menu" aria-expanded={open} onClick={openMenu}>
          <Menu size={25} aria-hidden />
        </button>
      </div>
      <dialog id="mobile-menu" aria-label="Navigation menu" className="mobile-menu" ref={dialog} onClose={() => setOpen(false)}>
        <div className="mobile-menu-top">
          <Wordmark />
          <button type="button" className="icon-button" aria-label="Close menu" onClick={() => dialog.current?.close()}><X aria-hidden /></button>
        </div>
        <nav aria-label="Mobile navigation">
          {navigation.map(link => <Link key={link.href} href={link.href} prefetch={false} onClick={() => followLink(link.href)}
            aria-current={active === link.href ? "location" : undefined}>{link.label}<ArrowUpRight size={18} aria-hidden /></Link>)}
        </nav>
      </dialog>
    </header>
  );
}
