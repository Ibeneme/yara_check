import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Checkbox } from "@/components/ui/checkbox";
import { legalUpdated } from "@/lib/legal";
import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Loader2, Eye, EyeOff, CheckCircle2 } from "lucide-react";

interface UserSignupFormProps {
  onSuccess?: () => void;
  onSwitchToLogin?: () => void;
}

const UserSignupForm = ({
  onSuccess,
  onSwitchToLogin,
}: UserSignupFormProps) => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const [hasConsented, setHasConsented] = useState(false);
  const [showConsentError, setShowConsentError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phone: "",
    address: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(
      "🚀 [Signup] Form submission started with email:",
      formData.email
    );

    if (!hasConsented) {
      setShowConsentError(true);
      document.getElementById("consent")?.focus();
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      console.warn("⚠️ [Signup] Validation error: Passwords do not match.");
      toast({
        title: "Password mismatch",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    if (formData.password.length < 6) {
      console.warn("⚠️ [Signup] Validation error: Password too short.");
      toast({
        title: "Password too short",
        description: "Password must be at least 6 characters long",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const siteUrl = (
        import.meta.env.VITE_SITE_URL || "https://www.yaracheck.com"
      ).replace(/\/+$/, "");
      const redirectUrl = `${siteUrl}/`;
      console.log(
        "🛠️ [Signup] Calling supabase.auth.signUp with redirect URL:",
        redirectUrl
      );

      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            full_name: formData.fullName,
            phone: formData.phone,
            address: formData.address,
            // Proof of consent: when, and to which version of the documents.
            terms_accepted_at: new Date().toISOString(),
            terms_version: legalUpdated,
          },
        },
      });

      if (error) {
        console.error(
          "❌ [Signup] Supabase auth.signUp returned an error:",
          error
        );
        throw error;
      }

      if (
        data?.user &&
        data.user.identities &&
        data.user.identities.length === 0
      ) {
        throw new Error("User already registered");
      }

      console.log(
        "✅ [Signup] supabase.auth.signUp succeeded. User data received:",
        data
      );

      setIsSuccessModalOpen(true);

      toast({
        title: "Verification email sent",
        description:
          "Please check your inbox and click the link to verify your account.",
      });

      onSuccess?.();
    } catch (error: any) {
      console.error(
        "💥 [Signup] Caught error in handleSubmit catch block:",
        error
      );

      const errorMessage = error.message || "";
      const isAlreadyRegistered =
        errorMessage.toLowerCase().includes("already registered") ||
        errorMessage.toLowerCase().includes("already exists");

      toast({
        title: isAlreadyRegistered ? "Account already exists" : "Signup failed",
        description: isAlreadyRegistered
          ? "An account with this email already exists. Please sign in instead."
          : errorMessage || "An error occurred during signup",
        variant: "destructive",
      });

      if (isAlreadyRegistered && onSwitchToLogin) {
        setTimeout(() => {
          onSwitchToLogin();
        }, 1500);
      }
    } finally {
      setIsLoading(false);
      console.log("🏁 [Signup] Form submission process completed.");
    }
  };

  return (
    <Card className="relative w-full overflow-hidden rounded-none bg-transparent shadow-none dark:shadow-none">
      {/* Success Modal Overlay */}
      {isSuccessModalOpen && (
        <div className="absolute inset-0 bg-white dark:bg-gray-900 z-50 flex flex-col items-center justify-center p-6 text-center animate-in fade-in zoom-in duration-200">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Check Your Email!
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-6">
            We've sent a verification link to{" "}
            <span className="font-semibold text-gray-800 dark:text-gray-100">
              {formData.email}
            </span>
            . Please check your inbox and click the link to verify your account
            before signing in.
          </p>
          <Button
            onClick={onSwitchToLogin}
            className="h-14 w-full text-base"
          >
            Proceed to Sign In
          </Button>
        </div>
      )}

      <CardHeader className="p-0 pb-6">
        <CardTitle className="text-3xl tracking-tight">
          Create Account
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label
              htmlFor="email"
              className="text-sm font-semibold"
            >
              Email
            </Label>
            <div className="relative mt-1">
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="field-line"
                required
              />
            </div>
          </div>

          <div>
            <Label
              htmlFor="fullName"
              className="text-sm font-semibold"
            >
              Full Name
            </Label>
            <div className="relative mt-1">
              <Input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                className="field-line"
                required
              />
            </div>
          </div>

          <div>
            <Label
              htmlFor="phone"
              className="text-sm font-semibold"
            >
              Phone (Optional)
            </Label>
            <div className="relative mt-1">
              <Input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="field-line"
              />
            </div>
          </div>

          <div>
            <Label
              htmlFor="address"
              className="text-sm font-semibold"
            >
              Address (Optional)
            </Label>
            <div className="relative mt-1">
              <Input
                id="address"
                type="text"
                placeholder="Enter your address"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="field-line"
              />
            </div>
          </div>

          <div>
            <Label
              htmlFor="password"
              className="text-sm font-semibold"
            >
              Password
            </Label>
            <div className="relative mt-1">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="field-line pe-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute end-1 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <Label
              htmlFor="confirmPassword"
              className="text-sm font-semibold"
            >
              Confirm Password
            </Label>
            <div className="relative mt-1">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                className="field-line pe-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute end-1 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className={`rounded-2xl p-4 transition-colors ${showConsentError ? "bg-destructive/10" : "bg-secondary"}`}>
            <div className="flex items-start gap-3">
              <Checkbox
                id="consent"
                checked={hasConsented}
                onCheckedChange={(checked) => {
                  setHasConsented(checked === true);
                  if (checked === true) setShowConsentError(false);
                }}
                aria-required="true"
                aria-invalid={showConsentError}
                aria-describedby={showConsentError ? "consent-error" : undefined}
                className="mt-0.5 h-6 w-6 rounded-lg border-2"
              />
              <label htmlFor="consent" className="cursor-pointer text-sm leading-relaxed">
                <Trans
                  i18nKey="app.consent"
                  defaults="I agree to the <terms>Terms of Service</terms> and the <privacy>Privacy Policy</privacy>."
                  components={{
                    terms: <Link to="/terms" target="_blank" className="font-bold underline underline-offset-4" />,
                    privacy: <Link to="/privacy" target="_blank" className="font-bold underline underline-offset-4" />,
                  }}
                />
              </label>
            </div>
            {showConsentError && (
              <p id="consent-error" role="alert" className="mt-2 ps-9 text-sm font-semibold text-destructive">
                {t("app.consentRequired", "Tick this box to create your account.")}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="h-14 w-full text-base mt-2"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating Account...
              </>
            ) : (
              "Create Account"
            )}
          </Button>

          <div className="text-center">
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-sm text-muted-foreground hover:text-foreground underline"
            >
              Already have an account? Sign in
            </button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default UserSignupForm;
