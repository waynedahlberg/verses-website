import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-6 py-24">
      <h1 className="text-5xl font-semibold tracking-tight">Verses</h1>
      <p className="mt-4 text-xl text-quiet">A scripture reader.</p>
      <p className="mt-16 text-sm text-quiet">
        <Link href="/privacy" className="text-link underline underline-offset-2">
          Privacy Policy
        </Link>
        {" · "}
        <Link href="/contact" className="text-link underline underline-offset-2">
          Contact
        </Link>
      </p>
    </main>
  );
}
