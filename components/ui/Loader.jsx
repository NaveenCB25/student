export function Loader({ label = 'Loading your study workspace...' }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[28px] border border-border bg-surface/50 p-12 text-center">
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 rounded-full border-4 border-border" />
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-primary border-t-transparent shadow-[0_0_18px_rgba(0,229,255,0.25)]" />
      </div>
      <p className="mt-5 text-sm font-medium text-textSecondary">{label}</p>
    </div>
  );
}
