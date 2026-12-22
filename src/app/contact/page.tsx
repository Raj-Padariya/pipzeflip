import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import FlapDisplay from "@/components/ui/FlapDisplay";
import { Building, Clock, Flag, Mail } from "@/components/ui/icons";
import Reveal from "@/components/ui/Reveal";
import { CONTACT, LINKS } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

const LINK =
  "font-semibold text-purple underline decoration-purple/30 underline-offset-4 transition-colors hover:decoration-purple";

const ITEMS = [
  {
    Icon: Mail,
    label: "Support",
    value: (
      <a href={`mailto:${LINKS.support}`} className={LINK}>
        {LINKS.support}
      </a>
    ),
  },
  {
    Icon: Clock,
    label: "Hours",
    value: (
      <FlapDisplay
        value={CONTACT.hours}
        length={CONTACT.hours.length}
        introDelay={500}
        className="text-[2.4rem] leading-none text-yellow [--flap-bg:var(--color-ink)]"
      />
    ),
  },
  {
    Icon: Flag,
    label: "Complaints",
    value: (
      <>
        <a href={`mailto:${LINKS.support}?subject=Complaint`} className={LINK}>
          {LINKS.support}
        </a>{" "}
        {CONTACT.complaintsNote}
      </>
    ),
  },
  { Icon: Building, label: "Company", value: CONTACT.company },
];

export default function ContactPage() {
  return (
    <>
      <PageHero kicker={CONTACT.kicker} title={CONTACT.title} />
      <section className="shell py-20 sm:py-28">
        <dl className="grid gap-4 md:grid-cols-2">
          {ITEMS.map(({ Icon, label, value }, i) => (
            <Reveal
              key={label}
              variant="flip"
              delay={(i % 2) * 90}
              className="group scrub-tilt rounded-[1.75rem] bg-white p-7 ring-1 ring-inset ring-line sm:p-8 md:[--s:var(--i)]"
              style={{ "--i": i % 2 }}
            >
              <dt className="flex items-center gap-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                <span className="tile-flip grid size-12 place-items-center rounded-2xl bg-deep text-yellow">
                  <Icon className="size-6" />
                </span>
                {label}
              </dt>
              <dd className="mt-5 text-lg leading-snug text-ink sm:text-xl">{value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>
    </>
  );
}
