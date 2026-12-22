import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Plus, UserRound } from "lucide-react";
import { navItems } from "./nav";

/** Floating bottom dock on phones and tablets. */
const AppDock = () => {
  const { t } = useTranslation();
  const items = [
    ...navItems.filter((item) => item.to !== "/submit-report"),
    { to: "/account", key: "app.account", label: "Account", icon: UserRound },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center gap-2 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden">
      <nav className="surface-ink pointer-events-auto flex gap-1.5 rounded-[26px] p-2 shadow-2xl ring-1 ring-white/10">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            aria-label={t(item.key, item.label)}
            className={({ isActive }) =>
              `flex h-12 w-12 items-center justify-center rounded-[18px] transition-colors ${
                isActive ? "bg-paper text-ink" : "bg-white/10 text-white hover:bg-white/20"
              }`
            }
          >
            <item.icon className="h-5 w-5" />
          </NavLink>
        ))}
      </nav>
      <NavLink
        to="/submit-report"
        aria-label={t("header.submitReport", "Submit Report")}
        className="pointer-events-auto flex h-16 w-16 items-center justify-center rounded-[26px] bg-lilac text-ink shadow-2xl"
      >
        <Plus className="h-6 w-6" />
      </NavLink>
    </div>
  );
};

export default AppDock;
