import type { Locale } from "@/lib/i18n";
import type { LegalPage } from "./types";
import { privacyEn } from "./privacy-en";
import { privacyDe } from "./privacy-de";
import { impressumEn } from "./impressum-en";
import { impressumDe } from "./impressum-de";

export type { LegalPage, LegalSection } from "./types";

export const privacyPolicy: Record<Locale, LegalPage> = {
  en: privacyEn,
  de: privacyDe,
};

export const impressum: Record<Locale, LegalPage> = {
  en: impressumEn,
  de: impressumDe,
};
