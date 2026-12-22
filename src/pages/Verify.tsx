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
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-accent-foreground" />
            <p className="text-sm font-semibold">
              Loading...
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div>
      <main className="app-page">
        <section className="mx-auto w-full max-w-md">
          <div className="surface-plum relative overflow-hidden rounded-[32px] p-7 pb-14">
            <div className="checker absolute inset-0 opacity-20" aria-hidden="true" />
            <div className="relative">
              <span className="tile-lilac flex h-14 w-14 -rotate-6 items-center justify-center rounded-[20px]">
                <Shield className="h-6 w-6" />
              </span>
              <h1 className="mt-6 text-4xl font-bold leading-none tracking-tight">Administrator Access</h1>
              <p className="mt-3 text-white/80">This area is restricted to authorized personnel only.</p>
            </div>
          </div>
          <div className="bento-card relative -mt-8 p-6 sm:p-8">
            {loginError && (
              <Alert className="mb-6 tile-peach border-0 rounded-2xl p-4">
                <AlertCircle className="h-4 w-4 text-accent-foreground" />
                <AlertTitle className="font-semibold text-accent-foreground ml-2">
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
                      <FormLabel className="text-sm font-semibold">
                        Email
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="admin@example.com"
                          className="field-line"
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
                      <FormLabel className="text-sm font-semibold">
                        Password
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="field-line pe-10"
                            {...field}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute end-1 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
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
                  className="h-14 w-full text-base"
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
                  className="p-0 h-auto font-semibold text-accent-foreground hover:underline"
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
