import ImigongoFrieze from "@/components/ImigongoFrieze";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-ink text-paper">
      <ImigongoFrieze tiles={40} height={20} inverted className="h-5 w-full" />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-lg font-semibold">HSM Global Discourse</p>
          <p className="mt-3 max-w-xs text-sm text-paper/70">
            A home for Model UN, debate, and public speaking — built for
            students who want their work to hold up outside the classroom.
          </p>
        </div>

        <div>
          <p className="eyebrow text-paper/60">Learn</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li><a href="/academy" className="hover:text-paper">Academy</a></li>
            <li><a href="/mun" className="hover:text-paper">Model United Nations</a></li>
            <li><a href="/publications" className="hover:text-paper">Publications</a></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-paper/60">Organization</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li><a href="/about" className="hover:text-paper">About</a></li>
            <li><a href="/news" className="hover:text-paper">News</a></li>
            <li><a href="/events" className="hover:text-paper">Events</a></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-paper/60">Verify</p>
          <p className="mt-3 text-sm text-paper/80">
            Check a certificate at{" "}
            <span className="font-mono text-paper">/verify/[id]</span>
          </p>
        </div>
      </div>
      <div className="border-t border-paper/15 py-5 text-center font-mono text-xs uppercase tracking-widest text-paper/50">
        © {new Date().getFullYear()} HSM Global Discourse
      </div>
    </footer>
  );
}
