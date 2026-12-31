import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap py-16">
      <h1>Page not found</h1>
      <Link href="/" className="underline">
        Return to About Us
      </Link>
    </div>
  );
}
