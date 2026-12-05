import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { AgencyKey, Filter, Period } from "@/lib/home-view";

const AGENCIES: [AgencyKey, string][] = [
  ["all", "전체"],
  ["spacex", "스페이스X"],
  ["rocketlab", "로켓 랩"],
  ["china", "중국"],
  ["other", "그 밖"],
];

const PERIODS: [Period, string][] = [
  ["all", "전체 기간"],
  ["week", "7일"],
  ["month", "30일"],
];

// 기간은 앞으로의 날짜라서 지난 발사에서는 보여주지 않는다.
export function FilterBar({ filter, onChange, showPeriod }: {
  filter: Filter;
  onChange: (filter: Filter) => void;
  showPeriod: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <ToggleGroup type="single" variant="outline" size="sm" spacing={0} value={filter.agency}
        onValueChange={(v) => v && onChange({ ...filter, agency: v as AgencyKey })}>
        {AGENCIES.map(([value, label]) => (
          <ToggleGroupItem key={value} value={value}>{label}</ToggleGroupItem>
        ))}
      </ToggleGroup>
      {showPeriod && (
        <ToggleGroup type="single" variant="outline" size="sm" spacing={0} value={filter.period}
          onValueChange={(v) => v && onChange({ ...filter, period: v as Period })}>
          {PERIODS.map(([value, label]) => (
            <ToggleGroupItem key={value} value={value}>{label}</ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}
      <Toggle variant="outline" size="sm" pressed={filter.hideUndated}
        onPressedChange={(hideUndated) => onChange({ ...filter, hideUndated })}>
        날짜 미정 숨기기
      </Toggle>
    </div>
  );
}
