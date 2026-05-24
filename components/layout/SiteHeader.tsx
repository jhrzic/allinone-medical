import Link from "next/link";
import { PRIMARY_NAV, SITE, type NavKey } from "@/lib/constants";

type SiteHeaderProps = {
  activeNav?: NavKey;
};

const activeClass = "border-b-2 border-[#005ea6] pb-0.5 text-[#005ea6]";

export function SiteHeader({ activeNav }: SiteHeaderProps) {
  return (
    <>
      <div className="flex flex-col gap-2 bg-[#0c2340] px-4 py-2.5 text-xs font-medium tracking-wide text-white sm:flex-row sm:items-center sm:justify-between">
        <div className="sr-only text-[#0c2340]">
          allinone-medical.com — South Florida medical equipment rental and support
        </div>
        <div>📍 {SITE.region}</div>
        <motionlessPhoneLink />
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white shadow-sm">
        <div className="mx-auto flex min-h-[4.5rem] max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="shrink-0 text-lg font-black leading-none tracking-tighter text-[#0c2340]"
          >
            {SITE.shortName}{" "}
            <span className="block text-xs font-bold tracking-normal text-slate-500">
              {SITE.tagline}
            </span>
          </Link>

          <nav className="hidden flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-wider text-slate-600 xl:flex">
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={
                  activeNav === item.key
                    ? activeClass
                    : "transition hover:text-[#005ea6]"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={SITE.phoneHref}
              className="hidden items-center justify-center rounded-lg border-2 border-[#c5a028] bg-amber-50 px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider text-[#0c2340] transition hover:bg-amber-100 sm:inline-flex"
            >
              Call Now
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#005ea6] px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-blue-800"
            >
              Request Equipment
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

function motionlessPhoneLink() {
  return (
    <div>
      📞{" "}
      <a
        href={SITE.phoneHref}
        className="font-bold text-teal-300 underline hover:text-teal-200"
      >
        {SITE.phone}
      </a>
    </div>
  );
}
