import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  Shield,
  LogOut,
  FileText,
  CheckCircle,
  HelpCircle,
  ShieldCheck,
  User,
} from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";
import yaraimage from "../../public/yara.png";

const Header = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleAdminClick = () => {
    setIsOpen(false);
    navigate("/admin");
  };

  const handleLoginClick = () => {
    setIsOpen(false);
    navigate("/user-auth");
  };

  const handleAdminLoginClick = () => {
    setIsOpen(false);
    navigate("/admin-login");
  };

  const handleSignOut = async () => {
    setIsOpen(false);
    await logout();
  };

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-all duration-200 shrink-0 ${
      isActive
        ? "btn-vibrant"
        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
    }`;

  const mobileNavLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? "btn-vibrant"
        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px] gap-3">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-2xl bg-gradient-to-tr from-indigo-500/20 via-fuchsia-500/20 to-amber-500/20 border border-indigo-500/25 shadow-xs group-hover:scale-105 transition-transform">
              <img
                src={yaraimage}
                alt="YaraCheck"
                className="w-5 h-5 object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold tracking-tight leading-none text-gradient">
                YaraCheck
              </span>
              <span className="text-[10px] font-medium text-muted-foreground tracking-wide mt-0.5">
                Verify · Report
              </span>
            </div>
          </Link>

          {/* Desktop Segmented Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-card p-1.5 rounded-full border border-border/80 shadow-[0_2px_10px_rgba(0,0,0,0.03)] dark:shadow-none">
            <NavLink to="/verify-item" className={navLinkClasses}>
              <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-blue-500 [.btn-vibrant_&]:text-white" />
              <span>{t("header.verifyItem", "Verify Item")}</span>
            </NavLink>

            <NavLink to="/submit-report" className={navLinkClasses}>
              <FileText className="w-3.5 h-3.5 shrink-0 text-orange-500 [.btn-vibrant_&]:text-white" />
              <span>{t("header.submitReport", "Submit Report")}</span>
            </NavLink>

            <NavLink to="/my-reports" className={navLinkClasses}>
              <CheckCircle className="w-3.5 h-3.5 shrink-0 text-emerald-500 [.btn-vibrant_&]:text-white" />
              <span>{t("header.myReports", "My Reports")}</span>
            </NavLink>

            <NavLink to="/support" className={navLinkClasses}>
              <HelpCircle className="w-3.5 h-3.5 shrink-0 text-amber-500 [.btn-vibrant_&]:text-white" />
              <span>{t("header.support", "Support")}</span>
            </NavLink>
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <LanguageSwitcher />

            {user ? (
              <>
                {isAdmin && (
                  <Button
                    size="sm"
                    onClick={handleAdminClick}
                    className="rounded-full text-xs px-4"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>{t("header.adminPanel", "Admin")}</span>
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleSignOut}
                  className="rounded-full text-xs px-3.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{t("header.signOut", "Sign Out")}</span>
                </Button>
              </>
            ) : (
              <>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleLoginClick}
                  className="rounded-full text-xs px-3.5 text-muted-foreground hover:text-foreground"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>{t("header.signIn", "Sign In")}</span>
                </Button>
                <Button
                  size="sm"
                  onClick={handleAdminLoginClick}
                  className="btn-vibrant rounded-full text-xs px-4"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>{t("header.adminLogin", "Admin")}</span>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle />
            <LanguageSwitcher />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-full h-9 w-9 bg-card border border-border/70"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? (
                <X className="w-4 h-4 text-foreground" />
              ) : (
                <Menu className="w-4 h-4 text-foreground" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden border-t border-border/60 bg-card/95 backdrop-blur-xl px-4 py-4 space-y-2 shadow-lg">
          <NavLink
            to="/verify-item"
            className={mobileNavLinkClasses}
            onClick={() => setIsOpen(false)}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{t("header.verifyItem", "Verify Item")}</span>
          </NavLink>
          <NavLink
            to="/submit-report"
            className={mobileNavLinkClasses}
            onClick={() => setIsOpen(false)}
          >
            <FileText className="w-4 h-4" />
            <span>{t("header.submitReport", "Submit Report")}</span>
          </NavLink>
          <NavLink
            to="/my-reports"
            className={mobileNavLinkClasses}
            onClick={() => setIsOpen(false)}
          >
            <CheckCircle className="w-4 h-4" />
            <span>{t("header.trackReports", "Track Reports")}</span>
          </NavLink>
          <NavLink
            to="/support"
            className={mobileNavLinkClasses}
            onClick={() => setIsOpen(false)}
          >
            <HelpCircle className="w-4 h-4" />
            <span>{t("header.support", "Support")}</span>
          </NavLink>

          <div className="bento-divider my-3 pt-3 flex flex-col gap-2">
            {user ? (
              <>
                {isAdmin && (
                  <Button
                    onClick={handleAdminClick}
                    className="w-full rounded-full"
                  >
                    <Shield className="w-4 h-4" />
                    <span>{t("header.adminPanel", "Admin Panel")}</span>
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={handleSignOut}
                  className="w-full rounded-full"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t("header.signOut", "Sign Out")}</span>
                </Button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={handleLoginClick}
                  className="w-full rounded-full"
                >
                  <User className="w-4 h-4" />
                  <span>{t("header.signIn", "Sign In")}</span>
                </Button>
                <Button
                  onClick={handleAdminLoginClick}
                  className="w-full rounded-full"
                >
                  <Shield className="w-4 h-4" />
                  <span>{t("header.adminLogin", "Admin")}</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
