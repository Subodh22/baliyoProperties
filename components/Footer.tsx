export default function Footer() {
  return (
    <footer className="bg-background border-t border-border px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <span className="font-mono text-[11px] text-text-muted tracking-[2px] uppercase">
          Baliyo
        </span>
        <span className="font-mono text-[11px] text-text-muted tracking-[2px] uppercase">
          Melbourne, VIC
        </span>
        <span className="font-mono text-[11px] text-text-muted tracking-[2px] uppercase">
          2026
        </span>
      </div>
    </footer>
  );
}
