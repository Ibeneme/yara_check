import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

const NotFound = () => {
  const { t } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="app-page flex min-h-[70vh] items-center justify-center">
      <div className="text-center">
        <h1 className="app-title mb-4">
          {t("notFound.title")}
        </h1>
        <p className="mb-6 text-lg text-muted-foreground">{t("notFound.message")}</p>
        <a
          href="/"
          className="inline-flex h-14 items-center rounded-full bg-primary px-8 font-semibold text-primary-foreground"
        >
          {t("notFound.returnHome")}
        </a>
      </div>
    </div>
  );
};

export default NotFound;
