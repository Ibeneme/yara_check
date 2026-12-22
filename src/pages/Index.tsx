import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import yaraimage from "../../public/yara.png";
import {
  Search,
  Smartphone,
  Car,
  Users,
  ShieldAlert,
  PawPrint,
  Home,
  Plus,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Globe,
  FileSearch,
  Sparkles,
} from "lucide-react";

const Index = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [quickQuery, setQuickQuery] = useState("");
  const [activeSegment, setActiveSegment] = useState<"verify" | "report">("verify");
  const [liveStats, setLiveStats] = useState({
    devices: 0,
    accounts: 0,
    reputation: 0,
    countries: 0,
    totalReports: 0,
  });

  useEffect(() => {
    const fetchLiveCounts = async () => {
      try {
        const [devicesRes, accountsRes, repRes, personsRes, vehiclesRes, countriesRes] =
          await Promise.all([
            supabase.from("devices").select("id", { count: "exact", head: true }),
            supabase.from("hacked_accounts").select("id", { count: "exact", head: true }),
            supabase
              .from("business_reputation_reports")
              .select("id", { count: "exact", head: true }),
            supabase.from("persons").select("id", { count: "exact", head: true }),
            supabase.from("vehicles").select("id", { count: "exact", head: true }),
            supabase.from("countries").select("id", { count: "exact", head: true }),
          ]);

        const devices = devicesRes.count ?? 0;
        const accounts = accountsRes.count ?? 0;
        const reputation = repRes.count ?? 0;
        const persons = personsRes.count ?? 0;
        const vehicles = vehiclesRes.count ?? 0;
        const countries = countriesRes.count ?? 0;

        setLiveStats({
          devices,
          accounts,
          reputation,
          countries,
          totalReports: devices + accounts + reputation + persons + vehicles,
        });
      } catch (err) {
        console.error("Failed to fetch live counts:", err);
      }
    };

    fetchLiveCounts();
  }, []);

  const handleQuickVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    if (trimmed) {
      navigate(`/verify-item?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/verify-item");
    }
  };

  const today = new Date();
  const locale = (i18n.language || "en").split("-")[0];
  const weekday = today.toLocaleDateString(locale, { weekday: "long" });
  const monthDay = today.toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
  });

  const reportCategories = [
    {
      title: t("submitReport.stolenDevice", "Stolen Device"),
      subtitle: t("submitReport.stolenDeviceDesc", "Phones, laptops, tablets by IMEI or serial"),
      path: "/submit-report/device",
      icon: Smartphone,
    },
    {
      title: t("submitReport.stolenVehicle", "Stolen Vehicle"),
      subtitle: t("submitReport.stolenVehicleDesc", "Cars, motorcycles & fleets by chassis/VIN"),
      path: "/submit-report/vehicle",
      icon: Car,
    },
    {
      title: t("submitReport.missingPerson", "Missing Person"),
      subtitle: t("submitReport.missingPersonDesc", "Community alerts with photo & last seen"),
      path: "/submit-report/person",
      icon: Users,
    },
    {
      title: t("submitReport.hackedAccount", "Hacked or Scam Account"),
      subtitle: t("submitReport.hackedAccountDesc", "Social, email & payment handles"),
      path: "/submit-report/account",
      icon: ShieldAlert,
    },
    {
      title: t("submitReport.missingPet", "Missing Pet"),
      subtitle: t("submitReport.missingPetDesc", "Free urgent lost pet listing"),
      path: "/submit-report/pet",
      icon: PawPrint,
    },
  ];

  return (
    <main className="flex-grow bg-background text-foreground py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* ROW 1: HERO SEARCH BENTO (8 cols) + LIVE OVERVIEW BENTO (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Primary Verification Bento Card */}
          <section className="lg:col-span-8 bento-card p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-xs font-medium text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>
                    {liveStats.countries > 0
                      ? `${liveStats.countries} ${t("home.countriesActive", "Countries Active")}`
                      : t("home.globalRegistryActive", "Global Registry Active")}
                  </span>
                </div>
                <Link
                  to="/my-reports"
                  className="text-xs font-medium text-[#007AFF] dark:text-[#3B9EFF] hover:underline"
                >
                  {t("home.trackExistingCase", "Track existing case")}
                </Link>
              </div>

              <div className="space-y-2.5 pt-1">
                <h1 className="text-3xl sm:text-4xl md:text-[44px] font-semibold tracking-tight leading-[1.08] text-foreground">
                  {t("hero.titlePart1", "Report it. Track it.")}{" "}
                  <span className="text-muted-foreground">
                    {t("hero.titlePart2", "Get it back.")}
                  </span>
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
                  {t(
                    "hero.subtitle",
                    "Verify any phone IMEI, vehicle VIN, or account before you buy — or file a report and get an instant tracking code."
                  )}
                </p>
              </div>
            </div>

            <form onSubmit={handleQuickVerify} className="space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2 rounded-[20px] bg-secondary/90 border border-border/60 focus-within:bg-card focus-within:border-ring/50 transition-all">
                <div className="flex items-center gap-2.5 flex-1 px-3 py-1.5">
                  <Search className="w-4 h-4 text-muted-foreground shrink-0" />
                  <input
                    type="text"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder={t(
                      "hero.searchPlaceholder",
                      "Enter IMEI, serial number, VIN, or email..."
                    )}
                    className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="rounded-full px-6 h-10 text-xs sm:text-sm font-medium shrink-0 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {t("hero.verifyButton", "YaraCheck it")}
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { label: t("home.deviceChip", "Device IMEI"), to: "/verify-item" },
                    { label: t("home.vehicleChip", "Vehicle VIN"), to: "/verify-item" },
                    { label: t("home.accountChip", "Scam Account"), to: "/verify-item" },
                    { label: t("home.trackingChip", "Tracking Code"), to: "/my-reports" },
                  ].map((chip) => (
                    <Link
                      key={chip.label}
                      to={chip.to}
                      className="px-3 py-1 rounded-full bg-secondary hover:bg-accent text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {chip.label}
                    </Link>
                  ))}
                </div>
                <span className="text-[11px] text-muted-foreground">
                  {t("hero.searchSubtext", "Clean · Flagged · Stolen in <2s")}
                </span>
              </div>
            </form>
          </section>

          {/* Right Bento Card */}
          <aside className="lg:col-span-4 bento-card p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  {t("home.quickActions", "Quick Actions")}
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">{monthDay}</p>
              </div>

              <div className="grid grid-cols-2 p-1 rounded-2xl bg-secondary border border-border/50">
                <button
                  type="button"
                  onClick={() => setActiveSegment("verify")}
                  className={`py-1.5 text-xs font-medium rounded-xl transition-all ${
                    activeSegment === "verify"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t("home.verify", "Verify")}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSegment("report")}
                  className={`py-1.5 text-xs font-medium rounded-xl transition-all ${
                    activeSegment === "report"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t("home.report", "Report")}
                </button>
              </div>

              {activeSegment === "verify" ? (
                <div className="space-y-3 pt-1">
                  <Link
                    to="/verify-item"
                    className="block p-3 rounded-2xl hover:bg-secondary/70 transition-colors"
                  >
                    <p className="text-sm font-medium text-foreground">
                      {t("home.checkDeviceImei", "Check Device IMEI")}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {liveStats.devices} {t("home.devicesIndexed", "reported device(s) indexed")}
                    </p>
                  </Link>
                  <div className="bento-divider" />
                  <Link
                    to="/verify-item"
                    className="block p-3 rounded-2xl hover:bg-secondary/70 transition-colors"
                  >
                    <p className="text-sm font-medium text-foreground">
                      {t("home.checkAccountRep", "Check Account & Reputation")}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {liveStats.accounts + liveStats.reputation}{" "}
                      {t("home.flaggedRecords", "flagged record(s)")}
                    </p>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3 pt-1">
                  <Link
                    to="/submit-report/device"
                    className="block p-3 rounded-2xl hover:bg-secondary/70 transition-colors"
                  >
                    <p className="text-sm font-medium text-foreground">
                      {t("home.fileStolenDevice", "File Stolen Device")}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {t("home.instantImeiAlert", "Instant global IMEI alert")}
                    </p>
                  </Link>
                  <div className="bento-divider" />
                  <Link
                    to="/submit-report/pet"
                    className="block p-3 rounded-2xl hover:bg-secondary/70 transition-colors"
                  >
                    <p className="text-sm font-medium text-foreground">
                      {t("home.reportMissingPet", "Report Missing Pet")}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {t("home.freeBroadcast", "Free community broadcast")}
                    </p>
                  </Link>
                </div>
              )}
            </div>

            <Link
              to={activeSegment === "verify" ? "/verify-item" : "/submit-report"}
              className="inline-flex items-center justify-between px-4 py-2.5 rounded-2xl bg-secondary hover:bg-accent text-xs font-medium text-foreground transition-colors"
            >
              <span>
                {activeSegment === "verify"
                  ? t("home.openFullVerifier", "Open full verifier")
                  : t("home.viewAllReportTypes", "View all 8 report types")}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </aside>
        </div>

        {/* ROW 2: THREE COMPACT BENTO TILES */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-4 bento-card p-6 flex flex-col items-center justify-center text-center gap-4">
            <div className="grid grid-cols-2 gap-2">
              {[Smartphone, Car, Users, ShieldAlert].map((Icon, idx) => (
                <div
                  key={idx}
                  className="w-11 h-11 rounded-full bg-secondary border border-border/60 flex items-center justify-center text-foreground"
                >
                  <Icon className="w-4 h-4" />
                </div>
              ))}
            </div>
            <div>
              <p className="text-base font-semibold text-foreground">
                {liveStats.totalReports} {t("home.indexedCases", "Indexed Cases")}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {t("home.acrossRegistries", "Across 7+ verification registries")}
              </p>
            </div>
          </div>

          <div className="md:col-span-5 bento-card p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("home.welcome", "Welcome to YaraCheck")}
                </p>
                <h3 className="text-base font-semibold text-foreground mt-0.5">
                  {t("home.communityVerification", "Community Verification")}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-secondary border border-border/60 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-foreground" />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">
                {t("home.liveSync", "Live Supabase Sync")}
              </span>
              <Link
                to="/verify-item"
                className="font-medium text-[#007AFF] dark:text-[#3B9EFF] hover:underline"
              >
                {t("home.verifyNow", "Verify now")}
              </Link>
            </div>

            <div className="bento-well p-3.5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                <FileSearch className="w-3.5 h-3.5" />
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t(
                  "home.trackingNotice",
                  "Every report generates a unique tracking code so finders can send anonymous tips safely."
                )}
              </p>
            </div>
          </div>

          <div className="md:col-span-3 bento-card p-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs text-muted-foreground capitalize">{weekday}</p>
              <p className="text-3xl font-semibold tracking-tight text-foreground mt-1">
                {monthDay}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">
                  {t("home.registryOnline", "Registry Online")}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {t("home.realtimeDbActive", "Real-time DB active")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 3: BOTTOM BENTO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <section className="lg:col-span-6 bento-card p-6 flex flex-col justify-between relative">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight text-foreground">
                    {t("submitReport.title", "Submit a Report")}
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {t("home.selectCategory", "Select a category to register a case")}
                  </p>
                </div>
                <Link
                  to="/submit-report"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary hover:bg-accent text-xs font-medium text-foreground transition-colors"
                >
                  <span>{t("home.allTypes", "All types")}</span>
                  <Plus className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="bento-divider" />

              <div className="flex items-center justify-between py-3 text-xs">
                <span className="font-medium text-foreground">
                  {t("home.categories", "Categories")}
                </span>
                <span className="text-muted-foreground">
                  {reportCategories.length} {t("home.featured", "featured")}
                </span>
              </div>

              <div className="divide-y divide-border/60">
                {reportCategories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <Link
                      key={cat.path}
                      to={cat.path}
                      className="flex items-center justify-between gap-3 py-3 group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-secondary border border-border/60 flex items-center justify-center text-foreground shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {cat.title}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {cat.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="bento-icon-btn shrink-0 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Plus className="w-3.5 h-3.5" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="pt-5 flex justify-center">
              <Button
                asChild
                className="rounded-full px-7 h-10 shadow-md text-xs sm:text-sm"
              >
                <Link to="/submit-report">
                  <span>{t("hero.primaryCta", "Submit a report urgently")}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </section>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="bento-card p-6 space-y-5">
              <div className="bento-well p-4 space-y-2.5">
                <div className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                  <Globe className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span>
                    {t("home.globalSafetyRegistry", "Global Stolen Asset & Safety Registry")}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 ml-0.5" />
                  <span>
                    {liveStats.countries > 0
                      ? `${liveStats.countries} ${t("home.countriesConnected", "Countries Connected")}`
                      : t("home.globalRegistryActive", "Global Registry Active")}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-muted-foreground">
                  {t("home.quickAccess", "Quick Access")}
                </p>
                <div className="flex items-center justify-between gap-3">
                  <Link
                    to="/submit-report/household"
                    className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
                  >
                    <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center">
                      <Home className="w-4 h-4 text-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {t("home.householdPersonal", "Household & Personal")}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t("home.householdPersonalDesc", "Electronics, jewelry & valuables")}
                      </p>
                    </div>
                  </Link>
                  <Link
                    to="/submit-report/household"
                    className="bento-icon-btn"
                    aria-label="Report household item"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
              <Link
                to="/support"
                className="bento-card-hover p-6 flex flex-col items-center justify-center text-center gap-3"
              >
                <span className="text-[11px] font-medium text-muted-foreground self-start">
                  {t("home.liveAssistance", "Live Assistance")}
                </span>
                <div className="w-12 h-12 rounded-full bg-secondary border border-border/60 flex items-center justify-center text-foreground">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {t("home.contactSupport", "Contact Support")}
                  </p>
                  <p className="text-xs text-[#007AFF] dark:text-[#3B9EFF] mt-0.5">
                    {t("home.helpLiveChat", "24/7 help & live chat")}
                  </p>
                </div>
              </Link>

              <Link
                to="/verify-item"
                className="bento-card-hover p-6 flex flex-col items-center justify-center text-center gap-3"
              >
                <img
                  src={yaraimage}
                  alt="YaraCheck"
                  className="w-10 h-10 object-contain"
                />
                <span className="text-lg font-semibold tracking-tight text-foreground">
                  YaraCheck
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Index;
