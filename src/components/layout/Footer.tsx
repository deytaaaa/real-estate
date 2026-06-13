import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 bg-[var(--color-ink)] text-[var(--color-mist)]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="font-[var(--font-display)] text-3xl leading-none">
              Crown &amp; Stone
            </div>
            <p className="mt-4 text-sm leading-6 text-[rgba(232,228,223,0.82)]">
              Premium real estate experiences—editorial, intentional, and built for
              clarity.
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em]">
              Quick Links
            </div>
            <ul className="mt-4 grid gap-3 text-sm">
              <li>
                <Link className="hover:underline" href="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/properties">
                  Properties
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em]">
              Contact
            </div>
            <div className="mt-4 grid gap-2 text-sm text-[rgba(232,228,223,0.86)]">
              <div>+1 (555) 014-2030</div>
              <div>hello@crownandstone.example</div>
              <div>88 Atelier Blvd, Lakeside</div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-sm text-[rgba(232,228,223,0.7)]">
          © {new Date().getFullYear()} Crown &amp; Stone Real Estate. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}

