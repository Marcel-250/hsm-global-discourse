import Link from "next/link";
import ImigongoMark from "@/components/ImigongoMark";
import ImigongoFrieze from "@/components/ImigongoFrieze";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-6 py-16">
        <Link href="/" className="mx-auto flex items-center gap-2 text-ink">
          <ImigongoMark className="h-8 w-8" />
        </Link>
        {children}
      </div>
      <ImigongoFrieze tiles={40} height={14} className="h-4 w-full" />
    </div>
  );
}
