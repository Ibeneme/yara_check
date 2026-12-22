import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Search,
  AlertTriangle,
  CheckCircle,
  User,
  ShieldAlert,
  X,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation } from "react-i18next";
import PhotoSearch from "@/components/reports/PhotoSearch";
import ContactActions from "@/components/reports/ContactActions";
import HiddenReportMessage from "@/components/search/HiddenReportMessage";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

const ItemVerification = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<{
    found: boolean;
    hidden?: boolean;
    item?: any;
    type?: string;
  } | null>(null);
  const [modalImage, setModalImage] = useState<string | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const mainContent = document.querySelector("main");
    if (mainContent) {
      mainContent.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (initialQuery.trim()) {
      handleItemSearch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTabChange = () => {
    setSearchQuery("");
    setSearchResult(null);
  };

  const handleItemSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Invalid input",
        description: "Please enter an IMEI or serial number",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    setSearchResult(null);

    try {
      const { data: allDeviceResults, error: allDeviceError } = await supabase
        .from("devices")
        .select("*")
        .eq("imei", searchQuery.trim());

      if (allDeviceError) throw allDeviceError;

      if (allDeviceResults && allDeviceResults.length > 0) {
        const visibleReports = allDeviceResults.filter(
          (device) => device.visible !== false
        );

        if (visibleReports.length > 0) {
          setSearchResult({
            found: true,
            item: visibleReports[0],
            type: "device",
          });
        } else {
          setSearchResult({
            found: true,
            hidden: true,
            item: allDeviceResults[0],
            type: "device",
          });
        }
      } else {
        setSearchResult({ found: false });
      }
    } catch (error: any) {
      console.error("Search error:", error);
      toast({
        title: "Search failed",
        description: error.message || "An error occurred during search",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleVehicleSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Invalid input",
        description: "Please enter a chassis/VIN number",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    setSearchResult(null);

    try {
      const { data: allVehicleResults, error: allVehicleError } = await supabase
        .from("vehicles")
        .select("*")
        .eq("chassis", searchQuery.trim());

      if (allVehicleError) throw allVehicleError;

      if (allVehicleResults && allVehicleResults.length > 0) {
        const visibleReports = allVehicleResults.filter(
          (vehicle) => vehicle.visible !== false
        );

        if (visibleReports.length > 0) {
          setSearchResult({
            found: true,
            item: visibleReports[0],
            type: "vehicle",
          });
        } else {
          setSearchResult({
            found: true,
            hidden: true,
            item: allVehicleResults[0],
            type: "vehicle",
          });
        }
      } else {
        setSearchResult({ found: false });
      }
    } catch (error: any) {
      console.error("Search error:", error);
      toast({
        title: "Search failed",
        description: error.message || "An error occurred during search",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handlePersonSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Invalid input",
        description: "Please enter a person's name or description",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    setSearchResult(null);

    try {
      const { data: allPersonResults, error: allPersonError } = await supabase
        .from("persons")
        .select("*")
        .or(
          `name.ilike.%${searchQuery.trim()}%,description.ilike.%${searchQuery.trim()}%,physical_attributes.ilike.%${searchQuery.trim()}%`
        );

      if (allPersonError) throw allPersonError;

      if (allPersonResults && allPersonResults.length > 0) {
        const visibleReports = allPersonResults.filter(
          (person) => person.visible !== false
        );

        if (visibleReports.length > 0) {
          setSearchResult({
            found: true,
            item: visibleReports[0],
            type: "person",
          });
        } else {
          setSearchResult({
            found: true,
            hidden: true,
            item: allPersonResults[0],
            type: "person",
          });
        }
      } else {
        setSearchResult({ found: false });
      }
    } catch (error: any) {
      console.error("Search error:", error);
      toast({
        title: "Search failed",
        description: error.message || "An error occurred during search",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleAccountSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Invalid input",
        description: "Please enter an account identifier",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    setSearchResult(null);

    try {
      const { data: allAccountResults, error: allAccountError } = await supabase
        .from("hacked_accounts")
        .select("*")
        .ilike("account_identifier", `%${searchQuery.trim()}%`);

      if (allAccountError) throw allAccountError;

      if (allAccountResults && allAccountResults.length > 0) {
        const visibleReports = allAccountResults.filter(
          (account) => account.visible !== false
        );

        if (visibleReports.length > 0) {
          setSearchResult({
            found: true,
            item: visibleReports[0],
            type: "account",
          });
        } else {
          setSearchResult({
            found: true,
            hidden: true,
            item: allAccountResults[0],
            type: "account",
          });
        }
      } else {
        setSearchResult({ found: false });
      }
    } catch (error: any) {
      console.error("Search error:", error);
      toast({
        title: "Search failed",
        description: error.message || "An error occurred during search",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleReputationSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Invalid input",
        description: "Please enter a person's name or business identifier",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    setSearchResult(null);

    try {
      const { data: allReputationResults, error: allReputationError } =
        await supabase
          .from("business_reputation_reports")
          .select("*")
          .or(
            `reported_person_name.ilike.%${searchQuery.trim()}%,reported_person_contact.ilike.%${searchQuery.trim()}%,business_type.ilike.%${searchQuery.trim()}%`
          );

      if (allReputationError) throw allReputationError;

      if (allReputationResults && allReputationResults.length > 0) {
        const visibleReports = allReputationResults.filter(
          (report) => report.visible !== false
        );

        if (visibleReports.length > 0) {
          setSearchResult({
            found: true,
            item: visibleReports[0],
            type: "reputation",
          });
        } else {
          setSearchResult({
            found: true,
            hidden: true,
            item: allReputationResults[0],
            type: "reputation",
          });
        }
      } else {
        setSearchResult({ found: false });
      }
    } catch (error: any) {
      console.error("Search error:", error);
      toast({
        title: "Search failed",
        description: error.message || "An error occurred during search",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleHouseholdSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Invalid input",
        description: "Please enter an IMEI/serial number or item details",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    setSearchResult(null);

    try {
      let allHouseholdResults = [];
      const { data: imeiResults, error: imeiError } = await supabase
        .from("household_items")
        .select("*")
        .eq("imei", searchQuery.trim());

      if (imeiError) throw imeiError;

      if (imeiResults && imeiResults.length > 0) {
        allHouseholdResults = imeiResults;
      } else {
        const { data: keywordResults, error: keywordError } = await supabase
          .from("household_items")
          .select("*")
          .or(
            `type.ilike.%${searchQuery.trim()}%,brand.ilike.%${searchQuery.trim()}%,model.ilike.%${searchQuery.trim()}%,description.ilike.%${searchQuery.trim()}%`
          );

        if (keywordError) throw keywordError;
        allHouseholdResults = keywordResults || [];
      }

      if (allHouseholdResults && allHouseholdResults.length > 0) {
        const visibleReports = allHouseholdResults.filter(
          (item) => item.visible !== false
        );

        if (visibleReports.length > 0) {
          setSearchResult({
            found: true,
            item: visibleReports[0],
            type: "household",
          });
        } else {
          setSearchResult({
            found: true,
            hidden: true,
            item: allHouseholdResults[0],
            type: "household",
          });
        }
      } else {
        setSearchResult({ found: false });
      }
    } catch (error: any) {
      console.error("Search error:", error);
      toast({
        title: "Search failed",
        description: error.message || "An error occurred during search",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handlePersonalSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Invalid input",
        description: "Please enter an IMEI/serial number or item details",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    setSearchResult(null);

    try {
      let allPersonalResults = [];
      const { data: imeiResults, error: imeiError } = await supabase
        .from("personal_belongings")
        .select("*")
        .eq("imei", searchQuery.trim());

      if (imeiError) throw imeiError;

      if (imeiResults && imeiResults.length > 0) {
        allPersonalResults = imeiResults;
      } else {
        const { data: keywordResults, error: keywordError } = await supabase
          .from("personal_belongings")
          .select("*")
          .or(
            `type.ilike.%${searchQuery.trim()}%,brand.ilike.%${searchQuery.trim()}%,model.ilike.%${searchQuery.trim()}%,description.ilike.%${searchQuery.trim()}%`
          );

        if (keywordError) throw keywordError;
        allPersonalResults = keywordResults || [];
      }

      if (allPersonalResults && allPersonalResults.length > 0) {
        const visibleReports = allPersonalResults.filter(
          (item) => item.visible !== false
        );

        if (visibleReports.length > 0) {
          setSearchResult({
            found: true,
            item: visibleReports[0],
            type: "personal",
          });
        } else {
          setSearchResult({
            found: true,
            hidden: true,
            item: allPersonalResults[0],
            type: "personal",
          });
        }
      } else {
        setSearchResult({ found: false });
      }
    } catch (error: any) {
      console.error("Search error:", error);
      toast({
        title: "Search failed",
        description: error.message || "An error occurred during search",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const tabTriggerClass =
    "bg-secondary/75 text-muted-foreground border border-border/60 hover:text-foreground hover:bg-secondary data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:via-violet-600 data-[state=active]:to-fuchsia-500 data-[state=active]:text-white data-[state=active]:border-transparent data-[state=active]:shadow-md text-xs sm:text-sm px-3 py-2.5 h-11 sm:h-12 flex items-center justify-center text-center leading-tight rounded-2xl transition-all font-semibold whitespace-normal";

  const primaryButtonClass =
    "w-full btn-vibrant font-semibold h-11 rounded-full text-sm";

  const inputClass =
    "bg-secondary/70 border border-border/70 focus-visible:ring-2 focus-visible:ring-ring/20 focus-visible:border-ring focus-visible:bg-card h-12 rounded-2xl text-foreground placeholder:text-muted-foreground";

  const labelClass =
    "block text-xs font-semibold uppercase tracking-wider mb-2 text-muted-foreground";

  return (
    <div className="flex flex-col min-h-screen relative bg-background text-foreground">
      <main className="flex-grow py-10 sm:py-12">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="bento-card overflow-hidden">
            <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500" />
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold bg-indigo-500/12 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  {t("verification.registryBadge", "Secure System Registry")}
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient">
                  {t("verification.title", "Verification Portal")}
                </h1>
                <p className="text-sm text-muted-foreground max-w-xl">
                  {t(
                    "verification.subtitle",
                    "Check if an item, vehicle, person, or account has been reported stolen or flagged before making a purchase."
                  )}
                </p>
              </div>
            </div>
          </div>

          <Card className="bento-card overflow-hidden">
            <CardHeader className="border-b border-dashed border-border/80 py-5 px-6">
              <CardTitle className="flex items-center gap-3 text-foreground font-semibold text-base sm:text-lg">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-fuchsia-500 text-white flex items-center justify-center shadow-sm">
                  <Search className="h-4 w-4" />
                </div>
                {t("verification.searchTitle", "Verification Search")}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 px-6 pb-6">
              <Tabs
                defaultValue="items"
                className="w-full"
                onValueChange={handleTabChange}
              >
                <TabsList className="w-full bg-transparent border-0 p-0 h-auto mb-6 block">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    <TabsTrigger value="items" className={tabTriggerClass}>
                      {t("submitReport.stolenDevice", "Stolen Devices")}
                    </TabsTrigger>
                    <TabsTrigger value="household" className={tabTriggerClass}>
                      {t("submitReport.householdItems", "Household Items")}
                    </TabsTrigger>
                    <TabsTrigger value="personal" className={tabTriggerClass}>
                      {t("submitReport.personalBelongings", "Personal Items")}
                    </TabsTrigger>
                    <TabsTrigger value="vehicles" className={tabTriggerClass}>
                      {t("verification.vehicles", "Vehicles")}
                    </TabsTrigger>
                    <TabsTrigger value="persons" className={tabTriggerClass}>
                      {t("verification.missingPersons", "Missing Persons")}
                    </TabsTrigger>
                    <TabsTrigger value="accounts" className={tabTriggerClass}>
                      {t("verification.hackedAccount", "Hacked Accounts")}
                    </TabsTrigger>
                    <TabsTrigger value="reputation" className={tabTriggerClass}>
                      {t("verification.businessReputation", "Business Reputation")}
                    </TabsTrigger>
                    <TabsTrigger value="photo" className={tabTriggerClass}>
                      {t("verification.photoSearch", "Photo Search")}
                    </TabsTrigger>
                  </div>
                </TabsList>

                <TabsContent value="items" className="space-y-4 pt-1">
                  <div>
                    <label htmlFor="item-search" className={labelClass}>
                      {t("verification.enterImei", "Enter IMEI or Serial Number")}
                    </label>
                    <Input
                      id="item-search"
                      type="text"
                      placeholder="e.g., 356987102345678"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleItemSearch()}
                      className={inputClass}
                    />
                  </div>
                  <Button
                    onClick={handleItemSearch}
                    disabled={isSearching || !searchQuery.trim()}
                    className={primaryButtonClass}
                  >
                    {isSearching
                      ? t("verification.searching", "Searching...")
                      : t("verification.verifyItem", "Verify Device")}
                  </Button>
                </TabsContent>

                <TabsContent value="household" className="space-y-4 pt-1">
                  <div>
                    <label htmlFor="household-search" className={labelClass}>
                      {t("verification.enterImei", "Enter IMEI/Serial Number or Details")}
                    </label>
                    <Input
                      id="household-search"
                      type="text"
                      placeholder="e.g., Samsung TV, Refrigerator"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleHouseholdSearch()
                      }
                      className={inputClass}
                    />
                  </div>
                  <Button
                    onClick={handleHouseholdSearch}
                    disabled={isSearching || !searchQuery.trim()}
                    className={primaryButtonClass}
                  >
                    {isSearching
                      ? t("verification.searching", "Searching...")
                      : t("verification.verifyItem", "Verify Household Item")}
                  </Button>
                </TabsContent>

                <TabsContent value="personal" className="space-y-4 pt-1">
                  <div>
                    <label htmlFor="personal-search" className={labelClass}>
                      {t("verification.enterImei", "Enter IMEI/Serial Number or Details")}
                    </label>
                    <Input
                      id="personal-search"
                      type="text"
                      placeholder="e.g., Smartwatch, Laptop"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handlePersonalSearch()
                      }
                      className={inputClass}
                    />
                  </div>
                  <Button
                    onClick={handlePersonalSearch}
                    disabled={isSearching || !searchQuery.trim()}
                    className={primaryButtonClass}
                  >
                    {isSearching
                      ? t("verification.searching", "Searching...")
                      : t("verification.verifyItem", "Verify Personal Item")}
                  </Button>
                </TabsContent>

                <TabsContent value="vehicles" className="space-y-4 pt-1">
                  <div>
                    <label htmlFor="vehicle-search" className={labelClass}>
                      {t("verification.enterChassis", "Enter Chassis / VIN Number")}
                    </label>
                    <Input
                      id="vehicle-search"
                      type="text"
                      placeholder="e.g., WVWZZZ1JZYW123456"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleVehicleSearch()
                      }
                      className={inputClass}
                    />
                  </div>
                  <Button
                    onClick={handleVehicleSearch}
                    disabled={isSearching || !searchQuery.trim()}
                    className={primaryButtonClass}
                  >
                    {isSearching
                      ? t("verification.searching", "Searching...")
                      : t("verification.verifyVehicle", "Verify Vehicle")}
                  </Button>
                </TabsContent>

                <TabsContent value="persons" className="space-y-4 pt-1">
                  <div>
                    <label htmlFor="person-search" className={labelClass}>
                      {t("verification.enterPersonName", "Enter Name or Description")}
                    </label>
                    <Input
                      id="person-search"
                      type="text"
                      placeholder="e.g., John Doe"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handlePersonSearch()
                      }
                      className={inputClass}
                    />
                  </div>
                  <Button
                    onClick={handlePersonSearch}
                    disabled={isSearching || !searchQuery.trim()}
                    className={primaryButtonClass}
                  >
                    {isSearching
                      ? t("verification.searching", "Searching...")
                      : t("verification.searchMissingPerson", "Search Missing Person")}
                  </Button>
                </TabsContent>

                <TabsContent value="accounts" className="space-y-4 pt-1">
                  <div>
                    <label htmlFor="account-search" className={labelClass}>
                      {t("verification.enterAccountInfo", "Enter Account Identifier")}
                    </label>
                    <Input
                      id="account-search"
                      type="text"
                      placeholder="e.g., username, email, phone"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleAccountSearch()
                      }
                      className={inputClass}
                    />
                  </div>
                  <Button
                    onClick={handleAccountSearch}
                    disabled={isSearching || !searchQuery.trim()}
                    className={primaryButtonClass}
                  >
                    {isSearching
                      ? t("verification.searching", "Searching...")
                      : t("verification.checkAccount", "Check Account")}
                  </Button>
                </TabsContent>

                <TabsContent value="reputation" className="space-y-4 pt-1">
                  <div>
                    <label htmlFor="reputation-search" className={labelClass}>
                      {t("verification.businessReputation", "Enter Name or Business Details")}
                    </label>
                    <Input
                      id="reputation-search"
                      type="text"
                      placeholder="e.g., John Doe, ABC Company"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleReputationSearch()
                      }
                      className={inputClass}
                    />
                  </div>
                  <Button
                    onClick={handleReputationSearch}
                    disabled={isSearching || !searchQuery.trim()}
                    className={primaryButtonClass}
                  >
                    {isSearching
                      ? t("verification.searching", "Searching...")
                      : t("verification.checkReputation", "Check Reputation")}
                  </Button>
                </TabsContent>

                <TabsContent value="photo" className="space-y-4 pt-1">
                  <PhotoSearch />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Search Results Card */}
          {searchResult && (
            <Card
              className={`bento-card overflow-hidden border ${
                searchResult.found && !searchResult.hidden
                  ? "border-rose-500/50"
                  : "border-emerald-500/50"
              }`}
            >
              <CardHeader
                className={`py-4 px-6 border-b ${
                  searchResult.found && !searchResult.hidden
                    ? "bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400"
                    : "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400"
                }`}
              >
                <CardTitle className="font-semibold text-sm sm:text-base flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    {searchResult.found && !searchResult.hidden ? (
                      <>
                        <ShieldAlert className="h-5 w-5" />
                        {t("verification.flaggedRecord", "FLAGGED RECORD MATCHED")}
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-5 w-5" />
                        {t("verification.itemVerified", "Verification Result")}
                      </>
                    )}
                  </span>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-medium ${
                      searchResult.found && !searchResult.hidden
                        ? "bg-rose-500/20 text-rose-700 dark:text-rose-300"
                        : "bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                    }`}
                  >
                    {searchResult.found
                      ? searchResult.hidden
                        ? t("verification.statusConfidential", "Status: Confidential")
                        : t("verification.statusActiveFlag", "Status: Active Flag")
                      : t("verification.statusClear", "Status: Clear")}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {searchResult.found ? (
                  searchResult.hidden ? (
                    <HiddenReportMessage searchTerm={searchQuery} />
                  ) : (
                    <div className="space-y-6">
                      <div className="flex flex-col md:flex-row items-start justify-between gap-6 pb-6 border-b border-dashed border-border">
                        <div className="flex items-start gap-3.5">
                          <div className="bg-rose-500/15 p-3 rounded-2xl text-rose-600 dark:text-rose-400 mt-0.5">
                            {searchResult.type === "person" ? (
                              <User className="h-5 w-5" />
                            ) : (
                              <AlertTriangle className="h-5 w-5" />
                            )}
                          </div>
                          <div>
                            <h3 className="text-base font-semibold text-foreground">
                              {searchResult.type === "person"
                                ? t("verification.personReported", "Missing Person Report Active")
                                : t("verification.itemReported", "Item / Asset Reported Lost or Stolen")}
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1">
                              {searchResult.type === "person"
                                ? t("verification.personWarning", "This person has been reported missing. Please contact authorities if you have information.")
                                : t("verification.itemWarning", "Exercise high caution before proceeding with any transaction or engagement.")}
                            </p>
                          </div>
                        </div>

                        {searchResult.item.image_url && (
                          <div className="flex-shrink-0">
                            <img
                              src={searchResult.item.image_url}
                              alt="Evidence"
                              onClick={() =>
                                setModalImage(searchResult.item.image_url)
                              }
                              className="w-24 h-24 object-cover rounded-2xl border border-border cursor-pointer hover:opacity-90 transition-opacity"
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          </div>
                        )}
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                          {t("verification.reportDetails", "Registry Data")}
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                          {Object.entries(searchResult.item).map(
                            ([key, val]) => {
                              if (
                                ["id", "image_url", "visible"].includes(key) ||
                                val === null ||
                                val === undefined ||
                                String(val).trim() === ""
                              )
                                return null;
                              return (
                                <div
                                  key={key}
                                  className="bento-well p-3.5 flex flex-col"
                                >
                                  <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium mb-0.5">
                                    {key.replace(/_/g, " ")}
                                  </span>
                                  <span className="text-foreground font-medium break-words">
                                    {String(val)}
                                  </span>
                                </div>
                              );
                            }
                          )}
                        </div>
                      </div>
                    </div>
                  )
                ) : (
                  <div className="text-center py-6">
                    <div className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 p-3.5 rounded-full w-14 h-14 mx-auto mb-3 flex items-center justify-center">
                      <CheckCircle className="h-7 w-7" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-1">
                      {t("verification.itemVerified", "No Records Found")}
                    </h3>
                    <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                      {t("verification.itemClear", "No active listings or flags match this query in the registry.")}
                    </p>
                  </div>
                )}

                {searchResult.found &&
                  !searchResult.hidden &&
                  searchResult.type && (
                    <div className="mt-6 pt-5 border-t border-dashed border-border">
                      <ContactActions
                        reportId={searchResult.item.id}
                        reportType={searchResult.type as any}
                        reportData={searchResult.item}
                      />
                    </div>
                  )}
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      {/* Image Modal */}
      {modalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setModalImage(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-card rounded-3xl p-3 border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalImage(null)}
              className="absolute -top-3 -right-3 bg-primary text-primary-foreground rounded-full p-2 hover:opacity-90 transition-opacity border border-border"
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

export default ItemVerification;
