"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logo from "@/images/logo.png";
import { nav } from "@/lib/site";

const PHOTO_PAGES = ["/", "/about", "/green-school", "/vision-2047", "/impact"];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  // On these pages the menu lies on the photo and scrolls away with it. Further down, it
  // slides back in as a bar that stays.
  const photo = PHOTO_PAGES.includes(pathname);
  const state = !photo ? "bar" : scrolled ? "slide" : "photo";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header" data-state={state} data-open={open}>
      <div className="wrap header__row">
        <Link href="/" className="brand" onClick={close}>
          <Image src={logo} alt="" sizes="140px" loading="eager" />
          <span>The Green Gang</span>
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <i aria-hidden="true" />
        </button>
        <nav id="site-nav" className="nav" data-open={open} aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav__link"
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={close}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/impact"
            className="nav__link nav__link--mobile"
            aria-current={pathname === "/impact" ? "page" : undefined}
            onClick={close}
          >
            Impact
          </Link>
          <Link href="/join" className="button nav__join" onClick={close}>
            Join us
          </Link>
        </nav>
      </div>
    </header>
  );
}
