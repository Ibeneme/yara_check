import { User } from "lucide-react";

const Avatar = ({ initials, className = "h-11 w-11 text-sm" }: { initials: string; className?: string }) => (
  <span className={`tile-yellow inline-flex shrink-0 items-center justify-center rounded-full font-bold ${className}`}>
    {initials || <User className="h-[45%] w-[45%]" />}
  </span>
);

export default Avatar;
