import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Check, MapPin, MessageCircle, Search, ShieldCheck, Smartphone } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import Rings from "@/components/landing/Rings";
import StartCard from "@/components/landing/StartCard";
import { reportLook, type ReportKind } from "@/components/reports/reportTypes";

const Index = () => {
  const { t } = useTranslation();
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

  // One sentence per line, whatever the language's full stop is.
  const headline = `${t("hero.titlePart1", "Report it. Track it.")} ${t("hero.titlePart2", "Get it back.")}`
    .match(/[^.。!؟]+[.。!؟]?/g)!
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  // Only show counts the registry really has.
  const stats = [
    { value: liveStats.totalReports, label: t("home.indexedCases", "Indexed Cases") },
    { value: liveStats.devices, label: t("submitReport.stolenDevice", "Stolen Device") },
    { value: liveStats.countries, label: t("home.countriesConnected", "Countries Connected") },
  ].filter((stat) => stat.value > 0);

  const categories: { id: ReportKind; label: string; description: string }[] = [
    { id: "device", label: t("submitReport.stolenDevice", "Stolen Device"), description: t("submitReport.stolenDeviceDesc", "Flag stolen phones, laptops, or tablets by IMEI or serial number.") },
    { id: "person", label: t("submitReport.missingPerson", "Missing Person"), description: t("submitReport.missingPersonDesc", "Report a missing loved one with photo & last seen details.") },
    { id: "vehicle", label: t("submitReport.stolenVehicle", "Stolen Vehicle"), description: t("submitReport.stolenVehicleDesc", "Register stolen cars or motorcycles using chassis/VIN details.") },
    { id: "pet", label: t("submitReport.missingPet", "Missing Pet"), description: t("submitReport.missingPetDesc", "Report a missing pet to help reunite with your beloved companion.") },
    { id: "account", label: t("submitReport.hackedAccount", "Scam Email / Accounts"), description: t("submitReport.hackedAccountDesc", "Flag suspected scam email addresses or social media accounts (vetted by our team).") },
    { id: "reputation", label: t("submitReport.businessReputation", "Business Reputation"), description: t("submitReport.businessReputationDesc", "Submit a vetted business experience report for an individual or company.") },
    { id: "household", label: t("submitReport.householdItems", "Household Items"), description: t("submitReport.householdItemsDesc", "Report stolen TVs, appliances, tools, or electronics with serial numbers.") },
    { id: "personal", label: t("submitReport.personalBelongings", "Personal Belongings"), description: t("submitReport.personalBelongingsDesc", "Report stolen jewelry, watches, bags, cameras, or high-value items.") },
  ];

  const steps = [
    { title: t("landing.step1", "Describe it"), text: t("landing.step1Text", "Add a photo, the serial number and where it was last seen.") },
    { title: t("landing.step2", "Get your code"), text: t("landing.step2Text", "Your report gets a tracking code you can look up at any time.") },
    { title: t("landing.step3", "Hear from finders"), text: t("landing.step3Text", "Anyone who finds a match can message you without showing who they are.") },
  ];

  return (
    <main className="flex-grow bg-lilac-soft">
      {/* Hero */}
      <section className="-mt-[76px] bg-lilac p-2 sm:p-3 dark:bg-plum">
        <div className="relative overflow-hidden rounded-[32px] bg-[#eeddff] text-ink sm:rounded-[44px]">
          <Rings className="absolute inset-0 h-full w-full" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-10 pt-32 sm:px-8 lg:min-h-[720px] lg:grid-cols-[1.15fr_1fr] lg:pb-16 lg:pt-36">
            <div>
              {liveStats.totalReports > 0 && (
                <p className="mb-7 inline-flex items-center gap-3 rounded-full bg-paper py-1.5 pe-5 ps-1.5 text-sm font-semibold">
                  <span className="flex" aria-hidden="true">
                    {(["device", "person", "vehicle"] as const).map((kind) => {
                      const { icon: Icon, tile } = reportLook[kind];
                      return (
                        <span key={kind} className={`${tile} -me-2 flex h-8 w-8 items-center justify-center rounded-full ring-2 ring-white last:me-0`}>
                          <Icon className="h-4 w-4" />
                        </span>
                      );
                    })}
                  </span>
                  {liveStats.totalReports.toLocaleString()} {t("landing.reportCount", "reports in the registry")}
                </p>
              )}
              <h1 className="text-[clamp(3.25rem,8.4vw,6.5rem)] font-extrabold leading-[0.9] tracking-[-0.05em] text-plum">
                {headline.map((sentence) => (
                  <span key={sentence} className="block">{sentence}</span>
                ))}
              </h1>
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink/80">
                {t("hero.subtitle", "Verify any phone IMEI, vehicle VIN, or account before you buy — or file a report and get an instant tracking code.")}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="surface-ink hover:bg-plum">
                  <Link to="/submit-report">{t("header.submitReport", "Submit Report")} <ArrowUpRight className="rtl:-scale-x-100" /></Link>
                </Button>
                <Button asChild size="lg" className="bg-paper text-ink hover:bg-lilac">
                  <Link to="/user-auth?tab=track">{t("home.trackExistingCase", "Track existing case")}</Link>
                </Button>
              </div>
            </div>

            <div className="relative w-full lg:max-w-[430px] lg:justify-self-end">
              <div className="tile-lime absolute -left-14 top-28 z-10 hidden -rotate-12 rounded-[22px] p-4 shadow-xl lg:block" aria-hidden="true">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <div className="surface-plum absolute -right-5 -top-8 z-10 hidden rotate-3 rounded-[22px] px-5 py-4 shadow-xl lg:block" aria-hidden="true">
                <p className="flex items-center gap-2 text-sm font-bold"><MessageCircle className="h-4 w-4" /> {t("landing.demoTip", "I think I have found this phone")}</p>
              </div>
              <div className="tile-peach absolute inset-0 rotate-[5deg] rounded-[36px]" aria-hidden="true" />
              <div className="relative"><StartCard /></div>
            </div>
          </div>
        </div>
      </section>

      {stats.length > 0 && (
        <section className="mx-auto grid max-w-6xl grid-cols-3 gap-2.5 px-5 pt-10 sm:gap-4 sm:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bento-card p-4 sm:p-6">
              <p className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">{stat.value.toLocaleString()}</p>
              <p className="mt-1 text-xs leading-tight text-muted-foreground sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </section>
      )}

      {/* Verify */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
        <div className="tile-lilac relative h-[420px] overflow-hidden rounded-[36px] sm:h-[480px]" aria-hidden="true">
          <div className="checker absolute inset-0" />
          <div className="surface-ink absolute left-1/2 top-12 h-[500px] w-[250px] -translate-x-1/2 rounded-[44px] p-3 shadow-2xl">
            <div className="h-full rounded-[34px] bg-paper p-5 text-ink">
              <div className="mx-auto h-5 w-20 rounded-full bg-ink" />
              <p className="mt-8 text-xs font-semibold text-ink/60">IMEI</p>
              <p className="mt-1 text-lg font-bold tabular-nums">3569 •••• 5678</p>
              <div className="tile-mint mt-5 rounded-2xl p-4">
                <ShieldCheck className="h-7 w-7" />
                <p className="mt-6 text-sm font-bold leading-snug">{t("landing.demoClear", "No reports match this phone")}</p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-10 left-4 -rotate-6 rounded-2xl bg-paper px-4 py-3 text-ink shadow-xl sm:left-8">
            <p className="flex items-center gap-2 text-sm font-bold"><Search className="h-4 w-4" /> {t("home.vehicleChip", "Vehicle VIN")}</p>
          </div>
          <div className="tile-yellow absolute right-4 top-24 rotate-6 rounded-2xl px-4 py-3 shadow-xl sm:right-8">
            <p className="text-sm font-bold">{t("home.accountChip", "Scam Account")}</p>
          </div>
        </div>
        <div className="max-w-lg">
          <h2 className="text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">{t("landing.verifyTitle", "Check it before you pay for it")}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {t("landing.verifyText", "Search phones, cars, household goods, accounts and businesses. If someone has reported it, you will see it here first.")}
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link to="/verify-item">{t("home.verifyNow", "Verify now")} <ArrowUpRight className="rtl:-scale-x-100" /></Link>
          </Button>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
            {t("landing.categoriesTitle", "Whatever went missing, there is a place to report it")}
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => {
              const { icon: Icon, tile } = reportLook[category.id];
              // Wide tiles close each four-column row: 2+1+1, 1+1+2, 2+2.
              const wide = [0, 5, 6, 7].includes(index);
              return (
                <Link
                  key={category.id}
                  to={`/submit-report/${category.id}`}
                  className={`${tile} group flex min-h-[220px] flex-col justify-between rounded-[28px] p-6 transition-transform duration-200 hover:-translate-y-1 ${
                    wide ? "lg:col-span-2" : ""
                  }`}
                >
                  <span className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-paper"><Icon className="h-5 w-5" /></span>
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span>
                    <span className="block text-xl font-bold tracking-tight">{category.label}</span>
                    <span className="mt-1.5 block max-w-xs text-sm leading-relaxed text-ink/75">{category.description}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How a report works */}
      <section className="mx-auto max-w-6xl px-3 py-20 sm:px-8 sm:py-28">
        <div className="tile-lilac grid gap-12 overflow-hidden rounded-[40px] p-7 sm:p-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">{t("landing.howTitle", "One report. One code to follow it.")}</h2>
            <ol className="mt-10 space-y-7">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="surface-ink flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold">{index + 1}</span>
                  <span>
                    <span className="block text-lg font-bold">{step.title}</span>
                    <span className="mt-1 block leading-relaxed text-ink/75">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative min-h-[380px]" aria-hidden="true">
            <div className="absolute inset-x-0 top-0 rotate-2 rounded-[28px] bg-paper p-5 shadow-xl sm:inset-x-8">
              <div className="flex items-center gap-3">
                <span className="tile-mint flex h-12 w-12 items-center justify-center rounded-2xl"><Smartphone className="h-5 w-5" /></span>
                <span>
                  <span className="block font-bold">{t("submitReport.stolenDevice", "Stolen Device")}</span>
                  <span className="block text-sm text-ink/60">{t("home.trackingChip", "Tracking Code")}: YC-•••-482</span>
                </span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-1.5">
                <span className="h-2 rounded-full bg-ink" /><span className="h-2 rounded-full bg-ink" /><span className="h-2 rounded-full bg-ink/15" />
              </div>
            </div>
            <div className="surface-plum absolute left-0 top-40 -rotate-3 rounded-[24px] p-5 shadow-xl sm:left-4">
              <p className="flex items-center gap-2 text-sm font-bold"><MessageCircle className="h-4 w-4" /> {t("landing.demoTip", "I think I have found this phone")}</p>
            </div>
            <div className="tile-yellow absolute bottom-4 right-0 rotate-3 rounded-[24px] p-5 shadow-xl sm:right-6">
              <p className="flex items-center gap-2 text-sm font-bold"><MapPin className="h-4 w-4" /> {t("landing.demoPlace", "Last seen: city centre")}</p>
              <p className="mt-3 flex items-center gap-2 text-sm"><Check className="h-4 w-4" /> {t("landing.demoShared", "Shared with the registry")}</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Index;
