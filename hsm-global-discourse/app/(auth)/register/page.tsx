import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="mt-10">
      <h1 className="text-center text-2xl font-semibold text-ink">Create your account</h1>
      <form className="mt-8 space-y-4">
        <div>
          <label className="eyebrow" htmlFor="name">Full name</label>
          <input
            id="name"
            type="text"
            className="mt-2 w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
          />
        </div>
        <div>
          <label className="eyebrow" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="mt-2 w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
          />
        </div>
        <div>
          <label className="eyebrow" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="mt-2 w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-ink py-3 font-mono text-xs uppercase tracking-widest text-paper transition-opacity hover:opacity-85"
        >
          Create account
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-charcoal/70">
        Already registered?{" "}
        <Link href="/login" className="text-ink underline underline-offset-4">
          Log in
        </Link>
      </p>
    </div>
  );
}
