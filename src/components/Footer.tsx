import Link from "next/link";
import { Logo } from "@/components/Logo";
import { company, navItems } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-deep text-white">
      <div className="h-2 w-full bg-yellow" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            {company.legalName} develops innovative energy infrastructure to
            monetize Nigeria’s natural gas and advance sustainable industrial
            growth.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow">
            Navigate
          </p>
          <ul className="mt-4 space-y-2.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/80 transition hover:text-yellow"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow">
            Contact
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            <li>{company.address}</li>
            <li>
              <a href={`mailto:${company.email}`} className="hover:text-yellow">
                {company.email}
              </a>
            </li>
            <li className="text-white/50">{company.phone}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-mist text-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-ink-soft md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights
            reserved.
          </p>
          <p>Wilberger Energy — Emerging energy infrastructure</p>
        </div>
      </div>
    </footer>
  );
}
