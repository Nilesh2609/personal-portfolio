import { LanguageToggle } from "@/components/language-toggle";
import { getDictionary, getLocale } from "@/app/[lang]/dictionaries";

export async function LanguageSwitch({ compact = false }: { compact?: boolean }) {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <LanguageToggle
      locale={locale}
      labels={{ en: dict.language.en, de: dict.language.de }}
      ariaLabel={dict.language.label}
      compact={compact}
    />
  );
}
