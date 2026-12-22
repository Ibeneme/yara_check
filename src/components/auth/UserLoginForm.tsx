import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Loader2,
  Eye,
  EyeOff,
  ShieldCheck,
  Search,
  BellRing,
} from "lucide-react";
import UserSignupForm from "./UserSignupForm";
import TrackingCodeSearch from "@/components/reports/TrackingCodeSearch";

const UserLoginForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState(
    searchParams.get("tab") === "track" || searchParams.get("tab") === "signup"
      ? searchParams.get("tab")!
      : "login"
  );

  const { user, profile } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user && profile) {
      if (profile.admin_role) {
        navigate("/admin");
      } else {
        navigate("/my-reports");
      }
    }
  }, [user, profile, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const cleanEmail = email.trim().toLowerCase();
      const { error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (error) {
        if (error.message.toLowerCase().includes("email not confirmed")) {
          toast({
            title: "Email verification required",
            description:
              "Please check your inbox and click the link to verify your email before signing in.",
            variant: "destructive",
          });
          setIsLoading(false);
          return;
        }
        throw error;
      }

      toast({
        title: "Welcome back!",
        description: "You have successfully signed in",
      });
    } catch (error: any) {
      toast({
        title: "Login failed",
        description: error.message || "Invalid email or password",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="app-page">
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[36px] bg-[#9c6bff] text-ink lg:grid-cols-[1fr_1.1fr]">
        {/* Colour side: stacked cards and the promise */}
        <section className="relative flex flex-col justify-between gap-6 overflow-hidden p-7 pb-9 sm:p-10">
          <div className="relative mx-auto h-40 w-60 lg:mt-6 lg:h-64" aria-hidden="true">
            <span className="tile-lime absolute left-0 top-6 flex h-32 w-28 -rotate-12 items-center justify-center rounded-[28px] shadow-xl lg:h-44 lg:w-36"><Search className="h-9 w-9" /></span>
            <span className="tile-pink absolute right-0 top-6 flex h-32 w-28 rotate-12 items-center justify-center rounded-[28px] shadow-xl lg:h-44 lg:w-36"><BellRing className="h-9 w-9" /></span>
            <span className="surface-ink absolute left-1/2 top-2 flex h-32 w-28 -translate-x-1/2 items-center justify-center rounded-[28px] shadow-2xl lg:h-44 lg:w-36"><ShieldCheck className="h-11 w-11" /></span>
          </div>
          <div className="text-center lg:text-start">
            <h1 className="text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-5xl">
              {t("app.signInTitle", "Your reports, in one place")}
            </h1>
            <p className="mt-4 leading-relaxed">
              {t("app.signInText", "Follow every case, read tips from finders, or look up a tracking code without signing in.")}
            </p>
          </div>
        </section>

        {/* White sheet */}
        <section className="rounded-t-[36px] bg-card p-6 text-foreground sm:p-9 lg:rounded-s-[36px] lg:rounded-e-none">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="mb-8 grid h-auto w-full grid-cols-3">
              <TabsTrigger
                value="login"
                className="px-2 py-2.5"
              >
                {t("auth.signIn", "Sign In")}
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="px-2 py-2.5"
              >
                {t("auth.signUp", "Sign Up")}
              </TabsTrigger>
              <TabsTrigger
                value="track"
                className="px-2 py-2.5"
              >
                {t("myReports.caseTracking", "Track Case")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-0 space-y-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">
                  {t("auth.signIn", "Sign In")}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Enter your credentials to access your YaraCheck account.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="email"
                    className="text-sm font-semibold"
                  >
                    {t("auth.email", "Email")}
                  </Label>
                  <div className="relative">
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="field-line"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="password"
                    className="text-sm font-semibold"
                  >
                    {t("auth.password", "Password")}
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="field-line pe-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute end-1 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="mt-3 h-14 w-full text-base"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t("auth.loading", "Loading...")}
                    </>
                  ) : (
                    t("auth.signIn", "Sign In")
                  )}
                </Button>

                <p className="text-center text-sm text-muted-foreground pt-1">
                  {t("auth.noAccount", "Don't have an account?")}{" "}
                  <button
                    type="button"
                    onClick={() => setActiveTab("signup")}
                    className="font-semibold text-primary hover:underline"
                  >
                    {t("auth.signUp", "Sign Up")}
                  </button>
                </p>
              </form>
            </TabsContent>

            <TabsContent value="signup" className="mt-0">
              <UserSignupForm onSwitchToLogin={() => setActiveTab("login")} />
            </TabsContent>

            <TabsContent value="track" className="mt-0">
              <TrackingCodeSearch />
            </TabsContent>
          </Tabs>
        </section>
      </div>
    </main>
  );
};

export default UserLoginForm;
