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
      cost: "$2.00 – $4.00*",
      expectation:
        "Receive a tracking code and searchable listing so finders or pawn shops can verify and return your belongings.",
    },
  ];

  return (
    <main className="flex-grow bg-background text-foreground py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Bento Banner */}
        <section className="bento-card p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-xs font-medium text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{t("submitReport.instantTrackingBadge", "Instant Tracking Code Issued")}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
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
                    <div className="w-11 h-11 rounded-2xl bg-secondary border border-border/60 flex items-center justify-center text-foreground">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-secondary text-xs font-medium text-muted-foreground">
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
                      className="w-full rounded-full h-10 text-xs sm:text-sm justify-between px-5"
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
