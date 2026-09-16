import { getDictionary } from "@/app/[lang]/dictionaries";

export async function WipBanner() {
  const dict = await getDictionary();
  if (!dict.wipBanner) return null;
  return (
    <div
      data-wip-banner
      data-cursor-label={dict.cursor.banner}
      className="bg-seal text-paper sticky top-0 z-50 flex h-(--wip-h) items-center justify-center px-4 text-center">
      <p className="m-0 font-mono text-[11px] tracking-[.16em] text-pretty uppercase sm:text-[12px]">
        {dict.wipBanner}
      </p>
    </div>
  );
}
