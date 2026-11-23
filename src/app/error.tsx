"use client";

import Link from "next/link";
import { AlertTriangle, LayoutDashboard, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <div className="panel chamfer-corner relative w-full max-w-lg border border-[var(--border-strong)] bg-card/90 p-8 text-center shadow-2xl backdrop-blur-md">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--danger)] bg-[var(--danger-bg)] text-[var(--danger)] shadow-[0_0_20px_rgba(248,113,113,0.3)]">
          <AlertTriangle className="h-7 w-7 animate-pulse" />
        </div>

        <div className="mb-2 font-sf text-xs font-bold tracking-widest text-[var(--danger)] uppercase">
          STELLAR WARP ANOMALY // 500
        </div>

        <h1 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
          은하열차 신호에 이상이 감지되었습니다
        </h1>

        <p className="mt-2 text-xs leading-5 text-[var(--text-3)]">
          브릿지 통신 중 예기치 않은 우주 전파 간섭이 발생했습니다. 신호를 재설정하거나 메인 데크로 복귀하십시오.
        </p>

        {error.digest && (
          <div className="mt-3 rounded-md border border-[var(--border)] bg-muted/50 p-2 font-mono text-[11px] text-[var(--text-3)]">
            SIGNAL DIGEST: {error.digest}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="default"
            onClick={() => reset()}
            className="flex items-center gap-2 shadow-[0_0_12px_var(--gold-glow)]"
          >
            <RefreshCw className="h-4 w-4" />
            <span>신호 재연결 시도</span>
          </Button>
          <Button asChild variant="outline" size="default">
            <Link href="/dashboard" className="flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" />
              <span>대시보드로 복귀</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
