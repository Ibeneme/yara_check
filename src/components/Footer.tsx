import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrandMark from "./layout/BrandMark";
import BrushLoops from "./landing/BrushLoops";

const Footer = () => {
  const { t } = useTranslation();

  const columns = [
    {
      title: t("footer.platform", "Platform"),
      links: [
        { name: t("footer.home", "Home"), path: "/" },
        { name: t("footer.verifyItem", "Verify Item"), path: "/verify-item" },
        { name: t("footer.submitReport", "Submit Report"), path: "/submit-report" },
        { name: t("footer.myReports", "My Reports"), path: "/my-reports" },
        { name: t("footer.support", "Support"), path: "/support" },
      ],
    },
    {
      title: t("footer.reportCategories", "Report Categories"),
      links: [
        { name: t("submitReport.stolenDevice", "Stolen Devices"), path: "/submit-report/device" },
        { name: t("submitReport.stolenVehicle", "Stolen Vehicles"), path: "/submit-report/vehicle" },
        { name: t("submitReport.missingPerson", "Missing Persons"), path: "/submit-report/person" },
        { name: t("submitReport.hackedAccount", "Hacked Accounts"), path: "/submit-report/account" },
        { name: t("submitReport.missingPet", "Missing Pets"), path: "/submit-report/pet" },
      ],
    },
    {
      title: t("footer.legal", "Legal"),
      links: [
        { name: t("footer.privacyPolicy", "Privacy Policy"), path: "/privacy" },
        { name: t("footer.termsOfService", "Terms of Service"), path: "/terms" },
        { name: t("footer.cookiePolicy", "Cookie Policy"), path: "/cookies" },
      ],
    },
  ];

  return (
    <footer className="surface-plum relative mt-auto w-full overflow-hidden rounded-t-[40px] sm:rounded-t-[56px]">
      <BrushLoops className="absolute inset-x-0 top-0 h-[560px] w-full" />
      <div className="absolute inset-x-0 top-0 h-[560px] bg-gradient-to-t from-plum via-plum/40 to-plum/20" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-3 sm:px-8">
        <div className="flex flex-col items-center px-3 pb-16 pt-20 text-center sm:pb-20 sm:pt-28">
          <h2 className="max-w-3xl text-5xl font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-7xl">
            {t("landing.closingTitle", "Lost something? Start now.")}
          </h2>
          <Button asChild size="lg" className="mt-9 bg-paper text-ink hover:bg-lilac">
            <Link to="/submit-report">
              {t("header.submitReport", "Submit Report")}
              <ArrowUpRight className="rtl:-scale-x-100" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-10 rounded-[32px] bg-card p-7 text-foreground sm:p-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link to="/" className="inline-block rounded-xl">
              <BrandMark />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t("footer.description", "Helping reunite people with their lost items and missing loved ones through our comprehensive tracking system.")}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href="mailto:info@yaracheck.com" className="tile-lilac inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold">
                <Mail className="h-4 w-4" /> info@yaracheck.com
              </a>
              <a href="https://wa.me/447405672016" target="_blank" rel="noopener noreferrer" className="tile-mint inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold">
                <MessageCircle className="h-4 w-4" /> WhatsApp <span dir="ltr">+44 7405 672016</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="text-sm font-bold">{column.title}</h3>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.path}>
                      <Link to={link.path} className="inline-block py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 px-3 pt-8 text-sm text-white/80 sm:flex-row">
          <p>© {new Date().getFullYear()} YaraCheck. {t("footer.allRightsReserved", "All rights reserved.")}</p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            Stoke Park Mews, St Michaels Road, Coventry CV2 4NU, UK
          </p>
        </div>
      </div>

      <p dir="ltr" className="-mb-[0.2em] mt-6 select-none text-center text-[21vw] font-extrabold leading-[0.95] tracking-[-0.06em] text-lilac" aria-hidden="true">
        YaraCheck
      </p>
    </footer>
  );
};

export default Footer;
