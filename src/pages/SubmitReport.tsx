import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Plus } from "lucide-react";
import { reportLook, type ReportKind } from "@/components/reports/reportTypes";
import { useTranslation } from "react-i18next";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const SubmitReport = () => {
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
      cost: "$2.00 – $4.00*",
      expectation:
        "Receive a tracking code and searchable listing so finders or pawn shops can verify and return your belongings.",
    },
  ];

  return (
    <main className="app-page">
      <div className="mx-auto max-w-xl pb-10 pt-4 text-center">
        <h1 className="app-title">{t("submitReport.title", "Submit a Report")}</h1>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {t(
            "submitReport.subtitle",
            "Choose a category below to register a missing person, stolen item, pet, or scam account in the global YaraCheck registry."
          )}
        </p>
      </div>

      <section className="grid grid-cols-2 items-start gap-x-4 gap-y-9 lg:grid-cols-4 lg:gap-x-5">
        {reportTypes.map((type) => {
          const { icon: Icon, tile } = reportLook[type.id as ReportKind];
          const isOpen = !!openExpectations[type.id];

          return (
            <article key={type.id}>
              <Link
                to={`/submit-report/${type.id}`}
                className="group block rounded-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {/* Folder with cards peeking out of the pocket */}
                <span className="relative block h-44 sm:h-52" aria-hidden="true">
                  <span className={`${tile} absolute inset-0 rounded-[28px] brightness-90`} />
                  <span className="absolute left-[10%] top-5 h-28 w-[46%] -rotate-6 rounded-2xl bg-paper p-3 shadow-lg transition-transform duration-300 group-hover:-translate-y-2">
                    <span className="block h-2 w-3/4 rounded-full bg-ink/15" />
                    <span className="mt-2 block h-2 w-1/2 rounded-full bg-ink/15" />
                  </span>
                  <span className="surface-plum absolute right-[10%] top-4 flex h-28 w-[46%] rotate-6 justify-center rounded-2xl pt-4 shadow-lg transition-transform duration-300 group-hover:-translate-y-3">
                    <Icon className="h-7 w-7" />
                  </span>
                  <span className={`${tile} absolute inset-x-0 bottom-0 flex h-[52%] items-center justify-center rounded-[28px] rounded-tl-none shadow-[0_-6px_20px_-8px_rgb(30_16_41/0.35)]`}>
                    <Plus className="h-9 w-9 transition-transform duration-300 group-hover:rotate-90" />
                  </span>
                </span>
                <span className="mt-4 block text-center text-lg font-bold leading-tight tracking-tight">{type.title}</span>
                <span className="mt-1 block text-center text-sm font-semibold text-accent-foreground">{type.cost}</span>
                <span className="mt-1.5 hidden text-center text-sm leading-relaxed text-muted-foreground sm:block">{type.description}</span>
              </Link>
              <Collapsible open={isOpen} onOpenChange={() => toggleExpectation(type.id)}>
                <CollapsibleTrigger className="mx-auto mt-2 flex min-h-[40px] items-center gap-1 rounded-full px-3 text-sm font-semibold text-foreground/70 hover:text-foreground">
                  {t("submitReport.whatToExpect", "What to expect")}
                  <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </CollapsibleTrigger>
                <CollapsibleContent className="bento-card mt-1 p-4 text-sm leading-relaxed text-muted-foreground">
                  {type.expectation}
                </CollapsibleContent>
              </Collapsible>
            </article>
          );
        })}
      </section>

      <p className="mt-10 text-center text-sm text-muted-foreground">
        {t("submitReport.regionalPricingNote", "*Regional pricing applies based on country")}
      </p>
    </main>
  );
};

export default SubmitReport;
