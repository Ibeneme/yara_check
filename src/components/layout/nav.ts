import { FileText, FolderSearch, LifeBuoy, ShieldCheck } from "lucide-react";

/** Main destinations, shared by the landing nav, the app bar and the phone dock. */
export const navItems = [
  { to: "/my-reports", key: "header.myReports", label: "My Reports", icon: FolderSearch },
  { to: "/verify-item", key: "header.verifyItem", label: "Verify", icon: ShieldCheck },
  { to: "/submit-report", key: "header.submitReport", label: "Submit Report", icon: FileText },
  { to: "/support", key: "header.support", label: "Support", icon: LifeBuoy },
];

/** Pages that use the public site frame (floating nav + footer) instead of the app frame. */
export const marketingPaths = ["/", "/privacy", "/terms", "/cookies"];
