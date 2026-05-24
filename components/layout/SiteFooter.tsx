import Link from "next/link";
import { FOOTER_QUICK_LINKS, SITE } from "@/lib/constants";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 text-sm sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="mb-2 font-black uppercase tracking-tight text-[#0c2340]">
            {SITE.name}
          </p>
          <p className="leading-relaxed text-slate-600">
            Medical equipment rental and support in South Florida. Lead requests
            by phone or form—this site is not a retail checkout at launch.
          </p>
        </motionlessFooterBrand>
        <div>
          <p className="mb-2 font-bold text-[#0c2340]">Contact</p>
          <p className="text-slate-600">
            <a
              href={SITE.phoneHref}
              className="font-semibold text-[#005ea6] hover:underline"
            >
              {SITE.phone}
            </a>
          </p>
          <p className="mt-1 text-slate-600">
            <Link href="/contact" className="text-[#005ea6] hover:underline">
              Contact / Request Equipment
            </Link>
          </p>
        </div>
        <div>
          <p className="mb-2 font-bold text-[#0c2340]">Quick links</p>
          <ul className="space-y-1 text-slate-600">
            {FOOTER_QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-[#005ea6]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-8 px-4 text-center text-xs text-slate-400">
        © {year} {SITE.name}.{" "}
        <Link href="/contact" className="underline hover:text-slate-600">
          Privacy
        </Link>{" "}
        — do not submit highly sensitive medical histories through open web
        forms.
      </p>
    </footer>
  );
}
