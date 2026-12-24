import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { FAQ_LOCALES, loadFaqMessages, resolveFaqLocale } from "@/lib/faq/messages";
import { BASE_URL } from "@/lib/config";

const buildAlternates = (locale: string) => ({
  canonical: `${BASE_URL}/${resolveFaqLocale(locale)}/faq`,
  languages: {
    "x-default": `${BASE_URL}/${routing.defaultLocale}/faq`,
    ...Object.fromEntries(
      FAQ_LOCALES.map((loc) => [loc, `${BASE_URL}/${loc}/faq`]),
    ),
  },
});

export const getFaqPageMetadata = async (locale: string): Promise<Metadata> => {
  const faq = await loadFaqMessages(locale);

  return {
    title: faq.metadataTitle,
    description: faq.metadataDescription,
    alternates: buildAlternates(locale),
  };
};
