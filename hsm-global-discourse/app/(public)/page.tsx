import Link from "next/link";
import ImigongoFrieze from "@/components/ImigongoFrieze";

const areas = [
  {
    name: "Model United Nations",
    copy: "Research countries, draft position papers, and argue resolutions in simulated committee sessions.",
  },
  {
    name: "Debate",
    copy: "Build arguments, gather evidence, and practice rebuttal and cross-examination under real time pressure.",
  },
  {
    name: "Public Speaking",
    copy: "Structure a speech, work the room, and take feedback that actually changes how you speak next time.",
  },
  {
    name: "Research",
    copy: "Turn a rough idea into a properly sourced paper, with an editor's eye on every draft.",
  },
];

const articles = [
  {
    title: "Why Small Delegations Win Big Committees",
    category: "MUN Resources",
  },
  {
    title: "The Rebuttal Most Debaters Skip",
    category: "Debate",
  },
  {
    title: "Reading a Room Before You Speak",
    category: "Public Speaking",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-[1.3fr_1fr] md:py-32">
          <div>
            <p className="eyebrow text-paper/60">HSM Global Discourse</p>
            <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.05] text-paper md:text-6xl">
              Argue better. Write better. Represent your country like you mean it.
            </h1>
            <p className="mt-6 max-w-md text-paper/75">
              A training ground and publication home for Model United Nations,
              debate, and public speaking — where practice turns into a
              portfolio.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="bg-paper px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-opacity hover:opacity-80"
              >
                Join HSM Global Discourse
              </Link>
              <Link
                href="/mun"
                className="border border-paper/40 px-6 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:border-paper"
              >
                See current MUN session
              </Link>
            </div>
          </div>

          {/* Signature motif, scaled large, as the hero's visual anchor */}
          <div className="hidden self-center md:block">
            <ImigongoFrieze tiles={5} height={90} className="w-full" />
            <ImigongoFrieze tiles={5} height={90} inverted className="mt-2 w-full" />
            <ImigongoFrieze tiles={5} height={90} className="mt-2 w-full" />
          </div>
        </div>
        <ImigongoFrieze tiles={40} height={22} className="h-6 w-full" />
      </section>

      {/* What is HSM */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="eyebrow">What is HSM Global Discourse</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">
          A single home for the work of arguing well — training, sessions,
          and a public record of what you've made.
        </h2>
        <p className="mt-5 max-w-2xl text-charcoal/80">
          Most training happens once and disappears. Here, every position
          paper, speech, and resolution you write becomes part of a portfolio
          — reviewed, certified, and visible under your name.
        </p>
      </section>

      <ImigongoFrieze tiles={32} height={16} className="h-4 w-full" />

      {/* Our Areas */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="eyebrow">Our Areas</p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Four disciplines, one method.</h2>
        <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-4">
          {areas.map((area) => (
            <div key={area.name} className="bg-paper p-6">
              <h3 className="font-display text-lg font-semibold text-ink">{area.name}</h3>
              <p className="mt-3 text-sm text-charcoal/75">{area.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <ImigongoFrieze tiles={32} height={16} inverted className="h-4 w-full" />

      {/* Latest Articles */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Latest Articles</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">From the publication desk.</h2>
          </div>
          <Link href="/publications" className="hidden font-mono text-xs uppercase tracking-widest text-ink underline underline-offset-4 md:block">
            View all
          </Link>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {articles.map((article) => (
            <article key={article.title} className="border-t-2 border-ink pt-4">
              <p className="eyebrow text-charcoal/60">{article.category}</p>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-ink">
                {article.title}
              </h3>
            </article>
          ))}
        </div>
      </section>

      {/* Upcoming MUN */}
      <section className="bg-mist py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow">Upcoming MUN</p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold md:text-4xl">
            Check back for the next session's committees and topics.
          </h2>
          <Link
            href="/mun"
            className="mt-8 inline-block border border-ink px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            View MUN page
          </Link>
        </div>
      </section>

      {/* Join CTA */}
      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className="mx-auto max-w-2xl text-3xl font-semibold md:text-4xl">
          Your first position paper starts with one account.
        </h2>
        <Link
          href="/register"
          className="mt-8 inline-block bg-ink px-8 py-4 font-mono text-xs uppercase tracking-widest text-paper transition-opacity hover:opacity-85"
        >
          Create your account
        </Link>
      </section>
    </>
  );
}
