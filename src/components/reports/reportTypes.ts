import { Briefcase, Car, Home, PawPrint, ShieldAlert, Smartphone, User, UserCheck } from "lucide-react";

/** Icon and pastel for each report category, so a category looks the same everywhere. */
export const reportLook = {
  person: { icon: User, tile: "tile-lilac" },
  device: { icon: Smartphone, tile: "tile-mint" },
  pet: { icon: PawPrint, tile: "tile-pink" },
  vehicle: { icon: Car, tile: "tile-sky" },
  account: { icon: ShieldAlert, tile: "tile-peach" },
  reputation: { icon: UserCheck, tile: "tile-yellow" },
  household: { icon: Home, tile: "tile-lime" },
  personal: { icon: Briefcase, tile: "tile-lavender" },
} as const;

export type ReportKind = keyof typeof reportLook;
