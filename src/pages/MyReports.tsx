import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Camera,
  Car,
  LifeBuoy,
  Loader2,
  PackageSearch,
  PawPrint,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { reportLook, type ReportKind } from "@/components/reports/reportTypes";
import { useAuth } from "@/contexts/AuthContext";
import {
  getAllReportsFromSupabase,
  searchReportsInSupabase,
} from "@/utils/supabaseStorage";
import type { Report } from "@/utils/storage";

const MyReports = () => {
  const { t } = useTranslation();
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const { user } = useAuth();
  const [filter, setFilter] = useState<"all" | ReportKind>("all");
  const [modalImage, setModalImage] = useState<string | null>(null);

  // Fetch all reports on initial load
  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true);
      const data = await getAllReportsFromSupabase();
      setReports(data);
      setLoading(false);
    };

    fetchReports();
  }, []);

  // Handle live search input change
  const handleSearchChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    setLoading(true);
    if (query.trim() === "") {
      const data = await getAllReportsFromSupabase();
      setReports(data);
    } else {
      const results = await searchReportsInSupabase(query);
      setReports(results);
    }
    setLoading(false);
  };

  const kindOf = (report: Report): ReportKind =>
    "chassis" in report ? "vehicle" : "imei" in report ? "device" : "person";

  const nameOf = (report: Report) =>
    "name" in report ? report.name : `${report.brand} ${report.model}`;

  const shown = filter === "all" ? reports : reports.filter((report) => kindOf(report) === filter);
  const foundCount = reports.filter((report) => report.status === "found").length;

  const quickActions = [
    { to: "/verify-item", label: t("home.verify", "Verify"), icon: ShieldCheck },
    { to: "/submit-report", label: t("home.report", "Report"), icon: Plus },
    { to: "/verify-item?tab=photo", label: t("verification.photoSearch", "Photo Search"), icon: Camera },
    { to: "/support", label: t("header.support", "Support"), icon: LifeBuoy },
  ];

  const filters: { value: "all" | ReportKind; label: string }[] = [
    { value: "all", label: t("myReports.allReports", "All Reports") },
    { value: "person", label: t("myReports.persons", "Persons") },
    { value: "device", label: t("myReports.devices", "Devices") },
    { value: "vehicle", label: t("myReports.vehicles", "Vehicles") },
  ];

  const statusTile = (status: Report["status"]) =>
    status === "found" ? "tile-mint" : status === "verified" ? "tile-lavender" : "tile-yellow";

  return (
    <div>
      <main className="app-page">
        <div className="mx-auto max-w-2xl">
          {/* Summary */}
          <div className="pb-7 pt-3 text-center">
            <h1 className="text-sm font-semibold text-muted-foreground">{t("header.myReports", "My Reports")}</h1>
            <p className="mt-1 text-7xl font-bold leading-none tracking-[-0.04em] tabular-nums">
              {loading && reports.length === 0 ? <span className="text-muted-foreground/40">–</span> : reports.length}
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2 rounded-[32px] bg-secondary p-2">
            {quickActions.map((action) => (
              <Link
                key={action.to}
                to={action.to}
                className="flex min-h-[104px] flex-col items-center justify-center gap-3 rounded-[24px] bg-card px-1 text-center text-xs font-semibold leading-tight transition-colors hover:bg-accent sm:text-sm"
              >
                <action.icon className="h-5 w-5" />
                {action.label}
              </Link>
            ))}
          </div>

          {/* How many have been found, from the reports themselves */}
          {reports.length > 0 && !searchQuery && (
            <div className="relative mt-5 pb-3">
              <div className="absolute inset-x-6 bottom-0 h-16 rounded-[28px] bg-[#c9441a]" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[28px] bg-[#ff7a45] p-6 text-ink">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xl font-bold tracking-tight">{t("app.foundTitle", "Found so far")}</p>
                    <p className="mt-0.5 text-sm">{foundCount} / {reports.length}</p>
                  </div>
                  <PackageSearch className="h-12 w-12 -rotate-6" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="mt-5 flex gap-1.5" aria-hidden="true">
                  {Array.from({ length: Math.min(reports.length, 12) }, (_, index) => (
                    <span
                      key={index}
                      className={`h-2.5 flex-1 rounded-full ${
                        index < Math.round((foundCount / reports.length) * Math.min(reports.length, 12)) ? "bg-ink" : "bg-ink/20"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* List */}
          <section className="bento-card mt-5 p-4 sm:p-6">
            <label className="flex h-14 items-center gap-3 rounded-full bg-secondary px-5 focus-within:ring-2 focus-within:ring-ring">
              <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
              <input
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                aria-label={t("myReports.searchPlaceholder", "Search reports...")}
                placeholder={t("myReports.searchPlaceholder", "Search by ID, name, brand, model, chassis, or IMEI...")}
                className="w-full min-w-0 bg-transparent placeholder:text-muted-foreground focus:outline-none"
              />
              {loading && <Loader2 className="h-5 w-5 shrink-0 animate-spin" />}
            </label>

            {reports.length > 0 && (
              <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4">
                {filters.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={filter === item.value}
                    onClick={() => setFilter(item.value)}
                    className={`h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
                      filter === item.value ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-accent"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            {loading && reports.length === 0 ? (
              <p className="py-16 text-center text-muted-foreground">{t("myReports.loadingReports", "Loading your reports...")}</p>
            ) : shown.length === 0 ? (
              <div className="flex flex-col items-center px-4 pb-8 pt-12 text-center">
                <div className="relative h-36 w-56" aria-hidden="true">
                  <span className="tile-pink absolute left-2 top-4 flex h-28 w-24 -rotate-12 items-center justify-center rounded-3xl"><PawPrint className="h-8 w-8" /></span>
                  <span className="tile-sky absolute right-2 top-4 flex h-28 w-24 rotate-12 items-center justify-center rounded-3xl"><Car className="h-8 w-8" /></span>
                  <span className="tile-mint absolute left-1/2 top-0 flex h-32 w-28 -translate-x-1/2 items-center justify-center rounded-3xl shadow-xl"><Smartphone className="h-9 w-9" /></span>
                </div>
                <h2 className="mt-6 text-2xl font-bold tracking-tight">{t("myReports.noReportsFound", "No reports found.")}</h2>
                {!searchQuery && (
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    <Button asChild size="lg">
                      <Link to="/submit-report">{t("myReports.submitFirstReport", "Submit your first report")}</Link>
                    </Button>
                    {!user && (
                      <Button asChild size="lg" variant="secondary">
                        <Link to="/user-auth?tab=track">{t("home.trackExistingCase", "Track existing case")}</Link>
                      </Button>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <ul className="mt-3 divide-y divide-border">
                {shown.map((report) => {
                  const { icon: Icon, tile } = reportLook[kindOf(report)];
                  return (
                    <li key={report.id} className="flex items-center gap-4 py-4">
                      {report.photoUrl ? (
                        <button type="button" onClick={() => setModalImage(report.photoUrl!)} aria-label={t("app.openPhoto", "Open photo")} className="shrink-0 cursor-zoom-in">
                          <img src={report.photoUrl} alt="" className="h-14 w-14 rounded-2xl object-cover" />
                        </button>
                      ) : (
                        <span className={`${tile} flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl`}><Icon className="h-6 w-6" /></span>
                      )}
                      <button type="button" onClick={() => setSelectedReport(report)} className="flex min-w-0 flex-1 items-center gap-3 rounded-xl text-start">
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-base font-bold">{nameOf(report)}</span>
                          <span className="mt-0.5 block truncate text-sm text-muted-foreground">
                            {new Date(report.reportDate).toLocaleDateString()} · {report.location}
                          </span>
                        </span>
                        <span className={`${statusTile(report.status)} rounded-full px-3 py-1 text-xs font-bold capitalize`}>{report.status}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </main>

      {/* DETAILS MODAL */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-xl rounded-[32px] p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setSelectedReport(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-background hover:bg-primary/10 transition-colors text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-6">
              <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs font-bold">
                {selectedReport.id}
              </span>
              <span
                className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${statusTile(selectedReport.status)}`}
              >
                {selectedReport.status}
              </span>
            </div>

            <h2 className="text-2xl font-semibold mb-4">
              {"name" in selectedReport
                ? selectedReport.name
                : `${selectedReport.brand} ${selectedReport.model}`}
            </h2>

            {/* Photo Preview if available */}
            {selectedReport.photoUrl && (
              <div
                className="mb-6 rounded-2xl overflow-hidden border border-border max-h-60 bg-black/5 flex justify-center cursor-zoom-in"
                onClick={() => setModalImage(selectedReport.photoUrl!)}
              >
                <img
                  src={selectedReport.photoUrl}
                  alt="Report Evidence"
                  className="w-full h-full object-contain max-h-60 hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}

            {/* Details Grid */}
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4 bg-secondary p-4 rounded-2xl">
                <div>
                  <span className="block text-xs text-muted-foreground font-medium">
                    Location
                  </span>
                  <span className="font-semibold text-foreground">
                    {selectedReport.location}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-muted-foreground font-medium">
                    Report Date
                  </span>
                  <span className="font-semibold text-foreground">
                    {new Date(selectedReport.reportDate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Specific Properties based on Type */}
              {"age" in selectedReport && (
                <div className="grid grid-cols-2 gap-4 px-2">
                  <div>
                    <span className="text-xs text-muted-foreground">Age:</span>{" "}
                    <span className="font-medium">{selectedReport.age}</span>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Gender:</span>{" "}
                    <span className="font-medium">{selectedReport.gender}</span>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">
                      Date Missing:
                    </span>{" "}
                    <span className="font-medium">
                      {selectedReport.dateMissing}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">
                      Outfit/Attributes:
                    </span>{" "}
                    <span className="font-medium">{selectedReport.outfit}</span>
                  </div>
                </div>
              )}

              {"chassis" in selectedReport && (
                <div className="grid grid-cols-2 gap-4 px-2">
                  <div>
                    <span className="text-xs text-muted-foreground">Chassis:</span>{" "}
                    <span className="font-medium">
                      {selectedReport.chassis}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Color:</span>{" "}
                    <span className="font-medium">{selectedReport.color}</span>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Year:</span>{" "}
                    <span className="font-medium">{selectedReport.year}</span>
                  </div>
                </div>
              )}

              {"imei" in selectedReport && (
                <div className="grid grid-cols-2 gap-4 px-2">
                  <div>
                    <span className="text-xs text-muted-foreground">
                      IMEI/Serial:
                    </span>{" "}
                    <span className="font-medium">{selectedReport.imei}</span>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Color:</span>{" "}
                    <span className="font-medium">{selectedReport.color}</span>
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="bg-secondary p-4 rounded-2xl space-y-1">
                <span className="text-xs text-muted-foreground font-medium block">
                  Description
                </span>
                <p className="text-foreground/80 text-sm leading-relaxed">
                  {selectedReport.description || "No description provided."}
                </p>
              </div>

              {/* Contact Info */}
              <div className="flex items-center gap-3 tile-lavender p-4 rounded-2xl">
                <Phone className="w-5 h-5 shrink-0" />
                <div>
                  <span className="block text-sm font-semibold opacity-70">
                    Contact Information
                  </span>
                  <span className="font-semibold text-sm">
                    {selectedReport.contact || "N/A"}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-8 pt-4 border-t border-border flex justify-end">
              <button
                onClick={() => setSelectedReport(null)}
                className="h-12 px-7 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/80 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FULL-SIZE IMAGE PREVIEW MODAL */}
      {modalImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setModalImage(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-3xl p-3 border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalImage(null)}
              className="absolute -top-3 -right-3 bg-slate-900 text-white rounded-full p-2 hover:bg-slate-800 transition-colors border-2 border-white shadow-md z-10"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={modalImage}
              alt="Enlarged Evidence"
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MyReports;
