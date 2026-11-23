import { Radio } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <div className="panel chamfer-corner relative flex w-full max-w-sm flex-col items-center border border-[var(--border-strong)] bg-card/85 p-8 text-center shadow-2xl backdrop-blur-md">
        <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--hologram)] bg-[var(--hologram-bg)] text-[var(--hologram)] shadow-[0_0_24px_var(--cyan-glow)]">
          <Radio className="h-7 w-7 animate-pulse" />
          <span className="absolute -inset-1 rounded-2xl border border-[var(--hologram)]/40 animate-ping" />
        </div>

        <div className="font-sf text-xs font-bold tracking-widest text-[var(--hologram)] uppercase">
          ASTRAL EXPRESS // TRANSIT
        </div>

        <h2 className="mt-1 text-base font-extrabold text-foreground">
          워프 도약 준비 중...
        </h2>

        <p className="mt-1.5 font-mono text-xs text-[var(--text-3)]">
          CALIBRATING ORBITAL TELEMETRY
        </p>

        <div className="mt-5 h-1.5 w-48 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-24 rounded-full bg-gradient-to-r from-[var(--hologram)] via-[var(--accent)] to-[var(--hologram)] [animation:pipe-beam_1.5s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
