# HSM Global Discourse

## Run it locally (VS Code)

**Important:** this is a Next.js app, not static HTML — the "Live Server"
extension won't work on it (it only serves plain HTML/CSS/JS files, and this
project needs Node to compile React). Use the built-in dev server instead:

1. Unzip this project and open the folder in VS Code.
2. Open a terminal in VS Code (`` Ctrl+` `` / `` Cmd+` ``).
3. Install dependencies:
   ```
   npm install
   ```
4. Start the dev server:
   ```
   npm run dev
   ```
5. Open **http://localhost:3000** in your browser. Any file you save will
   hot-reload automatically — no extension needed.

You'll need [Node.js](https://nodejs.org) 18.17+ installed on your machine
first (check with `node -v`).

## What's here so far

- `app/(public)/` — the public site, with the homepage fully built out
  using the Imigongo-inspired design (frieze dividers, black/white palette).
- `app/(auth)/` — login/register stubs.
- `app/(dashboard)/` — user dashboard shell with sidebar.
- `app/(admin)/` — admin shell with sidebar.
- `app/api/health` — one working example API route.
- `components/ImigongoFrieze.tsx` / `ImigongoMark.tsx` — the two reusable
  motifs generated from real triangle/spiral geometry.

Everything else from the full structure we planned (publications, academy,
MUN workspace, certificates, database, AI routes) is not built yet — this
is the skeleton with the design system proven out on the homepage.
