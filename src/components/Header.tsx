import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import BrandMark from "./layout/BrandMark";
import { navItems } from "./layout/nav";
import { useAuth } from "@/contexts/AuthContext";

/** Floating pill navigation for the public pages. */
const Header = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  const cta = user
    ? { to: "/account", label: t("app.account", "Account") }
    : { to: "/user-auth", label: t("header.signIn", "Sign In") };

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-6xl px-3 sm:px-6">
      <div className="rounded-[28px] bg-card/95 text-foreground shadow-[0_12px_40px_-16px_hsl(275_55%_15%/0.45)] backdrop-blur">
        <div className="flex h-16 items-center justify-between gap-3 pe-2.5 ps-4">
          <Link to="/" onClick={close} className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <BrandMark />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="rounded-full px-4 py-2 text-sm font-semibold text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground"
              >
                {t(item.key, item.label)}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 sm:flex">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
            <Button asChild className="hidden px-5 sm:inline-flex">
              <Link to={cta.to}>
                {cta.label}
                <ArrowUpRight className="rtl:-scale-x-100" />
              </Link>
            </Button>
            <Button
              size="icon"
              onClick={() => setIsOpen((open) => !open)}
              className="h-11 w-11 lg:hidden"
              aria-expanded={isOpen}
              aria-label={t("app.menu", "Menu")}
            >
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {isOpen && (
          <div className="space-y-1 px-3 pb-4 lg:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={close}
                className="flex items-center gap-3 rounded-2xl px-3 py-3 text-base font-semibold hover:bg-secondary"
              >
                <item.icon className="h-5 w-5" />
                {t(item.key, item.label)}
              </NavLink>
            ))}
            <div className="flex items-center gap-2 pt-2 sm:hidden">
              <ThemeToggle />
              <LanguageSwitcher />
              <Button asChild className="ms-auto">
                <Link to={cta.to} onClick={close}>
                  {cta.label}
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
