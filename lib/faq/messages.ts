import { hasLocale } from "next-intl";
import type { FaqMessages } from "@/lib/faq/types";
import { routing } from "@/i18n/routing";

/** Other locales fall back to English and point their canonical there. */
export const FAQ_LOCALES = ["en", "es"] as const;

export const resolveFaqLocale = (locale: string) =>
  hasLocale(FAQ_LOCALES, locale) ? locale : routing.defaultLocale;

export const loadFaqMessages = async (locale: string): Promise<FaqMessages> => {
  return (await import(`../../public/messages/faq/${resolveFaqLocale(locale)}.json`))
    .default as FaqMessages;
};
