export function GridBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-radial-brand" />
      <div className="absolute -top-44 right-[-10%] h-[420px] w-[420px] rounded-full bg-brand-600/10 dark:bg-brand-500/10 blur-[110px]" />
      <div className="absolute top-1/3 left-[-8%] h-[320px] w-[320px] rounded-full bg-brand-400/10 dark:bg-brand-700/10 blur-[100px]" />
    </div>
  );
}
