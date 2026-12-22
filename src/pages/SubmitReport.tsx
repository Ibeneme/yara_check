import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  User,
  Smartphone,
  Car,
  Shield,
  UserCheck,
  Heart,
  Home,
  Briefcase,
  ChevronDown,
  Plus,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const SubmitReport = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [openExpectations, setOpenExpectations] = useState<
    Record<string, boolean>
  >({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const toggleExpectation = (typeId: string) => {
    setOpenExpectations((prev) => ({
      ...prev,
      [typeId]: !prev[typeId],
    }));
  };

  const reportTypes = [
    {
      id: "person",
      title: t("submitReport.missingPerson", "Missing Person"),
      description: t(
        "submitReport.missingPersonDesc",
        "Report a missing loved one with photo & last seen details."
      ),
      icon: User,
      gradient: "from-violet-500 to-fuchsia-500",
      badgeClass: "bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/20",
      cost: "Free – $5.00*",
      expectation:
        "After reporting a missing person, you'll receive a unique tracking code to follow updates. Community members who recognize the person can share tips safely. Note: We collaborate with, and do not replace, law enforcement.",
    },
    {
      id: "device",
      title: t("submitReport.stolenDevice", "Stolen Device"),
      description: t(
        "submitReport.stolenDeviceDesc",
        "Flag stolen phones, laptops, or tablets by IMEI or serial number."
      ),
      icon: Smartphone,
      gradient: "from-orange-500 to-rose-500",
      badgeClass: "bg-orange-500/12 text-orange-700 dark:text-orange-300 border-orange-500/20",
      cost: "$1.50 – $5.00*",
      expectation:
        "Once you report a stolen device, you'll receive a tracking code and your IMEI/serial is immediately indexed for buyers and secondhand markets to verify.",
    },
    {
      id: "pet",
      title: t("submitReport.missingPet", "Missing Pet"),
      description: t(
        "submitReport.missingPetDesc",
        "Report a missing pet to help reunite with your beloved companion."
      ),
      icon: Heart,
      gradient: "from-pink-500 to-rose-500",
      badgeClass: "bg-pink-500/12 text-pink-700 dark:text-pink-300 border-pink-500/20",
      cost: "Free – $3.00*",
      expectation:
        "After reporting a missing pet, you'll get a tracking code so anyone who finds your pet can match it in our registry and contact you immediately.",
    },
    {
      id: "vehicle",
      title: t("submitReport.stolenVehicle", "Stolen Vehicle"),
      description: t(
        "submitReport.stolenVehicleDesc",
        "Register stolen cars or motorcycles using chassis/VIN details."
      ),
      icon: Car,
      gradient: "from-blue-500 to-indigo-600",
      badgeClass: "bg-blue-500/12 text-blue-700 dark:text-blue-300 border-blue-500/20",
      cost: "$3.00 – $6.40*",
      expectation:
        "Your vehicle's VIN/chassis is indexed globally so buyers, dealers, and recovery networks can verify and flag sightings.",
    },
    {
      id: "account",
      title: t("submitReport.hackedAccount", "Scam Email / Accounts"),
      description: t(
        "submitReport.hackedAccountDesc",
        "Flag suspected scam email addresses or social media accounts (vetted by our team)."
      ),
      icon: Shield,
      gradient: "from-emerald-500 to-teal-500",
      badgeClass: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/20",
      cost: "$4.00",
      expectation:
        "After flagging a suspected scam account, you'll receive a tracking code while our team vets the evidence before publishing.",
    },
    {
      id: "reputation",
      title: t("submitReport.businessReputation", "Business Reputation"),
      description: t(
        "submitReport.businessReputationDesc",
        "Submit a vetted business experience report for an individual or company."
      ),
      icon: UserCheck,
      gradient: "from-amber-400 to-orange-500",
      badgeClass: "bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/20",
      cost: "$4.00",
      expectation:
        "Anyone searching the reported individual or company can see vetted past ratings. Resolution is handled transparently with both parties.",
    },
    {
      id: "household",
      title: t("submitReport.householdItems", "Household Items"),
      description: t(
        "submitReport.householdItemsDesc",
        "Report stolen TVs, appliances, tools, or electronics with serial numbers."
      ),
      icon: Home,
      gradient: "from-cyan-500 to-sky-500",
      badgeClass: "bg-cyan-500/12 text-cyan-700 dark:text-cyan-300 border-cyan-500/20",
      cost: "$2.00 – $4.00*",
      expectation:
        "Indexed serial numbers allow secondhand shops and buyers to verify stolen household electronics before purchasing.",
    },
    {
      id: "personal",
      title: t("submitReport.personalBelongings", "Personal Belongings"),
      description: t(
        "submitReport.personalBelongingsDesc",
        "Report stolen jewelry, watches, bags, cameras, or high-value items."
      ),
      icon: Briefcase,
      gradient: "from-fuchsia-500 to-pink-500",
      badgeClass: "bg-fuchsia-500/12 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/20",
      cost: "$2.00 – $4.00*",
      expectation:
        "Receive a tracking code and searchable listing so finders or pawn shops can verify and return your belongings.",
    },
  ];

  return (
    <main className="flex-grow bg-background text-foreground py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Bento Banner */}
        <section className="bento-card overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-fuchsia-500 to-indigo-500" />
          <div className="p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/12 border border-emerald-500/20 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{t("submitReport.instantTrackingBadge", "Instant Tracking Code Issued")}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient">
                {t("submitReport.title", "Submit a Report")}
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {t(
                  "submitReport.subtitle",
                  "Choose a category below to register a missing person, stolen item, pet, or scam account in the global YaraCheck registry."
                )}
              </p>
            </div>
            <p className="text-xs text-muted-foreground shrink-0">
              {t("submitReport.regionalPricingNote", "*Regional pricing applies based on country")}
            </p>
          </div>
        </section>

        {/* Bento Grid of Report Categories */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reportTypes.map((type) => {
            const Icon = type.icon;
            const isOpen = !!openExpectations[type.id];

            return (
              <div
                key={type.id}
                className="bento-card-hover p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${type.gradient} text-white flex items-center justify-center shadow-md`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full border text-xs font-semibold ${type.badgeClass}`}
                    >
                      {type.cost}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-base font-semibold tracking-tight text-foreground">
                      {type.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 leading-relaxed">
                      {type.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Collapsible
                    open={isOpen}
                    onOpenChange={() => toggleExpectation(type.id)}
                  >
                    <CollapsibleTrigger className="flex items-center justify-between w-full text-xs font-medium text-[#007AFF] dark:text-[#3B9EFF] hover:underline py-1">
                      <span>{t("submitReport.whatToExpect", "What to expect")}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pt-2">
                      <div className="bento-well p-3 text-xs text-muted-foreground leading-relaxed">
                        {type.expectation}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  <div className="bento-divider pt-3">
                    <Button
                      onClick={() => navigate(`/submit-report/${type.id}`)}
                      className={`w-full rounded-full h-10 text-xs sm:text-sm justify-between px-5 bg-gradient-to-r ${type.gradient} hover:opacity-95 text-white border-0 shadow-sm`}
                    >
                      <span>{t("submitReport.startReport", "Start report")}</span>
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
};

export default SubmitReport;
