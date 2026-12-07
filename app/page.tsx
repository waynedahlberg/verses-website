import Image from "next/image";
import Link from "next/link";

const link =
  "cursor-pointer text-link underline underline-offset-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link";

const testflightUrl = process.env.TESTFLIGHT_PUBLIC_URL;

export default function Home() {
  return (
    <main className="flex min-h-full flex-1 flex-col bg-black text-white">
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-6 py-24">
        <Image
          src="/images/app-icon-256.png"
          alt=""
          width={256}
          height={256}
          className="size-20"
          priority
        />
        <h1 className="mt-6 text-5xl font-semibold tracking-tight">Verses</h1>
        <p className="mt-4 text-xl text-white/70">
          Read and listen to the Scriptures every day.
        </p>
        <p className="mt-3 text-xs font-medium text-white/30">
          Note: Verses is not affiliated with The Church of Jesus Christ of Latter-day Saints.
        </p>
        <nav aria-label="Site" className="mt-16 text-sm text-white/70">
          {testflightUrl ? (
            <>
              <a
                href={testflightUrl}
                className={link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Join TestFlight
              </a>
              {" · "}
            </>
          ) : null}
          <Link href="/privacy" className={link}>
            Privacy Policy
          </Link>
          {" · "}
          <Link href="/contact" className={link}>
            Contact
          </Link>
        </nav>
      </div>
    </main>
  );
}
