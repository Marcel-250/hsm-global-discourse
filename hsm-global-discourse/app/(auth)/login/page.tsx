import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="mt-10">
      <h1 className="text-center text-2xl font-semibold text-ink">Log in</h1>
      <form className="mt-8 space-y-4">
        <div>
          <label className="eyebrow" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="mt-2 w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="eyebrow" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="mt-2 w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
            placeholder="••••••••"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-ink py-3 font-mono text-xs uppercase tracking-widest text-paper transition-opacity hover:opacity-85"
        >
          Log in
        </button>
      </form>
      <button className="mt-3 w-full border border-line py-3 font-mono text-xs uppercase tracking-widest text-charcoal transition-colors hover:border-ink">
        Continue with Google
      </button>
      <p className="mt-6 text-center text-sm text-charcoal/70">
        No account yet?{" "}
        <Link href="/register" className="text-ink underline underline-offset-4">
          Register
        </Link>
      </p>
    </div>
  );
}
