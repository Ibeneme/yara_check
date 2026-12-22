import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Search,
  Loader2,
  FileText,
  Calendar,
  MapPin,
  X,
  Phone,
  ShieldCheck,
} from "lucide-react";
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

  return (
    <div className="flex flex-col min-h-screen">
      <style>{`
        @keyframes gradientAnimation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradientAnimation 6s ease infinite;
        }
      `}</style>

      <main className="flex-grow bg-background text-foreground font-sans py-10 pb-24">
        {/* HERO SECTION */}
        <section className="pt-2 pb-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="bento-card overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-sky-500 to-indigo-500" />
              <div className="p-6 sm:p-10 text-center space-y-4">
                <div className="flex justify-center">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold bg-emerald-500/12 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 rounded-full px-3.5 py-1.5">
                    <Search className="w-3.5 h-3.5" />
                    {t("myReports.caseTracking", "Case Tracking")}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-gradient">
                  {t("myReports.heroTitle", "Track Your Submitted Reports")}
                </h1>

                <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                  {t(
                    "myReports.heroSubtitle",
                    "View, search, and manage all your submitted reports across your database securely in real-time. Click any report to view details."
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SEARCH & REPORTS LIST SECTION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 space-y-6">
          {/* Search Bar Input */}
          <div className="bento-card p-4 sm:p-5 flex items-center gap-3">
            <Search className="w-5 h-5 text-muted-foreground ml-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder={t("myReports.searchPlaceholder", "Search by ID, name, brand, model, chassis, or IMEI...")}
              className="w-full bg-transparent focus:outline-none text-foreground text-sm sm:text-base placeholder:text-muted-foreground"
            />
          </div>

          {/* Reports Results Container */}
          <div className="bento-card p-6 sm:p-8">
            <div className="flex justify-between items-center mb-6 border-b border-border pb-4">
              <h2 className="font-semibold text-lg">Submitted Reports</h2>
              <span className="font-mono text-xs text-muted-foreground bg-background px-3 py-1 rounded-full">
                {reports.length} {reports.length === 1 ? "Report" : "Reports"}{" "}
                Found
              </span>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-[#2158D9]" />
                <p className="text-sm text-muted-foreground font-medium">
                  Loading reports...
                </p>
              </div>
            ) : reports.length === 0 ? (
              <div className="text-center py-16 space-y-2">
                <FileText className="w-10 h-10 text-foreground/20 mx-auto" />
                <p className="text-base font-medium text-foreground/80">
                  No reports found
                </p>
                <p className="text-xs text-muted-foreground">
                  Try searching for something else or submit a new report.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-1">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    onClick={() => setSelectedReport(report)}
                    className="p-5 rounded-2xl border border-border bg-[#FAFAFA] hover:bg-white hover:border-[#2158D9]/40 cursor-pointer transition-all flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center shadow-xs"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold bg-[#2158D9]/10 text-[#2158D9] px-2.5 py-0.5 rounded">
                          {report.id}
                        </span>
                        <span
                          className={`text-xs font-medium px-2.5 py-0.5 rounded-full capitalize ${
                            report.status === "found"
                              ? "bg-green-100 text-green-700"
                              : report.status === "verified"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {report.status}
                        </span>
                      </div>

                      <h3 className="font-semibold text-base">
                        {"name" in report
                          ? report.name
                          : `${report.brand} ${report.model}`}
                      </h3>

                      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                          {report.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                          {new Date(report.reportDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {report.photoUrl && (
                      <img
                        src={report.photoUrl}
                        alt="Report evidence"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalImage(report.photoUrl!);
                        }}
                        className="w-16 h-16 object-cover rounded-xl border border-border hover:opacity-90 transition-opacity cursor-zoom-in"
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="text-center mt-8">
            <p className="font-mono text-[11px] text-muted-foreground tracking-wide">
              updates synced in real-time · verified by yaracheck
            </p>
          </div>
        </section>
      </main>

      {/* DETAILS MODAL */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-border relative max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setSelectedReport(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-background hover:bg-primary/10 transition-colors text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-xs font-bold bg-[#2158D9]/10 text-[#2158D9] px-3 py-1 rounded-md">
                {selectedReport.id}
              </span>
              <span
                className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${
                  selectedReport.status === "found"
                    ? "bg-green-100 text-green-700"
                    : selectedReport.status === "verified"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-amber-100 text-amber-700"
                }`}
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
              <div className="grid grid-cols-2 gap-4 bg-background/60 p-4 rounded-2xl">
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
              <div className="bg-white border border-border p-4 rounded-2xl space-y-1">
                <span className="text-xs text-muted-foreground font-medium block">
                  Description
                </span>
                <p className="text-foreground/80 text-sm leading-relaxed">
                  {selectedReport.description || "No description provided."}
                </p>
              </div>

              {/* Contact Info */}
              <div className="flex items-center gap-3 bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 border border-[#2158D9]/10 p-4 rounded-2xl text-[#2158D9]">
                <Phone className="w-5 h-5 shrink-0" />
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider opacity-70">
                    Contact Information
                  </span>
                  <span className="font-medium text-sm text-foreground">
                    {selectedReport.contact || "N/A"}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-8 pt-4 border-t border-border flex justify-end">
              <button
                onClick={() => setSelectedReport(null)}
                className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/80 transition-colors"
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
