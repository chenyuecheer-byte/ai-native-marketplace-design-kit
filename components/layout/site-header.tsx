"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, LayoutGrid, Menu, Plus, Search, UserRound, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";
import { useMarketplace } from "@/components/providers/marketplace-provider";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const navItems = [
  { href: "/", label: "Explore", featured: false },
  { href: "/design-system", label: "Design system", featured: false },
  { href: "/portfolio", label: "Portfolio", featured: true },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { favoriteIds } = useMarketplace();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="announcement">
        <div className="container announcement__inner">
          <span className="announcement__pulse" aria-hidden="true" />
          <span>Every find keeps a good thing in motion.</span>
          <Link href="/design-system">See the design system <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <header className="site-header">
        <div className="container site-header__top">
          <Logo />
          <form action="/" className="header-search" role="search">
            <Search size={18} aria-hidden="true" />
            <label htmlFor="header-search" className="sr-only">Search Sift</label>
            <input id="header-search" name="q" type="search" placeholder="Search cameras, chairs, ceramics…" />
            <kbd>⌘ K</kbd>
          </form>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn("desktop-nav__link", item.featured && "desktop-nav__link--featured", pathname === item.href && "is-active")}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link href="/saved" className="header-icon-link" aria-label={`Saved finds, ${favoriteIds.length} items`}>
              <Heart size={20} aria-hidden="true" />
              {favoriteIds.length > 0 && <span className="header-count">{favoriteIds.length}</span>}
            </Link>
            <Link href="/portfolio" className="header-portfolio-link">
              <LayoutGrid size={16} aria-hidden="true" />
              <span>Case study</span>
            </Link>
            <Link href="/sell" className={buttonClass({ variant: "primary", size: "md", className: "header-sell" })}>
              <Plus size={17} aria-hidden="true" />
              <span>Sell an item</span>
            </Link>
            <button className="header-avatar" type="button" aria-label="Open profile">
              <UserRound size={19} aria-hidden="true" />
            </button>
            <button
              className="header-menu-button"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <form action="/" className="container mobile-search" role="search">
          <Search size={18} aria-hidden="true" />
          <label htmlFor="mobile-search" className="sr-only">Search Sift</label>
          <input id="mobile-search" name="q" type="search" placeholder="What are you looking for?" />
        </form>
        {menuOpen && (
          <div className="mobile-menu">
            <div className="container mobile-menu__inner">
              <Link href="/" onClick={() => setMenuOpen(false)}>Explore</Link>
              <Link href="/saved" onClick={() => setMenuOpen(false)}>Saved finds ({favoriteIds.length})</Link>
              <Link href="/sell" onClick={() => setMenuOpen(false)}>Sell an item</Link>
              <Link href="/design-system" onClick={() => setMenuOpen(false)}>Design system</Link>
              <Link href="/portfolio" onClick={() => setMenuOpen(false)}>Portfolio case study</Link>
            </div>
          </div>
        )}
      </header>
      <nav className="mobile-tabbar" aria-label="Mobile navigation">
        <Link href="/" className={cn(pathname === "/" && "is-active")}>
          <Search size={20} aria-hidden="true" />
          <span>Explore</span>
        </Link>
        <Link href="/saved" className={cn(pathname === "/saved" && "is-active")}>
          <Heart size={20} aria-hidden="true" />
          <span>Saved</span>
          {favoriteIds.length > 0 && <span className="mobile-tabbar__count">{favoriteIds.length}</span>}
        </Link>
        <Link href="/sell" className="mobile-tabbar__sell">
          <span className="mobile-tabbar__sell-icon"><Plus size={20} aria-hidden="true" /></span>
          <span>Sell</span>
        </Link>
        <Link href="/design-system" className={cn(pathname === "/design-system" && "is-active")}>
          <span className="mobile-tabbar__glyph" aria-hidden="true">S</span>
          <span>System</span>
        </Link>
        <Link href="/portfolio" className={cn(pathname === "/portfolio" && "is-active")}>
          <LayoutGrid size={20} aria-hidden="true" />
          <span>Portfolio</span>
        </Link>
      </nav>
    </>
  );
}
