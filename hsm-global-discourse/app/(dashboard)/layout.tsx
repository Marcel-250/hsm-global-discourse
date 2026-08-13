import Link from "next/link";
import ImigongoMark from "@/components/ImigongoMark";

const items = [
  "Overview", "My Profile", "My Learning", "My Submissions",
  "My Publications", "My MUN", "My Certificates", "Account Settings",
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-paper">
      <aside className="hidden w-64 shrink-0 border-r border-line bg-mist/40 md:block">
        <div className="flex items-center gap-2 border-b border-line px-6 py-5">
          <ImigongoMark className="h-6 w-6 text-ink" />
          <span className="font-mono text-xs uppercase tracking-widest text-ink">My Dashboard</span>
        </div>
        <nav className="px-3 py-4">
          {items.map((item) => (
            <Link
              key={item}
              href="/dashboard"
              className="block rounded px-3 py-2 text-sm text-charcoal transition-colors hover:bg-ink hover:text-paper"
            >
              {item}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 px-8 py-10">{children}</main>
    </div>
  );
}
