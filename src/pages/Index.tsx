import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import {
  Search,
  Smartphone,
  Car,
  Users,
  ShieldAlert,
  PawPrint,
  Home,
  ArrowRight,
  CheckCircle2,
  Heart,
  Clock,
  Sparkles,
  ShieldCheck,
  BellRing,
  Globe,
  ChevronRight,
} from "lucide-react";

const Index = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [quickQuery, setQuickQuery] = useState("");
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
        const [
          devicesRes,
          accountsRes,
          repRes,
          personsRes,
          vehiclesRes,
          countriesRes,
        ] = await Promise.all([
          supabase.from("devices").select("id", { count: "exact", head: true }),
          supabase
            .from("hacked_accounts")
            .select("id", { count: "exact", head: true }),
          supabase
            .from("business_reputation_reports")
            .select("id", { count: "exact", head: true }),
          supabase.from("persons").select("id", { count: "exact", head: true }),
          supabase.from("vehicles").select("id", { count: "exact", head: true }),
          supabase
            .from("countries")
            .select("id", { count: "exact", head: true }),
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

  const servicePills = [
    { label: t("submitReport.stolenDevice", "Stolen Devices"), dot: "bg-purple-500", to: "/submit-report/device" },
    { label: t("submitReport.stolenVehicle", "Stolen Vehicles"), dot: "bg-sky-500", to: "/submit-report/vehicle" },
    { label: t("submitReport.missingPerson", "Missing Persons"), dot: "bg-emerald-500", to: "/submit-report/person" },
    { label: t("submitReport.hackedAccount", "Scam Accounts"), dot: "bg-rose-500", to: "/submit-report/account" },
    { label: t("submitReport.missingPet", "Missing Pets"), dot: "bg-amber-500", to: "/submit-report/pet" },
    { label: t("submitReport.householdItems", "Household Items"), dot: "bg-cyan-500", to: "/submit-report/household" },
    { label: t("submitReport.businessReputation", "Business Reputation"), dot: "bg-pink-500", to: "/submit-report/reputation" },
  ];

  const stackedReportRows = [
    {
      name: t("submitReport.stolenDevice", "Stolen Device"),
      role: "IMEI · Serial · Laptop",
      path: "/submit-report/device",
      icon: Smartphone,
      bg: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
    },
    {
      name: t("submitReport.missingPet", "Missing Pet"),
      role: "Free community alert",
      path: "/submit-report/pet",
      icon: PawPrint,
      bg: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
      elevated: true,
    },
    {
      name: t("submitReport.hackedAccount", "Hacked Account"),
      role: "Email · Social · Scam ID",
      path: "/submit-report/account",
      icon: ShieldAlert,
      bg: "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300",
    },
  ];

  return (
    <main className="flex-grow bg-background text-foreground pb-20">
      {/* ===================================================================
          SECTION 1: PLAYFUL HERO (inspired by Reference Image 2)
          =================================================================== */}
      <section className="relative overflow-hidden pt-10 sm:pt-14 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="relative text-center max-w-3xl mx-auto py-4">
            {/* Floating colorful sticker badges around headline */}
            <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#BCE6FF] text-[#0B1220] shadow-sm absolute top-6 left-6 -rotate-12">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#FFB32C] text-[#0B1220] shadow-sm absolute top-8 right-8 rotate-12">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-[#FDE047] text-[#0B1220] shadow-sm absolute bottom-20 -left-4 -rotate-6">
              <PawPrint className="w-4 h-4" />
            </div>
            <div className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-[#7DF29A] text-[#0B1220] shadow-sm absolute bottom-20 -right-4 rotate-12">
              <CheckCircle2 className="w-4 h-4" />
            </div>

            {/* Top micro-eyebrow with red dot */}
            <div className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground mb-5">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span>
                {liveStats.countries > 0
                  ? `${liveStats.countries} ${t("home.countriesActive", "Countries Active")} · YaraCheck`
                  : "YaraCheck Global Safety Registry"}
              </span>
            </div>

            {/* Big centered headline with pink marker underline */}
            <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-tight leading-[1.08] text-foreground">
              {t("hero.titlePart1", "Report it. Track it.")}
              <br />
              <span className="relative inline-block mt-1">
                <span className="relative z-10">
                  {t("hero.titlePart2", "Get it back.")}
                </span>
                <svg
                  className="absolute left-0 -bottom-1.5 w-full h-3.5 text-[#F472B6] opacity-80"
                  viewBox="0 0 240 16"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 11C62 4 175 3 237 9"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 14C78 9 162 8 228 13"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 text-sm sm:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
              {t(
                "hero.subtitle",
                "Verify any phone IMEI, vehicle VIN, or account before you buy — or file a report and get an instant tracking code."
              )}
            </p>

            {/* Paired dark pill CTA + pink circular badge + subtle text link */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/submit-report"
                className="inline-flex items-center group"
              >
                <span className="px-6 py-3 rounded-full bg-[#111113] dark:bg-white text-white dark:text-[#111113] text-sm font-semibold shadow-md group-hover:opacity-90 transition-opacity">
                  {t("header.submitReport", "Submit Report")}
                </span>
                <span className="-ml-2 w-10 h-10 rounded-full bg-[#F3A8E8] text-[#111113] border-2 border-background flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                to="/verify-item"
                className="inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary transition-colors"
              >
                <span>{t("header.verifyItem", "Verify Item")}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Clean inline verification search pill */}
            <form
              onSubmit={handleQuickVerify}
              className="mt-8 max-w-xl mx-auto flex items-center gap-2 p-1.5 rounded-full bg-card border border-border shadow-sm focus-within:border-primary/60 transition-all"
            >
              <div className="flex items-center gap-2.5 flex-1 pl-4 pr-2">
                <Search className="w-4 h-4 text-muted-foreground shrink-0" />
                <input
                  type="text"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder={t(
                    "hero.searchPlaceholder",
                    "Enter IMEI, serial number, VIN, or email..."
                  )}
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none py-2"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#111113] dark:bg-white text-white dark:text-[#111113] text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity shrink-0"
              >
                {t("hero.verifyButton", "YaraCheck it")}
              </button>
            </form>
          </div>

          {/* 3-Column Colorful Showcase Cards (Lavender / Sky Blue / Sunny Yellow) */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-4">
            <Link
              to="/submit-report/device"
              className="md:col-span-3 rounded-[26px] bg-[#D5C0F7] dark:bg-gradient-to-br dark:from-purple-500/20 dark:to-[#14141C] dark:border dark:border-purple-400/25 p-6 flex flex-col justify-between min-h-[210px] group hover:-translate-y-1 transition-all"
            >
              <div className="w-11 h-11 rounded-2xl bg-white/80 dark:bg-purple-500/25 flex items-center justify-center text-[#111113] dark:text-purple-200">
                <Smartphone className="w-5 h-5" />
              </div>
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#111113]/60 dark:text-purple-300">
                  {liveStats.devices} {t("home.devicesIndexed", "indexed")}
                </p>
                <h3 className="text-xl font-bold text-[#111113] dark:text-white mt-1">
                  {t("submitReport.stolenDevice", "Stolen Devices")}
                </h3>
              </div>
            </Link>

            <Link
              to="/verify-item"
              className="md:col-span-6 rounded-[26px] bg-[#BCE0FD] dark:bg-gradient-to-br dark:from-sky-500/20 dark:to-[#14141C] dark:border dark:border-sky-400/25 p-6 sm:p-7 flex flex-col justify-between min-h-[210px] relative overflow-hidden group hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/85 dark:bg-sky-500/25 flex items-center justify-center text-[#111113] dark:text-sky-200">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="px-3.5 py-1 rounded-full bg-white/80 dark:bg-sky-500/20 dark:border dark:border-sky-400/30 text-xs font-semibold text-[#111113] dark:text-sky-200">
                  {liveStats.totalReports} {t("home.indexedCases", "Indexed Cases")}
                </span>
              </div>
              <div className="mt-6">
                <h3 className="text-2xl font-bold text-[#111113] dark:text-white">
                  {t("home.communityVerification", "Community Verification")}
                </h3>
                <p className="text-sm text-[#111113]/75 dark:text-slate-300 mt-1 max-w-md">
                  {t(
                    "home.trackingNotice",
                    "Every report generates a unique tracking code so finders can send anonymous tips safely."
                  )}
                </p>
              </div>
            </Link>

            <Link
              to="/submit-report/pet"
              className="md:col-span-3 rounded-[26px] bg-[#F7C948] dark:bg-gradient-to-br dark:from-amber-400/20 dark:to-[#14141C] dark:border dark:border-amber-400/25 p-6 flex flex-col justify-between min-h-[210px] group hover:-translate-y-1 transition-all"
            >
              <div className="w-11 h-11 rounded-2xl bg-white/80 dark:bg-amber-400/25 flex items-center justify-center text-[#111113] dark:text-amber-200">
                <PawPrint className="w-5 h-5" />
              </div>
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#111113]/65 dark:text-amber-300">
                  {t("home.freeBroadcast", "Free broadcast")}
                </p>
                <h3 className="text-xl font-bold text-[#111113] dark:text-white mt-1">
                  {t("submitReport.missingPet", "Missing Pets")}
                </h3>
              </div>
            </Link>
          </div>

          {/* Horizontal White Pill Tag Strip with Colored Dots */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {servicePills.map((pill) => (
              <Link
                key={pill.to}
                to={pill.to}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/80 text-xs sm:text-sm font-medium text-foreground shadow-xs hover:-translate-y-0.5 hover:border-primary/40 transition-all"
              >
                <span className={`w-2 h-2 rounded-full ${pill.dot}`} />
                <span>{pill.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 2: 3 BOLD COLOR-BLOCKED CARDS (Reference Image 1 — Top)
          =================================================================== */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight leading-tight text-foreground">
              SUPER{" "}
              <span className="text-[#6C4DF6] dark:text-[#9D85FF]">
                EASY TO VERIFY
              </span>
              <br />
              SAFETY FOR EVERYONE
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              {t(
                "home.selectCategory",
                "Select a category to verify before purchase or register a missing item in seconds."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Soft Lavender with concentric rings */}
            <Link
              to="/submit-report"
              className="relative overflow-hidden rounded-[26px] bg-[#CDB6F6] dark:bg-gradient-to-br dark:from-purple-500/20 dark:to-[#14141C] dark:border dark:border-purple-400/25 p-6 min-h-[235px] flex flex-col justify-between group hover:-translate-y-1 transition-all"
            >
              {/* Concentric rings graphic in top-right */}
              <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full border-[6px] border-[#5B3CE6]/70 dark:border-purple-400/25" />
              <div className="pointer-events-none absolute -top-5 -right-5 w-24 h-24 rounded-full border-[6px] border-[#5B3CE6]/70 dark:border-purple-400/25" />
              <div className="pointer-events-none absolute top-0 right-0 w-12 h-12 rounded-full border-[6px] border-[#5B3CE6]/70 dark:border-purple-400/25" />

              <div className="w-10 h-10 rounded-full bg-white/85 dark:bg-purple-500/25 flex items-center justify-center text-[#111113] dark:text-purple-200 shadow-xs">
                <Sparkles className="w-4 h-4" />
              </div>

              <div className="relative z-10 mt-10">
                <h3 className="text-lg font-bold text-[#111113] dark:text-white leading-snug">
                  Select Your
                  <br />
                  Category
                </h3>
                <p className="text-xs text-[#111113]/75 dark:text-slate-300 mt-2 leading-relaxed">
                  Devices, vehicles, missing persons, pets, scam accounts, and
                  business reputation in one registry.
                </p>
              </div>
            </Link>

            {/* Card 2: Rich Royal Purple with bold U-arch graphic */}
            <Link
              to="/verify-item"
              className="relative overflow-hidden rounded-[26px] bg-[#5A3AE8] dark:bg-gradient-to-br dark:from-indigo-500/30 dark:to-[#14141C] dark:border dark:border-indigo-400/30 p-6 min-h-[235px] flex flex-col justify-between text-white group hover:-translate-y-1 transition-all"
            >
              {/* Geometric U-arch top-right */}
              <div className="pointer-events-none absolute -top-6 right-5 w-24 h-24 rounded-b-full border-[14px] border-white/25 dark:border-indigo-400/20 border-t-0" />

              <div className="w-10 h-10 rounded-full bg-white/20 dark:bg-indigo-500/30 flex items-center justify-center text-white dark:text-indigo-200">
                <Clock className="w-4 h-4" />
              </div>

              <div className="relative z-10 mt-10">
                <h3 className="text-lg font-bold text-white leading-snug">
                  Results in
                  <br />
                  Under 2 Seconds
                </h3>
                <p className="text-xs text-white/80 dark:text-slate-300 mt-2 leading-relaxed">
                  No time wasted. Paste an IMEI, VIN, or email and instantly see
                  clean or flagged registry status.
                </p>
              </div>
            </Link>

            {/* Card 3: Warm Sunny Yellow with subtle checkerboard */}
            <Link
              to="/support"
              className="relative overflow-hidden rounded-[26px] bg-[#F8BF3C] dark:bg-gradient-to-br dark:from-amber-400/20 dark:to-[#14141C] dark:border dark:border-amber-400/25 p-6 min-h-[235px] flex flex-col justify-between group hover:-translate-y-1 transition-all"
            >
              {/* Subtle checkerboard pattern top-right */}
              <div className="pointer-events-none absolute top-0 right-0 grid grid-cols-3 w-24 h-24 opacity-20 dark:opacity-10">
                <div className="bg-[#C98500] dark:bg-amber-400" />
                <div />
                <div className="bg-[#C98500] dark:bg-amber-400" />
                <div />
                <div className="bg-[#C98500] dark:bg-amber-400" />
                <div />
                <div className="bg-[#C98500] dark:bg-amber-400" />
                <div />
                <div className="bg-[#C98500] dark:bg-amber-400" />
              </div>

              <div className="w-10 h-10 rounded-full bg-white/85 dark:bg-amber-400/25 flex items-center justify-center text-[#111113] dark:text-amber-200 shadow-xs">
                <Heart className="w-4 h-4 fill-current" />
              </div>

              <div className="relative z-10 mt-10">
                <h3 className="text-lg font-bold text-[#111113] dark:text-white leading-snug">
                  Full Support
                  <br />
                  24x7
                </h3>
                <p className="text-xs text-[#111113]/75 dark:text-slate-300 mt-2 leading-relaxed">
                  {t(
                    "home.helpLiveChat",
                    "We are always here to support you with live chat and case tracking."
                  )}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 3: COLOR-BLOCKED UI PREVIEW BENTO (Reference Image 1 — Bottom)
          =================================================================== */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-5">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight leading-tight text-foreground">
              WITH US,{" "}
              <span className="text-[#E86F4A] dark:text-[#FF8A65]">
                YOU STAY PROTECTED
              </span>
              <br />
              EVERYWHERE YOU GO
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Live community registry synced in real time across{" "}
              {liveStats.countries || 58}+ countries.
            </p>
          </div>

          {/* 2-Column Coral + Yellow Cards with tucked white UI previews */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Coral-Orange Card */}
            <div className="relative overflow-hidden rounded-[26px] bg-[#E86F4A] dark:bg-gradient-to-br dark:from-orange-500/20 dark:to-[#14141C] dark:border dark:border-orange-400/25 p-6 pb-0 text-white flex flex-col justify-between min-h-[300px]">
              <div className="max-w-xs space-y-2 pb-6">
                <h3 className="text-xl font-bold leading-snug">
                  Instant Flag
                  <br />
                  Notifications
                </h3>
                <p className="text-xs text-white/85 dark:text-slate-300 leading-relaxed">
                  Buyers and finders see active stolen or missing flags
                  immediately without guesswork.
                </p>
              </div>

              {/* Tucked floating preview card */}
              <div className="bg-card text-card-foreground rounded-t-2xl p-5 shadow-xl border border-border/60 grid grid-cols-2 gap-4">
                <div className="text-center space-y-2 border-r border-border pr-3">
                  <div className="w-10 h-10 rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center mx-auto">
                    <BellRing className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-bold text-foreground">
                    Active Flag
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {liveStats.accounts + liveStats.reputation} flagged live
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-bold text-foreground">
                    Verified Clear
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Safe to proceed
                  </p>
                </div>
              </div>
            </div>

            {/* Sunny Yellow Card */}
            <div className="relative overflow-hidden rounded-[26px] bg-[#F8C03B] dark:bg-gradient-to-br dark:from-amber-400/20 dark:to-[#14141C] dark:border dark:border-amber-400/25 p-6 pb-0 flex flex-col justify-between min-h-[300px]">
              <div className="max-w-xs space-y-2 pb-6">
                <h3 className="text-xl font-bold text-[#111113] dark:text-white leading-snug">
                  Live Registry
                  <br />
                  Dashboard
                </h3>
                <p className="text-xs text-[#111113]/75 dark:text-slate-300 leading-relaxed">
                  Track your submitted cases, receive anonymous tips, and manage
                  recovery status in real time.
                </p>
              </div>

              {/* Tucked floating mini dashboard */}
              <div className="bg-card text-card-foreground rounded-t-2xl p-4 shadow-xl border border-border/60 space-y-3">
                <div className="flex items-center gap-4 text-[11px] font-semibold text-muted-foreground border-b border-border pb-2">
                  <span className="text-foreground">Registry</span>
                  <span>Tracking</span>
                  <span>Countries</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-secondary p-3 space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      Indexed · {liveStats.totalReports}
                    </span>
                    <p className="text-xs font-bold text-foreground">
                      Stolen Devices & IDs
                    </p>
                  </div>
                  <div className="rounded-xl bg-secondary p-3 space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                      Active · {liveStats.countries || 58}
                    </span>
                    <p className="text-xs font-bold text-foreground">
                      Global Coverage
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Royal Blue Card with stacked floating rows */}
          <div className="relative overflow-hidden rounded-[26px] bg-[#4D7BF3] dark:bg-gradient-to-br dark:from-blue-500/25 dark:via-indigo-500/15 dark:to-[#14141C] dark:border dark:border-blue-400/30 p-6 sm:p-8 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Stacked white category cards on the left */}
            <div className="lg:col-span-7 space-y-3">
              {stackedReportRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.path}
                    className={`bg-card text-card-foreground rounded-2xl px-4 py-3 flex items-center justify-between gap-3 shadow-lg border border-border/50 transition-transform ${
                      row.elevated ? "sm:translate-x-5 scale-[1.02]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${row.bg}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-foreground truncate">
                          {row.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {row.role}
                        </p>
                      </div>
                    </div>
                    <Link
                      to={row.path}
                      className="px-4 py-1.5 rounded-full bg-[#3EC96A] hover:bg-[#34b35d] text-white text-xs font-semibold shrink-0 transition-colors"
                    >
                      {t("submitReport.startReport", "Report")}
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* Right copy */}
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-medium">
                <Globe className="w-3.5 h-3.5" />
                <span>{t("home.globalSafetyRegistry", "Global Safety Network")}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
                Report any item
                <br />
                in minutes
              </h3>
              <p className="text-sm text-white/85 leading-relaxed">
                File a stolen device, missing pet, vehicle, or scam account and
                receive an instant tracking code to share with your community.
              </p>
              <div className="pt-2">
                <Link
                  to="/submit-report"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#111113] text-sm font-semibold hover:bg-white/90 transition-colors shadow-md"
                >
                  <span>{t("home.viewAllReportTypes", "View all 8 report types")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 4: TAILORED SERVICES CARD (Reference Image 2 — Bottom)
          =================================================================== */}
      <section className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bento-card p-6 sm:p-10">
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground mb-3">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span>{t("footer.services", "Services we provide")}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Protection tailored for your{" "}
              <span className="relative inline-block">
                <span className="relative z-10">needs</span>
                <span className="absolute left-0 bottom-0.5 w-full h-2.5 bg-[#F472B6]/45 rounded-full -z-0" />
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: t("submitReport.stolenVehicle", "Vehicle Verification"),
                desc: t(
                  "submitReport.stolenVehicleDesc",
                  "Check any car or motorcycle chassis/VIN before buying or report a stolen vehicle."
                ),
                icon: Car,
                badge: "bg-[#FDE047] text-[#111113]",
                to: "/submit-report/vehicle",
                cta: t("submitReport.startReport", "Start report"),
              },
              {
                title: t("submitReport.householdItems", "Household & Personal"),
                desc: t(
                  "submitReport.householdItemsDesc",
                  "Register electronics, jewelry, watches, and serial-numbered valuables."
                ),
                icon: Home,
                badge: "bg-[#BCE6FF] text-[#111113]",
                to: "/submit-report/household",
                cta: t("submitReport.startReport", "Start report"),
              },
              {
                title: t("submitReport.missingPerson", "Missing Persons"),
                desc: t(
                  "submitReport.missingPersonDesc",
                  "Broadcast urgent community alerts with photo, last seen location, and anonymous tips."
                ),
                icon: Users,
                badge: "bg-[#FFB32C] text-[#111113]",
                to: "/submit-report/person",
                cta: t("submitReport.startReport", "Start report"),
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.to}
                  className="rounded-[22px] bg-secondary/75 border border-border/70 p-6 flex flex-col justify-between text-center gap-6"
                >
                  <div className="space-y-3">
                    <div
                      className={`w-11 h-11 rounded-full ${card.badge} flex items-center justify-center mx-auto shadow-xs`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-foreground">
                      {card.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                  <Link
                    to={card.to}
                    className="w-full py-2.5 rounded-full bg-[#111113] dark:bg-white text-white dark:text-[#111113] text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    {card.cta}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
