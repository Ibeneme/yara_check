import React from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Globe, Check } from "lucide-react";

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
  { code: "ar", name: "العربية", flag: "🇸🇦" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const activeCode = (i18n.language || "en").split("-")[0];
  const currentLanguage =
    languages.find((lang) => lang.code === activeCode) || languages[0];

  const changeLanguage = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-9 gap-1.5 px-2.5 rounded-full bg-secondary/70 hover:bg-secondary text-foreground border border-border/60 transition-all"
        >
          <Globe className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs font-medium uppercase text-foreground">
            {currentLanguage.code}
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-52 p-1.5 rounded-2xl bg-popover text-popover-foreground shadow-lg border border-border"
      >
        {languages.map((language) => {
          const isActive = i18n.language === language.code;

          return (
            <DropdownMenuItem
              key={language.code}
              onClick={() => changeLanguage(language.code)}
              className={`flex items-center gap-3 px-3 py-2 cursor-pointer rounded-xl text-sm transition-colors ${
                isActive ? "bg-secondary font-medium" : "hover:bg-secondary/70"
              }`}
            >
              <span className="text-lg">{language.flag}</span>
              <div className="flex-1 text-foreground">{language.name}</div>
              {isActive && <Check className="h-4 w-4 text-emerald-500" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;
