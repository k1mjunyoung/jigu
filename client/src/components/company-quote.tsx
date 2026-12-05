import type { SpaceCompany } from "@/lib/space-companies";

// 위젯 101px 안에 시세 상자와 TradingView 표시 줄이 들어간다. 표시 줄은 이용 조건이라 지우지 않는다.
export function CompanyQuote({ company }: { company: SpaceCompany }) {
  return (
    <iframe
      src={`/tradingview-quote.html?symbol=${company.symbol}`}
      title={`${company.name} 시세`}
      loading="lazy"
      className="block h-[101px] w-full border-0 [color-scheme:normal]"
    />
  );
}
