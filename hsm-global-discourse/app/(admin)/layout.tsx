import Link from "next/link";
import ImigongoMark from "@/components/ImigongoMark";

const items = [
  "Dashboard", "Users", "Publications", "Academy", "Debate",
  "Public Speaking", "MUN", "Submissions", "Certificates",
  "News", "Events", "AI", "System Settings",
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-ink text-paper">
      <aside className="hidden w-64 shrink-0 border-r border-paper/15 md:block">
        <div className="flex items-center gap-2 border-b border-paper/15 px-6 py-5">
          <ImigongoMark className="h-6 w-6" />
          <span className="font-mono text-xs uppercase tracking-widest">Admin</span>
        </div>
        <nav className="px-3 py-4">
          {items.map((item) => (
            <Link
              key={item}
              href="/admin"
              className="block rounded px-3 py-2 text-sm text-paper/80 transition-colors hover:bg-paper hover:text-ink"
            >
              {item}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 bg-paper px-8 py-10 text-charcoal">{children}</main>
    </div>
  );
}
