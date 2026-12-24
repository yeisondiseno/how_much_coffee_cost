"use client";

// React
import { useState } from "react";
// Libraries
import { useTranslations } from "next-intl";
// Hooks
import { useCoffeeCalcStore } from "@/components/coffee-calc/use-coffee-calc-store";
// Utils
import { formatAmountForLocale } from "@/components/coffee-calc/coffee-calc.utils";
// Constants
import {
  CURRENCY_SYMBOLS,
  getCupPrice,
  getHabitCost,
  type ExchangeRates,
} from "@/lib/coffee-calc-data";

type CoffeeCalcHabitCardProps = Readonly<{
  rates: ExchangeRates;
}>;

export const CoffeeCalcHabitCard = ({ rates }: CoffeeCalcHabitCardProps) => {
  // Hooks
  const t = useTranslations("CoffeeCalc");
  const { currency, selectedCoffee, customPrice } = useCoffeeCalcStore();

  // State
  const [cupsInput, setCupsInput] = useState("5");
  const [homeInput, setHomeInput] = useState("");

  // Values
  const cups = Math.max(Number.parseFloat(cupsInput) || 0, 0);
  const homePrice = Number.parseFloat(homeInput);
  const cupPrice = getCupPrice(selectedCoffee, currency, customPrice, rates);
  const cost = getHabitCost(cups, cupPrice);
  const saving =
    homePrice >= 0 ? cost.year - getHabitCost(cups, homePrice).year : 0;

  const money = (value: number) =>
    CURRENCY_SYMBOLS[currency] + formatAmountForLocale(value, currency);

  return (
    <section className="coffee-calc-card" aria-labelledby="coffee-habit-title">
      <h2 id="coffee-habit-title" className="coffee-calc-habit-title">
        {t("habitTitle")}
      </h2>
      <p className="coffee-calc-habit-intro">{t("habitIntro")}</p>

      <div className="coffee-calc-input-group">
        <label className="coffee-calc-input-label" htmlFor="coffee-habit-cups">
          {t("habitCups")}
        </label>
        <input
          id="coffee-habit-cups"
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          className="coffee-calc-number-input"
          value={cupsInput}
          onChange={(e) => setCupsInput(e.target.value)}
        />
      </div>

      <div className="coffee-calc-input-group">
        <label className="coffee-calc-input-label" htmlFor="coffee-habit-home">
          {t("habitHome")} · {currency}
        </label>
        <input
          id="coffee-habit-home"
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          className="coffee-calc-number-input"
          value={homeInput}
          onChange={(e) => setHomeInput(e.target.value)}
        />
      </div>

      <output
        htmlFor="coffee-habit-cups coffee-habit-home"
        className="coffee-calc-habit-result"
      >
        <span>
          {t("habitMonth")} <strong>{money(cost.month)}</strong>
        </span>
        <span>
          {t("habitYear")} <strong>{money(cost.year)}</strong>
        </span>
        {saving > 0 ? (
          <span>
            {t("habitSaving")} <strong>{money(saving)}</strong>
          </span>
        ) : null}
      </output>
      <p className="coffee-calc-result-detail">
        {t("habitBasis", {
          price: money(cupPrice),
          type: t(`coffeeNames.${selectedCoffee}`),
        })}
      </p>
    </section>
  );
};
