import Link from 'next/link';
import type { ReactNode } from 'react';

import { Logo } from '@/components/brand/logo';
import { Container } from '@/components/layout/container';
import { MobileCtaBar } from '@/components/navigation/mobile-cta-bar';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { PrimaryNav } from '@/components/navigation/primary-nav';
import { SiteFooter } from '@/components/navigation/site-footer';
import { SiteHeader } from '@/components/navigation/site-header';
import { SkipLink } from '@/components/navigation/skip-link';
import { LinkButton } from '@/components/primitives/link-button';
import {
  OFFICIAL_DIRECTIONS_URL,
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE_DISPLAY,
  OFFICIAL_PHONE_HREF,
} from '@/lib/site-contact';
import type { GlobalData } from '@/types/api';

/*
 * PageShell — 06-COMPONENT-SPEC.md §PageShell. The frame every route renders
 * inside; owns the landmark structure (skip link, banner, main, contentinfo).
 *
 * `currentPath` is added to the spec's props so the server-rendered PrimaryNav
 * can mark the active item — PrimaryNav is a Server Component (not in the client
 * register), so it cannot read the pathname from a client hook.
 *
 * Below md the desktop nav and header CTA are hidden; the MobileNav hamburger
 * (in the header) and the fixed MobileCtaBar (Call / Menu) take over. Both are
 * Client Components; the rest of the shell stays a Server Component. `main`
 * carries .gotg-has-mobile-bar so the fixed bar never overlaps content.
 *
 * Still deferred: AnnouncementBar (only when global.announcement !== null; null
 * here).
 */

export interface PageShellProps {
  global: GlobalData;
  currentPath: string;
  children: ReactNode;
}

export function PageShell({
  global,
  currentPath,
  children,
}: PageShellProps): ReactNode {
  // Guarantee official phone, contact email, and Google Maps directions across all shell chrome
  const sanitizedGlobal: GlobalData = {
    ...global,
    navigation: {
      ...global.navigation,
      headerCta: {
        ...global.navigation.headerCta,
        label: `Call ${OFFICIAL_PHONE_DISPLAY}`,
        href: OFFICIAL_PHONE_HREF,
        isExternal: true,
      },
    },
    location: {
      ...global.location,
      phone: OFFICIAL_PHONE_DISPLAY,
      phoneHref: OFFICIAL_PHONE_HREF,
      email: OFFICIAL_EMAIL,
      directionsUrl:
        !global.location.directionsUrl || global.location.directionsUrl.includes('cid=0000000000000000000')
          ? OFFICIAL_DIRECTIONS_URL
          : global.location.directionsUrl,
    },
  };
  const { site, navigation } = sanitizedGlobal;
  const isHome = currentPath === '/';

  return (
    <>
      <SkipLink />
      <SiteHeader variant={isHome ? 'transparent' : 'solid'}>
        <Container as="div">
          <div className="flex items-center justify-between gap-4">
            {/*
             * The link owns the accessible name; both Logo renders use alt=""
             * so the name is announced once, not twice.
             *
             * Below sm the full lockup still fits — it is 101px wide against
             * 272px of content at 320px — but at that width the "ON THE" inside
             * the flag is about 5px tall and reads as noise. The compact mark is
             * swapped in there instead.
             *
             * When the transparent header is over the hero, the reverse (white)
             * lockup is used for maximum contrast against the background video.
             */}
            <Link
              href="/"
              className="flex shrink-0 items-center transition-opacity hover:opacity-90"
              aria-label={site.name}
            >
              {/* White reverse logo (active only when floating over transparent hero) */}
              <div className="hidden group-[.header-transparent-mode]:flex items-center">
                <Logo variant="reverse" height="header" priority />
              </div>

              {/* Standard dark/cream logo (active on solid header or when scrolled) */}
              <div className="flex group-[.header-transparent-mode]:hidden items-center">
                <Logo variant="primary" height="header" priority />
              </div>
            </Link>
            <div className="flex items-center gap-6">
              <PrimaryNav
                items={navigation.primary}
                currentPath={currentPath}
              />
              <div className="hidden md:block">
                <LinkButton
                  href={navigation.headerCta.href}
                  variant="secondary"
                  isExternal={navigation.headerCta.isExternal}
                  className="transition-all group-[.header-transparent-mode]:border-white/80 group-[.header-transparent-mode]:hover:bg-white/15 group-[.header-transparent-mode]:hover:border-white"
                >
                  {navigation.headerCta.label}
                </LinkButton>
              </div>
              <MobileNav global={sanitizedGlobal} />
            </div>
          </div>
        </Container>
      </SiteHeader>

      <main id="main-content" tabIndex={-1} className="gotg-has-mobile-bar">
        {children}
      </main>

      <SiteFooter global={sanitizedGlobal} />

      <MobileCtaBar global={sanitizedGlobal} />
    </>
  );
}
