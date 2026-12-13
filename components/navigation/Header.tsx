"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { getChromeTheme, isCaseStudyRoute } from "@/lib/theme";

const navigation = [
  { href: "/#work", label: "Case studies" },
  { href: "/#philosophy", label: "Philosophy" },
  { href: "/#about", label: "About" },
];

const socialLinks = [
  { href: "https://www.linkedin.com/in/vishwarajsaxena/", label: "LinkedIn" },
  { href: "https://github.com/vishwaraj25", label: "GitHub" },
];

const focusClasses = "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4";

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isCaseStudyRoute(pathname)) return null;

  const theme = getChromeTheme(pathname);
  const home = pathname === "/";
  const headerPalette = home ? "border-b border-[#82644d]/50 bg-[#17140f] text-[#f8e6c2]" : isScrolled ? theme.barScrolled : theme.barTop;
  const brandColor = home ? "text-[#f8e6c2] hover:text-[#f0bd7f]" : theme.brand;
  const linkColor = home ? "text-[#d9c5aa] hover:text-[#f8e6c2]" : theme.navLink;
  const drawerPalette = home ? "bg-[#17140f] text-[#f8e6c2]" : theme.drawer;
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`sticky top-0 z-50 transition-colors motion-reduce:transition-none ${headerPalette}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8 md:h-20">
        <Link href="/" onClick={closeMobileMenu} className={`font-editorial text-xl font-bold tracking-tight ${brandColor} ${focusClasses}`}>
          Vishwaraj Saxena
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm md:flex lg:gap-8">
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href} className={`py-2 font-medium ${linkColor} ${focusClasses}`}>
              {label}
            </Link>
          ))}
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className={`mr-1 h-4 w-px ${theme.divider}`} />
            {socialLinks.map(({ href, label }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={`py-2 ${linkColor} ${focusClasses}`}>
                {label}
              </a>
            ))}
          </div>
        </nav>

        <button
          type="button"
          id="mobile-nav-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`grid size-11 place-items-center md:hidden ${brandColor} ${focusClasses}`}
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
        >
          {mobileMenuOpen ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!mobileMenuOpen}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            closeMobileMenu();
            document.getElementById("mobile-nav-toggle")?.focus();
          }
        }}
        className={`border-t border-current/20 px-6 py-3 md:hidden ${drawerPalette}`}
      >
        {navigation.map(({ href, label }) => (
          <Link key={href} href={href} onClick={closeMobileMenu} className={`flex min-h-11 items-center text-sm font-medium ${focusClasses}`}>
            {label}
          </Link>
        ))}
        <div className="mt-2 flex gap-5 border-t border-current/20 pt-2 text-sm">
          {socialLinks.map(({ href, label }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={`flex min-h-11 items-center ${focusClasses}`}>
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
