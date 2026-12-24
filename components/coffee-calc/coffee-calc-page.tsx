// Components (local)
import { CoffeeCalcAd } from "@/components/coffee-calc/coffee-calc-ad";
import { CoffeeCalcConverterCard } from "@/components/coffee-calc/coffee-calc-converter-card";
import {
  coffeeCalcDmSans,
  coffeeCalcPlayfair,
} from "@/components/coffee-calc/coffee-calc-fonts";
import { CoffeeCalcFooter } from "@/components/coffee-calc/coffee-calc-footer";
import { CoffeeCalcFunFact } from "@/components/coffee-calc/coffee-calc-fun-fact";
import { CoffeeCalcHabitCard } from "@/components/coffee-calc/coffee-calc-habit-card";
import { CoffeeCalcHero } from "@/components/coffee-calc/coffee-calc-hero";
import { CoffeeCalcLangBar } from "@/components/coffee-calc/coffee-calc-lang-bar";
import { CoffeeCalcSeoBlock } from "@/components/coffee-calc/coffee-calc-seo-block";
// Libraries
import { getExchangeRates } from "@/lib/exchange-rates";
// Utils
import { cn } from "@/lib/utils";
// Styles
import "./coffee-calc.css";

export async function CoffeeCalcPage() {
  const { rates, updatedAt } = await getExchangeRates();

  return (
    <main
      className={cn(
        "coffee-calc-page",
        coffeeCalcPlayfair.variable,
        coffeeCalcDmSans.variable,
      )}
    >
      <CoffeeCalcLangBar />
      <CoffeeCalcHero />
      <CoffeeCalcConverterCard rates={rates} />
      <CoffeeCalcHabitCard rates={rates} />
      <CoffeeCalcAd slot="4872820829" />
      <CoffeeCalcFunFact />
      <CoffeeCalcSeoBlock rates={rates} ratesUpdatedAt={updatedAt} />
      <CoffeeCalcAd slot="2403493591" />
      <CoffeeCalcFooter />
    </main>
  );
}
