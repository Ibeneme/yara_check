import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Plus, Search, Settings2 } from "lucide-react";
import Avatar from "./Avatar";
import BrandMark from "./BrandMark";
import { navItems } from "./nav";
import { useDisplayName } from "./useDisplayName";

/** Top bar for the tool screens: who you are, where you can go, two shortcuts. */
const AppHeader = () => {
  const { t } = useTranslation();
  const { name, initials, greeting } = useDisplayName();
  const links = navItems.filter((item) => item.to !== "/submit-report");

  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-[76px] w-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-5 lg:flex-1">
          <Link to="/" className="hidden rounded-xl lg:block" aria-label="YaraCheck">
            <BrandMark />
          </Link>
          <Link to="/account" className="flex min-w-0 items-center gap-3 rounded-full lg:hidden">
            <Avatar initials={initials} />
            <span className="min-w-0">
              <span className="block text-xs text-muted-foreground">{greeting}</span>
              <span className="block truncate text-base font-bold leading-tight">{name}</span>
            </span>
          </Link>
        </div>

        <nav className="surface-ink hidden items-center gap-1 rounded-full p-1.5 ring-1 ring-white/10 lg:flex">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${
                  isActive ? "bg-paper text-ink" : "text-white/75 hover:text-white"
                }`
              }
            >
              <item.icon className="h-4 w-4" />
              {t(item.key, item.label)}
            </NavLink>
          ))}
          <Link
            to="/submit-report"
            className="flex h-10 items-center gap-2 rounded-full bg-lilac px-4 text-sm font-semibold text-ink transition-colors hover:bg-white"
          >
            <Plus className="h-4 w-4" />
            {t("header.submitReport", "Submit Report")}
          </Link>
        </nav>

        <div className="flex items-center justify-end gap-2 lg:flex-1">
          <Link to="/verify-item" className="square-btn lg:hidden" aria-label={t("header.verifyItem", "Verify")}>
            <Search className="h-5 w-5" />
          </Link>
          <Link to="/account" className="square-btn lg:hidden" aria-label={t("app.account", "Account")}>
            <Settings2 className="h-5 w-5" />
          </Link>
          <Link to="/account" className="hidden rounded-full lg:block" aria-label={t("app.account", "Account")}>
            <Avatar initials={initials} />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
