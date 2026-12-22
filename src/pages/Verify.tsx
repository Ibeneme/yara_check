import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { Shield, AlertCircle, Loader2, Eye, EyeOff } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const loginFormSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

const Verify = () => {
  const navigate = useNavigate();
  const { user, loading, adminLogin } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Prevent infinite loops by verifying we aren't already on/going to admin page
  useEffect(() => {
    if (user && !loading && window.location.pathname !== "/admin") {
      navigate("/admin", { replace: true });
    }
  }, [user, loading, navigate]);

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onLoginSubmit = async (data: LoginFormValues) => {
    setLoginError("");
    setIsLoading(true);
    try {
      await adminLogin(data.email, data.password);
    } catch (error: any) {
      setLoginError(error.message || "An error occurred during login");
    } finally {
      setIsLoading(false);
    }
  };

  // Only show full loader if initial auth check is loading
  if (loading) {
    return (
      <div className="flex flex-col min-h-screen pt-20">
        <main className="flex-grow flex items-center justify-center bg-background py-16">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-[#007AFF] dark:text-[#3B9EFF]" />
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Loading...
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen w-full max-w-full overflow-x-hidden">
      <main className="flex-grow bg-background text-foreground font-sans pt-24 pb-24 w-full">
        {/* HERO SECTION / HEADER */}
        <section className="relative overflow-hidden noise pt-6 pb-8">
          <div className="absolute inset-0 -z-0 opacity-40 pointer-events-none">
            <div
              className="diamond w-64 h-64 -top-10 left-[15%]"
              style={
                { "--d1": "#CFE0FF", "--d2": "#9FC1FF" } as React.CSSProperties
              }
            />
            <div
              className="diamond w-48 h-48 top-10 right-[20%]"
              style={
                { "--d1": "#FFD9CC", "--d2": "#FFB199" } as React.CSSProperties
              }
            />
          </div>

          <div className="relative max-w-md mx-auto px-6 text-center">
            <div className="w-16 h-16 rounded-3xl bg-[#CFE0FF] flex items-center justify-center mx-auto mb-6 shadow-sm border border-border/70">
              <Shield className="h-8 w-8 text-[#2158D9]" />
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.2em] bg-white/70 border border-border rounded-full px-4 py-1.5 inline-block mb-4">
              Restricted Access
            </span>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3">
              Administrator Access
            </h1>
            <p className="text-muted-foreground text-base">
              This area is restricted to authorized personnel only.
            </p>
          </div>
        </section>

        <section className="max-w-md mx-auto px-6 relative z-10 w-full">
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-border/70 shadow-sm">
            {loginError && (
              <Alert className="mb-6 bg-[#FFE9E2] border-[#FF5A36]/20 rounded-2xl p-4">
                <AlertCircle className="h-4 w-4 text-[#007AFF] dark:text-[#3B9EFF]" />
                <AlertTitle className="font-semibold text-[#007AFF] dark:text-[#3B9EFF] ml-2">
                  Login Error
                </AlertTitle>
                <AlertDescription className="text-sm text-foreground/75 mt-1">
                  {loginError}
                </AlertDescription>
              </Alert>
            )}

            <Form {...loginForm}>
              <form
                onSubmit={loginForm.handleSubmit(onLoginSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={loginForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        Email
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="admin@example.com"
                          className="rounded-xl bg-secondary border-border py-3 font-mono text-sm"
                          {...field}
                          onChange={(e) =>
                            field.onChange(e.target.value.trim().toLowerCase())
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={loginForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        Password
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="rounded-xl bg-secondary border-border py-3 pr-10"
                            {...field}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary text-primary-foreground rounded-xl py-6 font-semibold transition-colors duration-300"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    "Admin Login"
                  )}
                </Button>
              </form>
            </Form>

            <div className="mt-8 pt-6 border-t border-border/70 text-center">
              <p className="text-sm text-muted-foreground">
                For reporting lost or found items, no login is required.{" "}
                <Button
                  variant="link"
                  onClick={() => navigate("/")}
                  className="p-0 h-auto font-semibold text-[#007AFF] dark:text-[#3B9EFF] hover:underline"
                >
                  Return to homepage
                </Button>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Verify;
