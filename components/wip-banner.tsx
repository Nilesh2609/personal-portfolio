import { getDictionary } from "@/app/[lang]/dictionaries";

export async function WipBanner() {
  const dict = await getDictionary();
  return (
    <div className="bg-seal text-paper px-4 py-2 text-center">
      <p className="m-0 font-mono text-[10px] tracking-[.16em] text-pretty uppercase sm:text-[11px]">
        {dict.wipBanner}
      </p>
    </div>
  );
}
