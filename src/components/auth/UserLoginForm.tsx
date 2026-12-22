import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Loader2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  Search,
  BellRing,
  CheckCircle2,
} from "lucide-react";
import UserSignupForm from "./UserSignupForm";
import TrackingCodeSearch from "@/components/reports/TrackingCodeSearch";

const UserLoginForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState("login");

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
    <main className="flex-grow flex items-center justify-center py-10 sm:py-14 px-4 sm:px-6 lg:px-8 text-foreground">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Bento Brand & Info Panel */}
        <section className="lg:col-span-5 rounded-[28px] p-7 sm:p-9 text-white bg-gradient-to-br from-[#5A3AE8] via-[#6C4DF6] to-[#4D7BF3] dark:from-[#1C1838] dark:via-[#16152B] dark:to-[#131E3A] dark:border dark:border-indigo-400/25 shadow-xl flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold bg-white/15 border border-white/20 rounded-full px-3.5 py-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>User Portal</span>
            </span>

            <div className="space-y-2.5">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                YaraCheck Access Center
              </h1>
              <p className="text-sm text-white/80 leading-relaxed">
                Sign in to manage your reports, check real-time updates, or
                track any case using its tracking code.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "Protected Case Dashboard",
                  desc: "View and update all your submitted reports in one place.",
                },
                {
                  icon: BellRing,
                  title: "Anonymous Finder Tips",
                  desc: "Receive safe notifications when someone spots your item.",
                },
                {
                  icon: Search,
                  title: "Instant Code Tracking",
                  desc: "Look up any report status without even signing in.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 p-3 rounded-2xl bg-white/10 border border-white/10"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-white/75 mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-white/75 pt-2 border-t border-white/15">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Encrypted authentication powered by Supabase</span>
          </div>
        </section>

        {/* Right Bento Auth Card */}
        <section className="lg:col-span-7 bento-card p-6 sm:p-8 flex flex-col justify-center">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-3 bg-secondary p-1.5 rounded-2xl border border-border/70 h-auto mb-7 gap-1">
              <TabsTrigger
                value="login"
                className="rounded-xl py-2.5 text-xs sm:text-sm font-semibold data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                {t("auth.signIn", "Sign In")}
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="rounded-xl py-2.5 text-xs sm:text-sm font-semibold data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                {t("auth.signUp", "Sign Up")}
              </TabsTrigger>
              <TabsTrigger
                value="track"
                className="rounded-xl py-2.5 text-xs sm:text-sm font-semibold data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                {t("myReports.caseTracking", "Track Case")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-0 space-y-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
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
                    className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    {t("auth.email", "Email")}
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-12 rounded-2xl bg-secondary/80 border-border text-sm"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="password"
                    className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    {t("auth.password", "Password")}
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 h-12 rounded-2xl bg-secondary/80 border-border text-sm"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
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
                  className="w-full btn-vibrant rounded-full h-12 text-sm font-semibold mt-2"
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

                <p className="text-center text-xs text-muted-foreground pt-1">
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
