import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { EventList } from '@/components/blocks/event-list';
import { PageBlockRenderer } from '@/components/blocks/page-block-renderer';
import { PageHeader } from '@/components/blocks/page-header';
import { RecurringProgrammeCard } from '@/components/blocks/recurring-programme-card';
import { MonthCalendar } from '@/components/events/month-calendar';
import { Container } from '@/components/layout/container';
import { PageShell } from '@/components/layout/page-shell';
import { Section } from '@/components/layout/section';
import { AnimatedReveal } from '@/components/primitives/animated-reveal';
import { Heading } from '@/components/primitives/heading';
import { Icon } from '@/components/primitives/icons/icon';
import { LinkButton } from '@/components/primitives/link-button';
import { Text } from '@/components/primitives/text';
import { JsonLd } from '@/components/seo/json-ld';
import { getEvents } from '@/lib/api';
import {
  getBandProfileForEvent,
  isExcludedLegacyEvent,
  SCHEDULED_BANDS,
} from '@/lib/band-schedule';
import { eventsJsonLd } from '@/lib/json-ld';
import { getWpUploadUrl } from '@/lib/media';
import { buildMetadata } from '@/lib/seo';
import {
  buildBookingMailtoHref,
  COORDINATOR_NAME,
  EVENTS_CATERING_LABEL,
  EVENTS_CATERING_PHONE_DISPLAY,
  EVENTS_CATERING_PHONE_HREF,
  OFFICIAL_EMAIL,
} from '@/lib/site-contact';
import type { EventItem } from '@/types/api';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const events = await getEvents();
  return buildMetadata(events.seo, events._global, '/events');
}

export default async function EventsPage(): Promise<ReactNode> {
  const events = await getEvents();
  const { _global, title, recurring, upcoming, emptyMessage, blocks } = events;

  // Merge CMS events with full live band + Wednesday line dancing calendar schedule
  const allEventsMap = new Map<string, EventItem>();
  upcoming
    .filter((evt) => !isExcludedLegacyEvent(evt))
    .forEach((evt) => {
      allEventsMap.set(evt.slug, {
        ...evt,
        image: evt.image || getBandProfileForEvent(evt).image,
      });
    });
  // Client schedule is authoritative with attached authentic band photos
  SCHEDULED_BANDS.filter((band) => !isExcludedLegacyEvent(band)).forEach((band) => {
    allEventsMap.set(band.slug, band);
  });

  const combinedUpcoming = Array.from(allEventsMap.values()).sort(
    (a, b) => new Date(a.startDateTime).getTime() - new Date(b.startDateTime).getTime(),
  );

  // Exclude retired Thursday recurring entries while preserving Friday/Saturday live music
  const cleanRecurring =
    recurring && !recurring.days.includes('thursday') ? recurring : null;

  return (
    <PageShell global={_global} currentPath="/events">
      {combinedUpcoming.length > 0 ? (
        <JsonLd data={eventsJsonLd(_global, combinedUpcoming)} />
      ) : null}
      <PageHeader
        title={title}
        eyebrow="Live Music & Weekly Events"
        intro="Wednesday night line dancing, live music Friday & Saturday nights, patio barbecue specials, and community events fairway-side at the 18th hole."
        imageSrc={getWpUploadUrl('IMG_2172.JPG.jpeg')}
      />

      {/* Interactive Month Calendar View with Highlighted Bands, Wednesday Line Dancing & Touch/Hover Popover */}
      <MonthCalendar events={combinedUpcoming} />

      {/* Weekly Wednesday Line Dancing Highlight */}
      <Section spacing="tight" ariaLabelledBy="weekly-wednesday-line-dancing">
        <Container>
          <AnimatedReveal>
            <div className="rounded-xl border border-sky-500/40 bg-surface-raised p-6 shadow-sm md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex flex-col gap-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-overline uppercase tracking-widest text-brand-primary font-bold">
                  <Icon name="calendar" size={16} />
                  <span>Every Wednesday Evening &middot; Outdoor Fairway Patio</span>
                </div>
                <Heading level={2} id="weekly-wednesday-line-dancing">
                  Wednesday Night Line Dancing
                </Heading>
                <Text size="body-lg" tone="muted">
                  Line dancing resumes this Wednesday on our outdoor fairway patio! Open to dancers of all skill levels &mdash; no cover charge. Arrive early for slow-smoked BBQ, burgers, and craft drinks.
                </Text>
              </div>
              <div className="shrink-0 flex flex-col items-start md:items-end gap-1.5 rounded-xl bg-surface border border-border px-4 py-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                  {EVENTS_CATERING_LABEL} &amp; Scheduling
                </span>
                <a
                  href={EVENTS_CATERING_PHONE_HREF}
                  className="inline-flex items-center gap-2 font-display text-h4 font-bold text-ink hover:text-brand-primary transition-colors cursor-pointer"
                >
                  <Icon name="phone" size={16} />
                  <span>{EVENTS_CATERING_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </AnimatedReveal>
        </Container>
      </Section>

      {cleanRecurring ? <RecurringProgrammeCard recurring={cleanRecurring} /> : null}

      <EventList
        events={combinedUpcoming}
        emptyMessage={emptyMessage}
        hasRecurring={cleanRecurring !== null}
        contactHref="/contact"
      />

      {/* Musician & Band Booking Banner (Client Change 6d) */}
      <section className="border-t border-border bg-surface-raised py-12 md:py-16">
        <Container width="narrow">
          <AnimatedReveal>
            <div className="rounded-2xl border-2 border-brand-primary/40 bg-surface p-8 shadow-sm text-center flex flex-col items-center gap-4">
              <span className="text-overline uppercase tracking-widest text-brand-primary font-bold">
                Musicians & Performers
              </span>
              <Heading level={2} visualLevel="h2">
                Want to Play at Grill on the Green?
              </Heading>
              <p className="text-body text-ink-muted max-w-lg leading-relaxed">
                We host live music on our fairway patio every Friday and Saturday evening from 6:00 PM to 9:00 PM. We are always looking for great acoustic acts, country duos, and classic rock bands.
              </p>
              {/* Booking Coordinator Contact Card */}
              <div className="w-full max-w-lg rounded-2xl bg-surface-raised border border-border/80 p-5 my-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-left shadow-xs">
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary block">
                    Music &amp; Performance Booking Coordinator
                  </span>
                  <span className="font-display font-bold text-ink text-h4 block mt-0.5">
                    {COORDINATOR_NAME}
                  </span>
                  <a
                    href={buildBookingMailtoHref()}
                    className="text-body-sm font-semibold text-brand-primary hover:underline inline-flex items-center gap-1.5 mt-1 break-all"
                  >
                    <span className="shrink-0">
                      <Icon name="mail" size={16} />
                    </span>
                    <span>{OFFICIAL_EMAIL}</span>
                  </a>
                </div>
                <div className="shrink-0">
                  <a
                    href={EVENTS_CATERING_PHONE_HREF}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-surface text-ink text-body-sm font-bold hover:border-brand-primary hover:text-brand-primary transition-all hover:scale-[1.02] cursor-pointer whitespace-nowrap"
                    aria-label={`${EVENTS_CATERING_LABEL} phone: ${EVENTS_CATERING_PHONE_DISPLAY}`}
                  >
                    <span className="text-brand-primary shrink-0">
                      <Icon name="phone" size={16} />
                    </span>
                    <span>{EVENTS_CATERING_PHONE_DISPLAY}</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-2 w-full">
                <LinkButton
                  href={buildBookingMailtoHref()}
                  variant="primary"
                  size="md"
                  isExternal
                  className="max-w-full whitespace-normal text-center leading-snug sm:whitespace-nowrap"
                >
                  Email Mark: {OFFICIAL_EMAIL}
                </LinkButton>
                <LinkButton href="/contact#booking-form" variant="secondary" size="md">
                  Send Booking Message
                </LinkButton>
              </div>
            </div>
          </AnimatedReveal>
        </Container>
      </section>

      <PageBlockRenderer blocks={blocks} headingLevelOffset={0} />
    </PageShell>
  );
}
