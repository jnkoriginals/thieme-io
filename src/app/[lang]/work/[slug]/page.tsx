import {
    Guide,
    End,
    Compare,
    SwipeLab,
    Quota,
    Workflow,
} from "@/app/components/studies/Study";
import { ProstProgress, ProstStatus } from "@/app/components/home/ProstStatus";
import { JsonLd } from "@/app/components/JsonLd";
import { caseStudyJsonLd, pageMetadata } from "@/lib/seo";
import { prostNext, studies, type StudySlug } from "@/lib/studies";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ClosingFooter } from "@/app/components/home/ClosingFooter";
import { Prost } from "@/app/components/home/Prost";
import { NearbyStack } from "@/app/components/home/NearbyStack";
import { SHELL, BODY, TITLE } from "@/app/components/home/designTokens";
import { ExternalIcon } from "@/app/components/ExternalIcon";

const BACK =
    "inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100";
const H2 = "text-2xl font-medium tracking-[-0.02em] text-zinc-100";
const P = `${BODY} md:text-lg`;

type Props = { params: Promise<{ lang: string; slug: string }> };
export function generateStaticParams() {
    return Object.keys(studies).map((slug) => ({ slug }));
}
async function resolve({ params }: Props) {
    const { lang, slug } = await params;
    if ((lang !== "de" && lang !== "en") || !Object.hasOwn(studies, slug))
        notFound();
    const item = studies[slug as StudySlug];
    return { lang, slug, item, sections: item[lang] } as const;
}
export async function generateMetadata(props: Props) {
    const { item, lang, slug } = await resolve(props);
    return pageMetadata({
        lang,
        path: `/work/${slug}`,
        title: `${item.metaTitle[lang]} · Jannik Thieme`,
        description: item.intro[lang],
        type: "article",
    });
}
export default async function Study(props: Props) {
    const { lang, slug, item, sections } = await resolve(props);
    return (
        <main>
            <JsonLd
                data={caseStudyJsonLd({
                    lang,
                    path: `/work/${slug}`,
                    name: item.name,
                    headline: item.metaTitle[lang],
                    description: item.intro[lang],
                    stack: item.stack,
                })}
            />
            <article className={`${SHELL} pt-32 pb-20 md:pt-40`}>
                <Link
                    href={`/${lang}#${slug === "torga" ? "more" : slug}`}
                    className={BACK}
                >
                    <span aria-hidden='true'>←</span>
                    {lang === "de" ? "Projekte" : "Projects"}
                </Link>
                <div className='mt-8 flex flex-wrap items-center gap-4'>
                    {slug === "nearby" && (
                        <Image
                            src='/logo-nearby.svg'
                            alt=''
                            width={56}
                            height={56}
                            className='h-12 w-12'
                        />
                    )}
                    <h1 className={`${TITLE} md:text-[3.25rem]`}>{item.name}</h1>
                    {slug === "prost" && <ProstStatus lang={lang} />}
                </div>
                <p className="mt-6 text-lg leading-relaxed text-zinc-300 md:text-xl md:leading-relaxed">{item.intro[lang]}</p>
                {slug === "prost" && <ProstProgress lang={lang} />}
                <Guide
                    lang={lang}
                    slug={slug}
                    sections={sections.map(([title]) => title)}
                />
                <div className='mt-16 flex flex-col gap-16 md:mt-20 md:gap-20'>
                {sections.map(([title, text], i) => (
                    <section
                        className='scroll-mt-28'
                        id={"part-" + i}
                        key={title}
                    >
                        <h2 className={H2}>{title}</h2>
                        <p className={`mt-4 ${P}`}>{text}</p>
                        {i === (slug === "nearby" ? 1 : 2) && <p className="mt-4 text-sm leading-6 text-zinc-400">{item.stack}</p>}
                        {slug === "nearby" && i === 1 && (
                            <>
                                <a
                                    className='mt-4 inline-block text-base font-medium text-indigo-300 transition-colors hover:text-indigo-200'
                                    href='https://www.edit-magazin.de/tindern-fuer-cafes-co.html'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                >
                                    {lang === "de"
                                        ? "Hochschulprojekt im edit.Magazin"
                                        : "The original project in edit.Magazin"}
                                    <ExternalIcon />
                                </a>
                                <Compare lang={lang} />
                            </>
                        )}
                        {slug === "nearby" && i === 2 && (
                            <SwipeLab lang={lang} />
                        )}
                        {slug === "nearby" && i === 3 && <Quota lang={lang} />}
                        {slug === "torga" && i === 1 && (
                            <Workflow lang={lang} />
                        )}
                        {i === (slug === "prost" ? 4 : 0) && (
                            <div className='mt-8'>
                                {slug === "prost" ? (
                                    <Prost lang={lang} />
                                ) : slug === "nearby" ? (
                                    <div className='relative isolate overflow-hidden rounded-[2rem] bg-[#341274] py-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] ring-1 ring-inset ring-white/10'>
                                        <NearbyStack lang={lang} />
                                    </div>
                                ) : (
                                    <Image
                                        src='/real/torga-window.webp'
                                        width={1200}
                                        height={934}
                                        sizes='(max-width: 768px) 100vw, 720px'
                                        className='h-auto w-full rounded-2xl shadow-2xl shadow-black/50 ring-1 ring-white/10'
                                        alt={
                                            lang === "de"
                                                ? "Terminkalender in Torga"
                                                : "Torga appointment calendar"
                                        }
                                    />
                                )}
                            </div>
                        )}
                    </section>
                ))}
                </div>
                {slug === "prost" && (
                    <section className='mt-16 md:mt-20'>
                        <h2 className={H2}>{prostNext[lang].heading}</h2>
                        <p className={`mt-4 ${P}`}>{prostNext[lang].body}</p>
                    </section>
                )}
                <End lang={lang} slug={slug} />
            </article>
            <ClosingFooter lang={lang} />
        </main>
    );
}
