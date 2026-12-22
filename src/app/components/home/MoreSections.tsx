import type { ReactNode } from "react";
import Image from "next/image";
import { previewMore, type WorkItem } from "@/lib/previewMore";
import type { Lang } from "@/lib/translations";
import { BODY, DIVIDER, ITEM, LEAD, SHELL, SMALL, TITLE } from "./designTokens";
import { Reveal } from "./Reveal";
import { ExternalIcon } from "@/app/components/ExternalIcon";

const rowGrid = "grid gap-1 md:grid-cols-[10rem_1fr] md:gap-6";

const WORK_STYLE: Record<
    string,
    { accent: string; panel: string; width: number; height: number }
> = {
    Perky: {
        accent: "text-amber-300",
        panel: "bg-[#4a3212]",
        width: 500,
        height: 1082,
    },
    Torga: {
        accent: "text-sky-400",
        panel: "bg-[#12324a]",
        width: 1200,
        height: 934,
    },
    "Gaia Protocol": {
        accent: "text-red-400",
        panel: "bg-[#4a1518]",
        width: 1920,
        height: 1080,
    },
};

// Every tile is the same: a colour panel with the whole image centred inside.
function WorkTile({ item, lang }: { item: WorkItem; lang: Lang }) {
    const style = WORK_STYLE[item.name];

    return (
        <li>
            <div
                className={`relative isolate aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-inset ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${style.panel}`}
            >
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_50%_0%,rgba(255,255,255,0.08),transparent_70%)]'
                />
                <div className='absolute inset-0 flex items-center justify-center gap-3 p-5'>
                    {item.phoneScreens ? (
                        item.phoneScreens.map((screen) => (
                            <Image
                                key={screen.src}
                                src={screen.src}
                                alt={screen.alt}
                                width={style.width}
                                height={style.height}
                                sizes='160px'
                                className='h-full w-auto rounded-xl shadow-lg shadow-black/30'
                            />
                        ))
                    ) : (
                        <Image
                            src={item.image}
                            alt={item.alt}
                            width={style.width}
                            height={style.height}
                            sizes='(max-width: 768px) 100vw, 320px'
                            className='max-h-full w-auto max-w-full rounded-xl shadow-lg shadow-black/30'
                        />
                    )}
                </div>
            </div>
            <h3
                className={`mt-4 text-lg font-medium tracking-[-0.01em] ${style.accent}`}
            >
                {item.name}
            </h3>
            <p className={`mt-1 ${BODY}`}>{item.body}</p>
            <p className={`mt-2 ${SMALL}`}>
                {item.type}
                {item.name === "Torga" && (
                    <a
                        className='arrow-link ml-3 inline-flex items-baseline gap-1 font-medium text-sky-300 transition-colors hover:text-sky-200'
                        href={`/${lang}/work/torga`}
                    >
                        {lang === "de" ? "Case Study lesen" : "Read the case study"}
                        <span aria-hidden='true' className='arrow'>
                            →
                        </span>
                    </a>
                )}
                {item.links.map((link) => (
                    <span key={link.href}>
                        {" · "}
                        <a
                            href={link.href}
                            target='_blank'
                            rel='noopener noreferrer'
                            className={`font-medium transition-opacity hover:opacity-80 ${style.accent}`}
                        >
                            {link.label}
                            <ExternalIcon />
                        </a>
                    </span>
                ))}
            </p>
        </li>
    );
}

function AboutGroup({
    label,
    id,
    children,
}: {
    label: string;
    id?: string;
    children: ReactNode;
}) {
    return (
        <div id={id} className='mt-12 scroll-mt-24'>
            <h3 className={LEAD}>{label}</h3>
            <div className='mt-4 flex flex-col gap-5'>{children}</div>
        </div>
    );
}

function AboutRow({
    title,
    place,
    period,
    detail,
}: (typeof previewMore)[Lang]["education"][number]) {
    return (
        <div className={rowGrid}>
            <p className={`${SMALL} leading-6`}>{period}</p>
            <div>
                <p className={ITEM}>
                    {title}
                    <span className='font-normal text-zinc-400'>
                        {" · "}
                        {place}
                    </span>
                </p>
                {detail && <p className={`mt-1 ${BODY}`}>{detail.join(" ")}</p>}
            </div>
        </div>
    );
}

export function MoreSections({ lang }: { lang: Lang }) {
    const more = previewMore[lang];

    return (
        <>
            <hr className={DIVIDER} />
            <section id='more' className='scroll-mt-24'>
                <Reveal>
                    <div className={SHELL}>
                        <h2 className={TITLE}>{more.workHeading}</h2>
                    </div>
                    <ul className='mx-auto mt-8 grid w-full max-w-5xl gap-10 px-6 md:grid-cols-3 md:gap-6'>
                        {more.work.map((item) => (
                            <WorkTile key={item.name} item={item} lang={lang} />
                        ))}
                    </ul>
                    <div className='mx-auto mt-10 max-w-5xl px-6'>
                        {[
                            [
                                "SysPulse",
                                "Swift · macOS",
                                lang === "de"
                                    ? "Live-Diagramme zeigen CPU, Speicher und Netzwerk. Swift Task Groups scannen Ordner parallel und vergleichen den Speicherbedarf mit dem Vortag."
                                    : "Live charts track CPU, memory and network activity. Swift task groups scan folders concurrently to show where disk usage has grown since yesterday.",
                            ],
                            [
                                "jLinks",
                                "Playwright · Supabase",
                                lang === "de"
                                    ? "Bei jedem Pull Request startet GitHub Actions eine lokale Datenbank, prüft Zugriffsregeln und führt Browser-Tests aus."
                                    : "On every pull request, GitHub Actions starts a local database, checks row-level access rules and runs browser tests.",
                            ],
                        ].map(([name, stack, detail]) => (
                            <details
                                key={name}
                                className='group border-t border-white/10 last:border-b'
                            >
                                <summary className='-mx-3 flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl px-3 py-5 text-lg font-medium tracking-[-0.01em] text-white transition-colors hover:bg-white/[.03] [&::-webkit-details-marker]:hidden'>
                                    {name}
                                    <span className='text-sm font-normal text-zinc-400'>
                                        {stack}
                                    </span>
                                    <span
                                        className='ml-auto flex h-8 w-8 items-center justify-center rounded-full text-xl font-light text-zinc-400 ring-1 ring-inset ring-white/10 group-open:rotate-45 group-hover:text-zinc-100 motion-safe:transition-transform motion-safe:duration-200'
                                        aria-hidden
                                    >
                                        +
                                    </span>
                                </summary>
                                <p className={`max-w-2xl pb-6 ${BODY}`}>{detail}</p>
                            </details>
                        ))}
                    </div>
                </Reveal>
            </section>

            <hr className={DIVIDER} />
            <section id='experience' className={`${SHELL} scroll-mt-24`}>
                <h2 className={TITLE}>{more.aboutHeading}</h2>
                <p className={`mt-4 ${BODY}`}>{more.about}</p>
                <AboutGroup label={more.experienceLabel}>
                    {more.experience.map((entry) => (
                        <AboutRow
                            key={`${entry.place}-${entry.title}`}
                            {...entry}
                        />
                    ))}
                </AboutGroup>
                <AboutGroup label={more.educationLabel}>
                    {more.education.map((entry) => (
                        <AboutRow key={entry.title} {...entry} />
                    ))}
                </AboutGroup>
                <AboutGroup label={more.skillsLabel} id='skills'>
                    <dl className='flex flex-col gap-2'>
                        {more.skills.map((group) => (
                            <div
                                key={group.category}
                                className='md:grid md:grid-cols-[10rem_1fr] md:gap-6'
                            >
                                <dt
                                    className={`${SMALL} inline leading-6 md:block`}
                                >
                                    {group.category}
                                    <span className='md:hidden'>: </span>
                                </dt>
                                <dd className={`${BODY} inline md:block`}>
                                    {group.items}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </AboutGroup>
            </section>
        </>
    );
}
