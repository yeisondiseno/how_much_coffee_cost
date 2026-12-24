// Libraries
import { getFormatter, getTranslations } from "next-intl/server";
// Utils
import {
  COFFEE_PRICES_USD,
  COFFEE_TYPES,
  type ExchangeRates,
} from "@/lib/coffee-calc-data";

const TABLE_CURRENCIES = ["USD", "EUR", "GBP"] as const;

const formatPrice = (local: number, currency: string) => {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return formatter.format(local);
};

type CoffeeCalcPriceTableProps = Readonly<{
  rates: ExchangeRates;
  ratesUpdatedAt: string;
}>;

export const CoffeeCalcPriceTable = async ({
  rates,
  ratesUpdatedAt,
}: CoffeeCalcPriceTableProps) => {
  const format = await getFormatter();
  const t = await getTranslations("CoffeeCalc");

  return (
    <div className="coffee-calc-seo-table-wrap">
      <table className="coffee-calc-seo-table">
        <caption>{t("comparisonCaption")}</caption>
        <thead>
          <tr>
            <th scope="col">{t("comparisonDrink")}</th>
            {TABLE_CURRENCIES.map((currency) => (
              <th key={currency} scope="col">
                {currency}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COFFEE_TYPES.map((coffee) => (
            <tr key={coffee.id}>
              <th scope="row">{t(`coffeeNames.${coffee.nameKey}`)}</th>
              {TABLE_CURRENCIES.map((currency) => (
                <td key={currency}>
                  {formatPrice(
                    COFFEE_PRICES_USD[coffee.id] * rates[currency],
                    currency,
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="coffee-calc-result-detail">
        {t("ratesAsOf", {
          date: format.dateTime(new Date(ratesUpdatedAt), {
            dateStyle: "long",
            timeZone: "UTC",
          }),
        })}{" "}
        {/* Attribution required by the free rate feed. */}
        <a href="https://www.exchangerate-api.com">
          Rates By Exchange Rate API
        </a>
      </p>
    </div>
  );
};
