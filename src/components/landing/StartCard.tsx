import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** Hero card: check something, or pick what to report. */
const StartCard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"verify" | "report">("verify");
  const [query, setQuery] = useState("");
  const [reportType, setReportType] = useState("device");

  const checks = [
    t("home.deviceChip", "Device IMEI"),
    t("home.vehicleChip", "Vehicle VIN"),
    t("home.accountChip", "Scam Account"),
  ];
  const checkTabs = ["items", "vehicles", "accounts"];
  const [checkIndex, setCheckIndex] = useState(0);

  const reports = [
    { id: "device", label: t("submitReport.stolenDevice", "Stolen Device") },
    { id: "vehicle", label: t("submitReport.stolenVehicle", "Stolen Vehicle") },
    { id: "person", label: t("submitReport.missingPerson", "Missing Person") },
    { id: "pet", label: t("submitReport.missingPet", "Missing Pet") },
    { id: "account", label: t("submitReport.hackedAccount", "Scam Account") },
  ];

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (mode === "report") {
      navigate(`/submit-report/${reportType}`);
      return;
    }
    const params = new URLSearchParams({ tab: checkTabs[checkIndex] });
    if (query.trim()) params.set("q", query.trim());
    navigate(`/verify-item?${params}`);
  };

  const row = (label: string, selected: boolean, onSelect: () => void) => (
    <button
      key={label}
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className="flex w-full items-center gap-3 border-b border-border py-3.5 text-start text-base font-semibold last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${
          selected ? "bg-lilac text-ink" : "bg-secondary text-transparent"
        }`}
      >
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
      {label}
    </button>
  );

  return (
    <form onSubmit={handleSubmit} className="w-full rounded-[32px] bg-card p-6 text-foreground shadow-2xl sm:p-7">
      <h2 className="text-2xl font-bold tracking-tight">{t("landing.cardTitle", "What do you need to do?")}</h2>

      <div className="mt-5 grid grid-cols-2 rounded-full bg-secondary p-1">
        {(["verify", "report"] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={mode === value}
            onClick={() => setMode(value)}
            className={`h-11 rounded-full text-sm font-bold transition-colors ${
              mode === value ? "bg-lilac text-ink" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {value === "verify" ? t("home.verify", "Verify") : t("home.report", "Report")}
          </button>
        ))}
      </div>

      <div role="radiogroup" className="mt-3">
        {mode === "verify"
          ? checks.map((label, index) => row(label, checkIndex === index, () => setCheckIndex(index)))
          : reports.map((item) => row(item.label, reportType === item.id, () => setReportType(item.id)))}
      </div>

      {mode === "verify" && (
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label={t("hero.searchPlaceholder", "Enter IMEI, serial number, VIN, or email...")}
          placeholder={t("hero.searchPlaceholder", "Enter IMEI, serial number, VIN, or email...")}
          className="mt-2 h-14 bg-secondary"
        />
      )}

      <Button type="submit" size="lg" className="mt-4 w-full">
        {mode === "verify" ? t("hero.verifyButton", "YaraCheck it") : t("submitReport.startReport", "Start report")}
        <ArrowUpRight className="rtl:-scale-x-100" />
      </Button>
    </form>
  );
};

export default StartCard;
