const lastUpdated = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
}).format(new Date(process.env.BUILD_TIME || new Date()));

export default function Footer() {
  return (
    <footer className="w-full border-t border-[var(--border)]">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-5 sm:px-8 lg:px-12 py-8 font-mono text-xs text-[var(--muted-subtle)]">
        <p>© 2026 Christian Abendan. All Rights Reserved.</p>
        <p>Updated: {lastUpdated}</p>
      </div>
    </footer>
  );
}
