"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X, Mail, ArrowRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav, type NavItem } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const menuId = useId();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const show = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium transition",
          isActive(pathname, item.href) ? "text-brand-700" : "text-navy-900 hover:text-brand-700",
        )}
      >
        {item.label}
        <ChevronDown
          className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      <div
        id={menuId}
        className={cn(
          "absolute top-full left-1/2 w-[23rem] -translate-x-1/2 pt-3 transition-all duration-200",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <ul className="card overflow-hidden p-2 shadow-lift">
          {item.children?.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "group flex items-start gap-3 rounded-xl px-4 py-3 transition hover:bg-surface",
                  pathname === child.href && "bg-surface",
                )}
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-brand-600 to-cyan-400" />
                <span>
                  <span className="block text-[15px] font-semibold text-navy-900 group-hover:text-brand-700">
                    {child.label}
                  </span>
                  {child.description && (
                    <span className="mt-0.5 block text-sm text-muted">{child.description}</span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    // Release the scroll lock synchronously so the router can scroll the
    // new page to the top during navigation.
    document.body.style.overflow = "";
    setMobileOpen(false);
  };

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/90 backdrop-blur-xl transition-shadow",
        scrolled ? "border-line shadow-[0_6px_24px_-16px_rgba(16,27,53,0.35)]" : "border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) =>
              item.children ? (
                <DesktopDropdown key={item.href} item={item} pathname={pathname} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={cn(
                      "rounded-full px-3.5 py-2 text-[15px] font-medium transition",
                      isActive(pathname, item.href)
                        ? "text-brand-700"
                        : "text-navy-900 hover:text-brand-700",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href="/get-a-quote" size="sm" className="h-10 px-5">
            Get a Free Quote
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy-900 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
    </header>

      {/* Mobile menu — kept outside <header> because backdrop-filter would
          otherwise become the containing block for this fixed panel. */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto bg-white transition-all duration-300 lg:hidden",
          mobileOpen ? "visible opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <nav aria-label="Mobile" className="container-page py-6">
          <ul className="divide-y divide-line border-y border-line">
            {mainNav.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 text-lg font-semibold text-navy-900"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((v) => !v)}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn("h-5 w-5 transition-transform", servicesOpen && "rotate-180")}
                        aria-hidden="true"
                      />
                    </button>
                    <ul className={cn("space-y-1 pb-4 pl-3", !servicesOpen && "hidden")}>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={closeMobile}
                            className="block rounded-lg px-3 py-2.5 text-[15px] text-muted hover:bg-surface hover:text-navy-900"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={closeMobile}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-4 text-lg font-semibold",
                      isActive(pathname, item.href) ? "text-brand-700" : "text-navy-900",
                    )}
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-3">
            <ButtonLink href="/get-a-quote" onClick={closeMobile} className="w-full" size="lg">
              Get a Free Quote
            </ButtonLink>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-muted"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> {siteConfig.email}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
