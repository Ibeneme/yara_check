import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import yaraimage from "../../public/yara.png";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-10 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-6xl mx-auto bento-card overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 via-orange-400 to-emerald-500" />
        <div className="p-6 sm:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 bento-divider border-t-0 border-b">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex items-center justify-center w-9 h-9 rounded-2xl bg-secondary border border-border/70">
                <img
                  src={yaraimage}
                  alt="YaraCheck"
                  className="w-5 h-5 object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold text-foreground tracking-tight leading-none">
                  YaraCheck
                </span>
                <span className="text-[10px] text-muted-foreground mt-0.5">
                  {t("footer.tagline", "Global Verification Registry")}
                </span>
              </div>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              {t(
                "footer.description",
                "Helping reunite people with their lost items and missing loved ones through our comprehensive tracking system."
              )}
            </p>

            <ul className="space-y-2 text-xs text-muted-foreground pt-1">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                <span>Stoke Park Mews, St Michaels Road, Coventry CV2 4NU, UK</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <a
                  href="https://wa.me/447405672016"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  +44 7405 672016 (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <a
                  href="mailto:info@yaracheck.com"
                  className="hover:text-foreground transition-colors"
                >
                  info@yaracheck.com
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider">
              {t("footer.platform", "Platform")}
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                { name: t("footer.home", "Home"), path: "/" },
                { name: t("footer.verifyItem", "Verify Item"), path: "/verify-item" },
                { name: t("footer.submitReport", "Submit Report"), path: "/submit-report" },
                { name: t("footer.myReports", "My Reports"), path: "/my-reports" },
                { name: t("footer.support", "Support"), path: "/support" },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                  >
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Report Types */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider">
              {t("footer.reportCategories", "Report Categories")}
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                { name: t("submitReport.stolenDevice", "Stolen Devices"), path: "/submit-report/device" },
                { name: t("submitReport.stolenVehicle", "Stolen Vehicles"), path: "/submit-report/vehicle" },
                { name: t("submitReport.missingPerson", "Missing Persons"), path: "/submit-report/person" },
                { name: t("submitReport.hackedAccount", "Hacked Accounts"), path: "/submit-report/account" },
                { name: t("submitReport.missingPet", "Missing Pets"), path: "/submit-report/pet" },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-40" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider">
              {t("footer.legal", "Legal")}
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/privacy" className="hover:text-foreground transition-colors">
                  {t("footer.privacyPolicy", "Privacy Policy")}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-foreground transition-colors">
                  {t("footer.termsOfService", "Terms of Service")}
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="hover:text-foreground transition-colors">
                  {t("footer.cookiePolicy", "Cookie Policy")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{t("footer.systemsOperational", "All registry systems operational")}</span>
          </div>
          <p>© {currentYear} YaraCheck. {t("footer.allRightsReserved", "All rights reserved.")}</p>
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
