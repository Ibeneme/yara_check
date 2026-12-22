import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Check, Copy, FileText, FolderSearch, Languages, LifeBuoy, LogOut, Moon, Shield, ShieldCheck, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Avatar from "@/components/layout/Avatar";
import { useDisplayName } from "@/components/layout/useDisplayName";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";

const Row = ({ icon: Icon, label, to, children }: { icon: LucideIcon; label: string; to?: string; children?: React.ReactNode }) => {
  const body = (
    <>
      <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
      <span className="flex-1 font-semibold">{label}</span>
      {children ?? (
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
        </span>
      )}
    </>
  );
  const className = "flex min-h-[64px] items-center gap-4 px-5";
  return to ? (
    <Link to={to} className={`${className} transition-colors hover:bg-secondary/60`}>{body}</Link>
  ) : (
    <div className={className}>{body}</div>
  );
};

const Blob = ({ className, color }: { className: string; color: string }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M8 64V32a24 24 0 0 1 48 0v32z" fill={color} />
    <circle cx="25" cy="32" r="3" fill="#1e1029" />
    <circle cx="39" cy="32" r="3" fill="#1e1029" />
    <path d="M27 40q5 5 10 0" stroke="#1e1029" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </svg>
);

const Account = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, isAdmin, logout } = useAuth();
  const { name, initials, email } = useDisplayName();
  const [copied, setCopied] = useState(false);
  const shareUrl = window.location.origin;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: t("app.copyFailed", "Could not copy the link"), description: shareUrl, variant: "destructive" });
    }
  };

  const handleSignOut = async () => {
    await logout();
    navigate("/");
  };

  return (
    <main className="app-page max-w-xl space-y-4">
      <div className="flex flex-col items-center pb-4 pt-4 text-center">
        <Avatar initials={initials} className="h-24 w-24 text-3xl" />
        <h1 className="mt-4 text-3xl font-bold tracking-tight">{name}</h1>
        {email && <p className="mt-1 break-all text-muted-foreground">{email}</p>}
        {!user && (
          <Button asChild className="mt-5 px-8">
            <Link to="/user-auth">{t("header.signIn", "Sign In")}</Link>
          </Button>
        )}
      </div>

      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#ffb3d1] to-[#ffb38a] p-5 text-ink">
        <h2 className="text-lg font-bold">{t("app.shareTitle", "Tell someone about YaraCheck")}</h2>
        <p className="mt-1 max-w-[16rem] text-sm text-ink/80">{t("app.shareText", "More people checking means fewer stolen things sold.")}</p>
        <div className="relative z-10 mt-5 flex items-center gap-2 rounded-full bg-paper p-1.5 ps-5">
          <span className="min-w-0 flex-1 truncate text-sm font-semibold">{shareUrl.replace(/^https?:\/\//, "")}</span>
          <button type="button" onClick={copyLink} className="surface-ink flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? t("app.copied", "Copied") : t("app.copy", "Copy link")}
          </button>
        </div>
        <Blob color="#dfc6fc" className="absolute end-16 top-6 hidden h-16 w-16 sm:block" />
        <Blob color="#fde9a9" className="absolute end-4 top-9 hidden h-14 w-14 sm:block" />
      </section>

      <section className="bento-card divide-y divide-border overflow-hidden">
        <Row icon={FolderSearch} label={t("header.myReports", "My Reports")} to="/my-reports" />
        <Row icon={ShieldCheck} label={t("header.verifyItem", "Verify")} to="/verify-item" />
        <Row icon={LifeBuoy} label={t("header.support", "Support")} to="/support" />
      </section>

      <section className="bento-card divide-y divide-border overflow-hidden">
        <Row icon={Languages} label={t("app.language", "Language")}><LanguageSwitcher /></Row>
        <Row icon={Moon} label={t("app.appearance", "Appearance")}><ThemeToggle /></Row>
      </section>

      <section className="bento-card divide-y divide-border overflow-hidden">
        <Row icon={FileText} label={t("footer.privacyPolicy", "Privacy Policy")} to="/privacy" />
        <Row icon={FileText} label={t("footer.termsOfService", "Terms of Service")} to="/terms" />
        {isAdmin ? (
          <Row icon={Shield} label={t("header.adminPanel", "Admin Panel")} to="/admin" />
        ) : (
          !user && <Row icon={Shield} label={t("header.adminLogin", "Admin Login")} to="/admin-login" />
        )}
      </section>

      {user && (
        <Button variant="outline" size="lg" onClick={handleSignOut} className="w-full border-0">
          <LogOut />
          {t("header.signOut", "Sign Out")}
        </Button>
      )}
    </main>
  );
};

export default Account;
