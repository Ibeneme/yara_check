import { useTranslation } from "react-i18next";
import { useAuth } from "@/contexts/AuthContext";

/** Name, initials and time-of-day greeting for the current visitor. */
export const useDisplayName = () => {
  const { t } = useTranslation();
  const { user, profile } = useAuth();

  const fullName =
    [profile?.first_name, profile?.last_name].filter(Boolean).join(" ") ||
    (user?.user_metadata?.full_name as string | undefined) ||
    user?.email?.split("@")[0] ||
    "";

  const initials =
    fullName
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join("") || "";

  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? t("app.morning", "Good morning")
      : hour < 18
      ? t("app.afternoon", "Good afternoon")
      : t("app.evening", "Good evening");

  return { name: fullName || t("app.guest", "Guest"), initials, greeting, email: user?.email };
};
