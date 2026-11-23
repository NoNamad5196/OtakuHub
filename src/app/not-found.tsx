import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <div className="panel chamfer-corner relative w-full max-w-lg border border-[var(--border-strong)] bg-card/90 p-8 text-center shadow-2xl backdrop-blur-md">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--accent)] shadow-[0_0_20px_var(--gold-glow)]">
          <Compass className="h-7 w-7 animate-pulse" />
        </div>

        <div className="mb-2 font-sf text-xs font-bold tracking-widest text-[var(--hologram)] uppercase">
          WARP ROUTE LOST // 404
        </div>

        <h1 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
          지정되지 않은 성간 좌표입니다
        </h1>

        <p className="mt-2 text-xs leading-5 text-[var(--text-3)]">
          은하열차가 등록되지 않은 우주 항로에 진입했습니다. 메인 스타차트 대시보드로 복귀하여 안전한 궤도로 재진입하십시오.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="default" className="shadow-[0_0_12px_var(--gold-glow)]">
            <Link href="/dashboard" className="flex items-center gap-2">
              <span>은하열차 대시보드로 복귀</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="default">
            <Link href="/calendar">스타차트 확인</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
