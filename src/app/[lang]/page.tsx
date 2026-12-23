import { ProstStatus } from "@/app/components/home/ProstStatus";
import { JsonLd } from "@/app/components/JsonLd";
import { profileJsonLd } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { previewContent } from "@/lib/previewContent";
import { previewMore } from "@/lib/previewMore";
import { translations, type Lang } from "@/lib/translations";
import { ClosingFooter } from "@/app/components/home/ClosingFooter";
import { ContactSection } from "@/app/components/home/ContactSection";
import { HeroAvatar } from "@/app/components/home/HeroAvatar";
import { MoreSections } from "@/app/components/home/MoreSections";
import { MusicPlayer } from "@/app/components/home/MusicPlayer";
import { NearbyStack } from "@/app/components/home/NearbyStack";
import {
    ACCENT_LINK,
    BODY,
    DIVIDER,
    ITEM,
    LEAD,
    SECONDARY_LINK,
    SHELL,
    SMALL,
    TITLE,
} from "@/app/components/home/designTokens";
import { Reveal } from "@/app/components/home/Reveal";
import { SimpliShowcase } from "@/app/components/home/SimpliShowcase";
import { TrySketch } from "@/app/components/home/TrySketch";
import { ExternalIcon } from "@/app/components/ExternalIcon";

type Props = {
    params: Promise<{ lang: string }>;
};

const NEARBY_BODY = "text-base leading-relaxed text-white/85";

export default async function PreviewPage({ params }: Props) {
    const { lang: rawLang } = await params;
    const lang: Lang = rawLang in translations ? (rawLang as Lang) : "de";
    const content = previewContent[lang];
    const [firstParagraph, ...moreParagraphs] = content.nearby.paragraphs;

    // The name is the heading now, so the greeting sentence is dropped.
    const introStart = content.intro.before.slice(
        content.intro.before.indexOf(". ") + 2,
    );

    return (
        <main>
            <JsonLd data={profileJsonLd(lang)} />
            <section className={`${SHELL} pt-36 md:pt-44`}>
                <HeroAvatar />
                <h1 className='mt-8 text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-zinc-50 md:text-7xl'>
                    Jannik Thieme
                </h1>
                <p className='mt-3 text-xl font-medium tracking-[-0.015em] text-zinc-400'>
                    {content.intro.role}
                </p>
                <p className='mt-7 max-w-[34ch] text-[1.375rem] leading-snug tracking-[-0.015em] text-zinc-300 md:max-w-none md:text-2xl'>
                    {introStart}
                    <a
                        href='#projects'
                        className='text-zinc-50 underline decoration-indigo-400/80 decoration-2 underline-offset-[5px] transition-colors hover:text-indigo-200 hover:decoration-indigo-300'
                    >
                        {content.intro.simpli}
                    </a>
                    {content.intro.middle}
                    {content.intro.mercedes}
                    {content.intro.after}
                </p>
                <p className={`mt-6 ${SMALL}`}>{content.intro.note}</p>
                <div className='mt-7 flex flex-wrap gap-3'>
                    {(["projects", "experience"] as const).map((id, i) => (
                        <a
                            key={id}
                            href={"#" + id}
                            className='chip arrow-link'
                        >
                            {
                                (lang === "de"
                                    ? ["Projekte", "Über mich"]
                                    : ["Projects", "About me"])[i]
                            }
                            <span aria-hidden='true' className='arrow text-zinc-400'>
                                ↓
                            </span>
                        </a>
                    ))}
                </div>
                <MusicPlayer lang={lang} />
            </section>

            <hr className={DIVIDER} />

            <section id='projects' className='scroll-mt-24'>
                <Reveal>
                    <div className={SHELL}>
                        <h2 className='sr-only'>Simpli</h2>
                        <Image
                            src='/logo-simpli-light.svg'
                            alt=''
                            width={441}
                            height={215}
                            className='-ml-1 h-16 w-auto'
                        />
                        <p className={`mt-4 ${LEAD}`}>
                            {content.simpli.headline}
                        </p>
                        <p className={`mt-3 ${BODY}`}>{content.simpli.body}</p>
                        <p className={`mt-3 ${BODY}`}>{content.simpli.story}</p>
                        <div className='mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2'>
                            <Link
                                href={`/${lang}/work/simpli`}
                                className={ACCENT_LINK}
                            >
                                {content.simpli.caseStudy}
                                <span aria-hidden='true' className='arrow'>
                                    →
                                </span>
                            </Link>
                            <a
                                href={`https://www.dashboard.simpli.menu/demo.html?lng=${lang}`}
                                target='_blank'
                                rel='noopener noreferrer'
                                className={SECONDARY_LINK}
                            >
                                {content.simpli.demo}
                                <ExternalIcon />
                            </a>
                            <a
                                href='https://simpli.menu'
                                target='_blank'
                                rel='noopener noreferrer'
                                className={SECONDARY_LINK}
                            >
                                {previewMore[lang].website}
                                <ExternalIcon />
                            </a>
                        </div>
                    </div>
                </Reveal>
                <div className='mx-auto mt-10 w-full max-w-5xl px-6'>
                    <Reveal>
                        <SimpliShowcase lang={lang} />
                    </Reveal>
                </div>
            </section>

            <hr className={DIVIDER} />

            <section id='prost' className='scroll-mt-24'>
                <Reveal>
                    <div className={SHELL}>
                        <div className='flex flex-wrap items-center gap-4'>
                            <h2 className={TITLE}>Prost</h2>
                            <ProstStatus lang={lang} />
                        </div>
                        <p className={`mt-4 ${LEAD}`}>
                            {lang === "de"
                                ? "Zusammen anstoßen, auch aus der Ferne."
                                : "A toast with friends, wherever you are."}
                        </p>
                        <p className={`mt-3 ${BODY}`}>
                            {lang === "de"
                                ? "Ein Freund schickt dir ein Foto von seinem Espresso, du prostest mit deiner Spezi zurück. Aus jedem Foto wird eine Sammelkarte. So entsteht nach und nach eine Sammlung eurer gemeinsamen Momente."
                                : "A friend sends a photo of their espresso. You toast them back with your soda. Each photo becomes a collectible card, building a history of the little moments you share."}
                        </p>
                        <p className={`mt-3 ${BODY}`}>
                            {lang === "de"
                                ? "Ich entwickle Prost mit zwei Designern für iOS und Android. Gerade arbeiten wir daran, wie sich die Karten sammeln, umdrehen und mit Freunden teilen lassen."
                                : "I’m building Prost for iOS and Android with two designers. We’re working on how it feels to collect, flip and share cards with friends."}
                        </p>
                        <Link
                            className={`mt-5 ${ACCENT_LINK}`}
                            href={`/${lang}/work/prost`}
                        >
                            {lang === "de"
                                ? "Einblick in die Entwicklung"
                                : "Behind the build"}
                            <span aria-hidden='true' className='arrow'>
                                →
                            </span>
                        </Link>
                    </div>
                </Reveal>
            </section>
            <hr className={DIVIDER} />
            <section
                id='nearby'
                className='scroll-mt-24 mx-auto w-full max-w-5xl overflow-x-clip px-3 md:px-6'
            >
                <div className='relative isolate overflow-hidden rounded-[2rem] bg-[#341274] px-6 py-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_30px_80px_-40px_rgba(52,18,116,0.9)] ring-1 ring-inset ring-white/10 md:px-14 md:py-14'>
                    <div
                        aria-hidden='true'
                        className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_70%_at_0%_0%,rgba(255,255,255,0.10),transparent_55%)]'
                    />
                    <Reveal>
                        <div className='grid md:grid-cols-[minmax(0,1fr)_18rem] md:grid-rows-[auto_1fr] md:gap-x-16'>
                            <div>
                                <div className='flex items-center gap-3'>
                                    <Image
                                        src='/logo-nearby.svg'
                                        alt=''
                                        width={56}
                                        height={56}
                                        className='h-12 w-12'
                                    />
                                    <h2 className={TITLE}>nearby</h2>
                                </div>
                                <p className={`mt-6 ${LEAD}`}>
                                    {content.nearby.tagline}
                                </p>
                                <p className={`mt-3 ${NEARBY_BODY}`}>
                                    {firstParagraph}
                                </p>
                            </div>
                            {/* On phones the demo comes right after the pitch. */}
                            <div className='relative mx-auto mt-24 w-full max-w-[18rem] md:col-start-2 md:row-span-2 md:row-start-1 md:mt-[4.7rem]'>
                                <TrySketch
                                    label={previewMore[lang].swipeIt}
                                    className='text-white'
                                    loop
                                />
                                <NearbyStack lang={lang} />
                            </div>
                            <div className='mt-8 md:col-start-1 md:row-start-2 md:mt-3'>
                                <div className='flex flex-col gap-3'>
                                    {moreParagraphs.map((text) => (
                                        <p
                                            key={text.slice(0, 32)}
                                            className={NEARBY_BODY}
                                        >
                                            {text}
                                        </p>
                                    ))}
                                </div>
                                <h3 className={`mt-6 ${ITEM}`}>
                                    {content.nearby.storyHeading}
                                </h3>
                                <p className={`mt-1 ${NEARBY_BODY}`}>
                                    {content.nearby.story}
                                </p>
                                <div className='mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2'>
                                <Link
                                    className='arrow-link inline-flex items-baseline gap-1 text-base font-medium text-white transition-opacity hover:opacity-80'
                                    href={`/${lang}/work/nearby`}
                                >
                                    {content.simpli.caseStudy}
                                    <span aria-hidden='true' className='arrow'>
                                        →
                                    </span>
                                </Link>
                                <a
                                    href='https://www.edit-magazin.de/tindern-fuer-cafes-co.html'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='text-base text-white/80 transition-colors hover:text-white'
                                >
                                    {content.nearby.press}
                                    <ExternalIcon />
                                </a>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <MoreSections lang={lang} />
            <hr className={DIVIDER} />
            <ContactSection lang={lang} />
            <ClosingFooter lang={lang} />
        </main>
    );
}
