import Link from "next/link";
import { overview } from "@/data/navigation";
export default function DetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <div className="mt-10 text-center">
        <Link
          className="inline-block rounded-full bg-navy px-7 py-3 font-semibold text-white hover:bg-brand"
          href={overview}
        >
          ← Back to Product &amp; Services
        </Link>
      </div>
    </>
  );
}
