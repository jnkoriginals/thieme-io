import {
    Guide,
    End,
    MenuCompare,
    Performance,
} from "@/app/components/studies/Study";
import type { Metadata } from "next";
import { JsonLd } from "@/app/components/JsonLd";
import { caseStudyJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ClosingFooter } from "@/app/components/home/ClosingFooter";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { AssistantScenes } from "./AssistantScenes";
import { FlowDiagram } from "./FlowDiagram";
import { simpliCaseStudy } from "@/lib/caseStudies";
import { translations, type Lang } from "@/lib/translations";
import { ExternalIcon } from "@/app/components/ExternalIcon";

type Props = {
    params: Promise<{ lang: string }>;
};

const SHELL = "mx-auto w-full max-w-3xl px-6";

const resolveLang = (lang: string): Lang =>
    lang in translations ? (lang as Lang) : "de";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const lang = resolveLang((await params).lang);
    const content = simpliCaseStudy[lang];

    return pageMetadata({
        lang,
        path: "/work/simpli",
        title: `${content.metaTitle} · Jannik Thieme`,
        description: content.metaDescription,
        type: "article",
    });
}

export default async function SimpliCaseStudy({ params }: Props) {
    const lang = resolveLang((await params).lang);
    const content = simpliCaseStudy[lang];

    return (
        <main>
            <JsonLd
                data={caseStudyJsonLd({
                    lang,
                    path: "/work/simpli",
                    name: content.title,
                    headline: content.metaTitle,
                    description: content.metaDescription,
                    stack: content.stack,
                })}
            />
            <article className={`${SHELL} pt-32 md:pt-40`}>
                <Link
                    href={`/${lang}#projects`}
                    className='inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100'
                >
                    {content.back}
                </Link>

                <header className='mb-16 mt-8 md:mb-20'>
                    <h1 className='text-4xl font-medium tracking-[-0.035em] text-zinc-50 md:text-[3.25rem]'>
                        {content.title}
                    </h1>
                    <p className='mt-6 text-lg leading-relaxed text-zinc-300 md:text-xl md:leading-relaxed'>
                        {content.intro}
                    </p>
                    <div className='mt-5 flex flex-wrap gap-x-6 gap-y-2 text-base'>
                        <a
                            href='https://simpli.menu'
                            target='_blank'
                            rel='noopener noreferrer'
                            className='font-medium text-zinc-100 transition-colors hover:text-indigo-300'
                        >
                            {content.live}
                            <ExternalIcon />
                        </a>
                        <a
                            href={`https://www.dashboard.simpli.menu/demo.html?lng=${lang}`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='text-zinc-400 transition-colors hover:text-zinc-100'
                        >
                            {content.demo}
                            <ExternalIcon />
                        </a>
                    </div>
                    <Guide
                        lang={lang}
                        slug='simpli'
                        sections={content.sections.map(
                            (section) => section.heading,
                        )}
                    />
                </header>

                <div className='flex flex-col gap-16 md:gap-20'>
                    {content.sections.map((section, i) => (
                        <section
                            key={section.heading}
                            id={"part-" + i}
                            className='scroll-mt-28'
                        >
                            <h2 className='text-2xl font-medium tracking-[-0.02em] text-zinc-100'>
                                {section.heading}
                            </h2>
                            <div className='mt-4 flex flex-col gap-4'>
                                {section.paragraphs.map((paragraph) => (
                                    <p
                                        key={paragraph.slice(0, 32)}
                                        className='text-base leading-relaxed text-zinc-300 md:text-lg'
                                    >
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                            {i === 0 && <MenuCompare lang={lang} />}
                            {i === 4 && (
                                <div className='glass-panel mt-8 p-6 text-zinc-300 sm:p-7'>
                                    <h3 className='text-lg font-medium text-white'>
                                        {lang === "de"
                                            ? "Der erste Erfolg ist eine veröffentlichte Karte"
                                            : "The first milestone is a published menu"}
                                    </h3>
                                    <p className='mt-3 leading-relaxed'>
                                        {lang === "de"
                                            ? "Anfangs wollte ich vor allem das Bearbeiten einzelner Gerichte einfach machen. Wer schon eine Speisekarte hatte, musste aber erst jede einzelne Zeile übertragen. Heute ist die vorhandene Karte der Ausgangspunkt. Nach dem Import prüft das Restaurant die Gerichte und Preise und veröffentlicht die Karte."
                                            : "At first I focused on making individual dishes easy to edit. A restaurant with an existing menu still had to enter it line by line. Today the existing menu is the starting point. After import, the owner reviews the dishes and prices and publishes the menu."}
                                    </p>
                                </div>
                            )}
                            {section.performanceDemo && <Performance lang={lang} />}
                            {section.facts && !section.performanceDemo && (
                                <dl className='mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-3'>
                                    {section.facts.map((fact) => (
                                        <div
                                            key={fact.label}
                                            className='flex flex-col-reverse justify-end gap-1'
                                        >
                                            <dt className='text-sm text-zinc-400'>
                                                {fact.label}
                                            </dt>
                                            <dd className='text-2xl font-medium tabular-nums tracking-[-0.02em] text-zinc-100'>
                                                {fact.value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            )}
                            {section.architecture && <p className="mt-4 text-sm leading-6 text-zinc-400">{content.stack}</p>}
                            {section.architecture && (
                                <ArchitectureDiagram
                                    content={section.architecture}
                                />
                            )}
                            {section.diagram && (
                                <FlowDiagram content={section.diagram} />
                            )}
                            {section.assistantDemo && (
                                <div className='mt-10'>
                                    <AssistantScenes lang={lang} />
                                </div>
                            )}
                        </section>
                    ))}
                </div>
                <End lang={lang} slug='simpli' />
            </article>
            <ClosingFooter lang={lang} />
        </main>
    );
}
