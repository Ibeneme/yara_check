import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "lucide-react";
import { reportLook, type ReportKind } from "./reportTypes";

interface ReportFormHeaderProps {
  kind: ReportKind;
  title: string;
  description?: string;
}

/** Banner at the top of each report form, in the colour of its category. */
const ReportFormHeader = ({ kind, title, description }: ReportFormHeaderProps) => {
  const { t } = useTranslation();
  const { icon: Icon, tile } = reportLook[kind];

  return (
    <div className="mb-4">
      <Link to="/submit-report" className="square-btn mb-4" aria-label={t("common.back", "Back")}>
        <ArrowLeft className="h-5 w-5 rtl:-scale-x-100" />
      </Link>
      <div className={`${tile} relative overflow-hidden rounded-[28px] p-6 sm:p-8`}>
        <div className="checker absolute inset-0" aria-hidden="true" />
        <div className="relative flex items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">{title}</h1>
            {description && <p className="mt-3 max-w-md leading-relaxed text-ink/75">{description}</p>}
          </div>
          <span className="surface-ink flex h-16 w-16 shrink-0 -rotate-6 items-center justify-center rounded-[22px]">
            <Icon className="h-7 w-7" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default ReportFormHeader;
