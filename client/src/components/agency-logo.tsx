import { agencyInitials, agencyLogo } from "@/lib/agency-logo";
import { koAgency } from "@/lib/korean-names";
import { cn } from "@/lib/utils";
import type { Launch } from "@/types/launch";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

// 로켓명 앞의 원형 기관 표시. 기관 이름이 글로도 보이는 곳에서는 decorative로 두 번 읽지 않게 한다.
export function AgencyLogo({
  launch,
  decorative = false,
  className,
}: {
  launch: Pick<Launch, "providerId" | "providerName" | "providerAbbrev">;
  decorative?: boolean;
  className?: string;
}) {
  const src = agencyLogo(launch.providerId);
  const initials = agencyInitials(launch.providerAbbrev, launch.providerName);
  if (!src && !initials) return null;
  const name = launch.providerName ? koAgency(launch.providerName) : (initials ?? "");

  return (
    <Avatar
      title={name}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": name })}
      className={cn("size-5 after:hidden", className)}
    >
      {/* 검정이나 남색 로고, 가로로 긴 글자 로고가 섞여 있어 흰 원에 비율을 지켜 담는다. */}
      {src && <AvatarImage src={src} alt="" className="bg-white object-contain p-0.5" />}
      {/* 로고가 있으면 늦게 그려서, 불러오는 동안 약자가 깜빡이지 않고 실패했을 때만 보이게 한다. */}
      <AvatarFallback delayMs={src ? 600 : undefined} className="text-[8px] font-bold text-foreground">
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
