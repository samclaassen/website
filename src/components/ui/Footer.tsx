import Link from "next/link";
import { AFFILIATE_DISCLOSURE, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { BIFL_LISTS, BIFL_PATH, GIFTS_PATH, listPath } from "@/lib/lists";
import { COMPARE_PATH } from "@/lib/compare";
import { Ornament } from "./Ornament";

const linkClass = "hover:text-terracotta transition-colors";

export function Footer() {
  return (
    <footer className="border-t border-line mt-10">
      <div className="wrap py-16 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="display text-[26px] leading-none">{SITE_NAME}</p>
          <p className="mt-3 italic text-caption">{SITE_TAGLINE}</p>
          <p className="mt-6 text-[15px] leading-relaxed text-caption max-w-sm">
            An independent guide to new pieces made the way they used to be, checked against five tests. We don&apos;t
            sell anything. {AFFILIATE_DISCLOSURE}
          </p>
        </div>
        <div className="md:col-span-5">
          <p className="lab mb-4">
            <Link className={linkClass} href={BIFL_PATH}>
              Buy it for life
            </Link>
          </p>
          <ul className="sm:columns-2 gap-8 text-[16px] [&>li]:mb-2 [&>li]:break-inside-avoid">
            {BIFL_LISTS.map((l) => (
              <li key={l.slug}>
                <Link className={linkClass} href={listPath(l)}>
                  {l.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="lab mb-4">Guides</p>
          <ul className="space-y-2 text-[16px]">
            <li><Link className={linkClass} href={COMPARE_PATH}>Comparisons</Link></li>
            <li><Link className={linkClass} href="/care">Care &amp; Keeping</Link></li>
            <li><Link className={linkClass} href={GIFTS_PATH}>Gift guides</Link></li>
            <li><Link className={linkClass} href="/guides">Period guides</Link></li>
            <li><Link className={linkClass} href="/periods">Hardware by period</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="lab mb-4">Browse</p>
          <ul className="space-y-2 text-[16px]">
            <li><Link className={linkClass} href="/pieces">All pieces</Link></li>
            <li><Link className={linkClass} href="/makers">Makers</Link></li>
            <li><Link className={linkClass} href="/materials">Materials</Link></li>
            <li><Link className={linkClass} href="/types">Types of piece</Link></li>
            <li><Link className={linkClass} href="/rooms">Rooms</Link></li>
          </ul>
          <p className="lab mb-4 mt-8">About</p>
          <ul className="space-y-2 text-[16px]">
            <li><Link className={linkClass} href="/standard">The Heirloom Standard</Link></li>
            <li><Link className={linkClass} href="/about">About Legacy Homeware</Link></li>
            <li><Link className={linkClass} href="/credits">Photo credits</Link></li>
            <li><Link className={linkClass} href="/privacy">Privacy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-8 text-center">
        <Ornament className="mx-auto mb-4 w-[120px] text-line" />
        <p className="lab">{SITE_NAME} · Home items that become heirlooms</p>
      </div>
    </footer>
  );
}
