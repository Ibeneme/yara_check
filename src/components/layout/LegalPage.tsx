import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { legalUpdated } from "@/lib/legal";

interface LegalPageProps {
  title: string;
  sections: { id: string; title: string }[];
  children: React.ReactNode;
}

/** Shared frame for the privacy, terms and cookie pages. */
const LegalPage = ({ title, sections, children }: LegalPageProps) => {
  const { t, i18n } = useTranslation();
  const pages = [
    { to: "/privacy", label: t("footer.privacyPolicy", "Privacy Policy") },
    { to: "/terms", label: t("footer.termsOfService", "Terms of Service") },
    { to: "/cookies", label: t("footer.cookiePolicy", "Cookie Policy") },
  ];
  const updated = new Date(`${legalUpdated}T12:00:00`).toLocaleDateString(i18n.language, { dateStyle: "long" });

  return (
    <main className="flex-1 bg-lilac-soft pb-20">
      <div className="mx-auto max-w-6xl px-3 pt-6 sm:px-6">
        <div className="tile-lilac relative overflow-hidden rounded-[36px] px-6 pb-7 pt-14 sm:px-12 sm:pb-10 sm:pt-20">
          <div className="checker absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <h1 className="text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] sm:text-7xl">{title}</h1>
            <p className="mt-4 font-medium text-ink/75">{t("landing.updated", "Last updated")}: {updated}</p>
            <nav className="surface-ink no-scrollbar mt-9 inline-flex max-w-full gap-1 overflow-x-auto rounded-full p-1.5" aria-label={t("footer.legal", "Legal")}>
              {pages.map((page) => (
                <NavLink
                  key={page.to}
                  to={page.to}
                  className={({ isActive }) =>
                    `flex h-10 shrink-0 items-center rounded-full px-4 text-sm font-semibold transition-colors ${
                      isActive ? "bg-paper text-ink" : "text-white/75 hover:text-white"
                    }`
                  }
                >
                  {page.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-4 grid items-start gap-4 lg:grid-cols-[280px_1fr]">
          <nav className="bento-card sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto p-3 lg:block" aria-label={title}>
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="block rounded-2xl px-4 py-2.5 text-sm font-semibold text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground">
                {section.title}
              </a>
            ))}
          </nav>
          <article className="legal-copy bento-card min-w-0 p-6 sm:p-10">{children}</article>
        </div>
      </div>
    </main>
  );
};

export default LegalPage;
