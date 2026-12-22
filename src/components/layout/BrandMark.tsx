import yaraimage from "../../../public/yara.png";

const BrandMark = ({ className = "" }: { className?: string }) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-paper ring-1 ring-ink/10">
      <img src={yaraimage} alt="" className="h-7 w-7 object-contain" />
    </span>
    <span className="text-lg font-extrabold tracking-tight">YaraCheck</span>
  </span>
);

export default BrandMark;
