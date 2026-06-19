export function CanvasLoader() {
  return (
    <div
      className="flex h-full min-h-[200px] w-full items-center justify-center bg-slate-900/50"
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-pulse rounded-lg bg-cyan-500/20 ring-2 ring-cyan-500/40" />
        <span className="text-xs font-medium text-cyan-400/70">Loading visualization</span>
      </div>
    </div>
  );
}
