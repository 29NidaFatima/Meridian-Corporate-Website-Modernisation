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
          className="inline-block rounded-lg bg-brand px-9 py-3 font-semibold text-white hover:bg-navy"
          href={overview}
        >
          BACK
        </Link>
      </div>
    </>
  );
}
