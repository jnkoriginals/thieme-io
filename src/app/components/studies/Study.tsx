"use client";
import { useState, useRef, useEffect } from "react";
import { BrowserBars, GuestMenu, dishes as featured } from "./MenuPhone";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll } from "framer-motion";
import type { Lang } from "@/lib/translations";
type Props = { lang: Lang };
const panel =
    "glass-panel mt-8 bg-gradient-to-br from-indigo-400/[.08] via-white/[.03] to-teal-300/[.04] p-5 text-zinc-200 sm:p-7";
const button =
    "min-h-9 rounded-full px-4 py-2 text-sm text-zinc-200 ring-1 ring-inset ring-white/15 transition-[background-color,color,box-shadow] duration-200 hover:bg-white/10 hover:text-white aria-pressed:bg-zinc-100 aria-pressed:text-zinc-950 aria-pressed:ring-transparent aria-pressed:shadow-[0_4px_14px_-4px_rgba(255,255,255,0.35)]";
const projects = ["simpli", "nearby", "prost", "torga"];
const titles = ["Simpli", "nearby", "Prost", "Torga"];
export function Guide({
    lang,
    slug,
    sections,
}: {
    lang: Lang;
    slug: string;
    sections: string[];
}) {
    const de = lang === "de",
        i = projects.indexOf(slug),
        { scrollYProgress } = useScroll();
    const [active, setActive] = useState(-1);
    const rail = useRef<HTMLElement>(null);
    useEffect(() => {
        const nav = rail.current;
        const article = nav?.closest("article");
        if (!nav || !article) return;
        const targets = Array.from(
            document.querySelectorAll<HTMLElement>(
                'article section[id^="part-"],article #takeaway',
            ),
        );
        const update = () => {
            const line = Math.max(124, window.innerHeight * 0.26);
            let current = -1;
            targets.forEach((section, index) => {
                if (section.getBoundingClientRect().top <= line)
                    current = index;
            });
            if (
                window.scrollY + window.innerHeight >=
                document.documentElement.scrollHeight - 2
            )
                current = targets.length - 1;
            // Stop the centered rail at the article boundary, before the footer.
            const center = Math.min(
                window.innerHeight / 2,
                article.getBoundingClientRect().bottom -
                    nav.offsetHeight / 2 -
                    24,
            );
            nav.style.top = center + "px";
            setActive(current);
        };
        const observer = new ResizeObserver(update);
        observer.observe(article);
        observer.observe(nav);
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [slug]);
    useEffect(() => {
        const nav = rail.current;
        const link = nav?.querySelector<HTMLElement>("[aria-current]");
        if (!nav || !link) return;
        const bounds = nav.getBoundingClientRect();
        const item = link.getBoundingClientRect();
        if (item.top < bounds.top || item.bottom > bounds.bottom)
            nav.scrollTop +=
                item.top - bounds.top - (nav.clientHeight - item.height) / 2;
    }, [active]);
    return (
        <>
            <nav
                ref={rail}
                aria-label={de ? "Kapitel" : "Chapters"}
                className='fixed top-1/2 z-20 hidden max-h-[calc(100dvh-13rem)] w-52 -translate-y-1/2 overflow-y-auto overscroll-contain xl:block'
                style={{ right: "calc(50% + 25rem)" }}
            >
                <p className='mb-3 pl-4 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500'>
                    {titles[i]}
                </p>
                <div className='relative'>
                    <motion.div
                        aria-hidden
                        className='pointer-events-none absolute inset-y-0 left-0 w-0.5 origin-top rounded-full bg-gradient-to-b from-indigo-500/60 to-indigo-200 motion-reduce:hidden'
                        style={{ scaleY: scrollYProgress }}
                    />
                    <ol className='border-l border-white/10'>
                        {[
                            ...sections,
                            de ? "Was ich mitnehme" : "What I learned",
                        ].map((title, j) => (
                            <li key={title}>
                                <a
                                    href={
                                        j === sections.length
                                            ? "#takeaway"
                                            : "#part-" + j
                                    }
                                    aria-current={
                                        active === j ? "location" : undefined
                                    }
                                    className='-ml-px block border-l-2 border-transparent py-2 pl-4 pr-1 text-[13px] leading-5 text-zinc-400 hover:border-white/30 hover:text-white focus-visible:outline-offset-[-2px] motion-reduce:aria-[current=location]:border-indigo-300 aria-[current=location]:text-zinc-50 motion-safe:transition-colors'
                                >
                                    {title}
                                </a>
                            </li>
                        ))}
                    </ol>
                </div>
            </nav>
        </>
    );
}
export function End({ lang, slug }: { lang: Lang; slug: string }) {
    const de = lang === "de",
        i = projects.indexOf(slug),
        next = (i + 1) % 4;
    return (
        <section
            id='takeaway'
            className='mt-20 scroll-mt-28 border-t border-white/10 pt-12 text-zinc-300'
        >
            <h2 className='mb-4 text-2xl font-medium tracking-[-0.02em] text-zinc-100'>
                {de ? "Was ich mitnehme" : "What I learned"}
            </h2>
            <p className='text-base leading-relaxed md:text-lg'>
                {
                    (de
                        ? [
                              "Heute würde ich früher beobachten, wie jemand die erste Karte veröffentlicht. Ein fertiger Editor hilft wenig, wenn schon die Eingabe der ersten Gerichte zu lange dauert. Deshalb interessiert mich vor allem, wie viele Restaurants nach der Anmeldung tatsächlich eine Karte veröffentlichen.",
                              "Die Swipe-Karte beantwortet für mich die Frage „Gefällt mir der Ort?“. In der Merkliste interessiert mich, welcher meiner Favoriten am nächsten ist. In den Details will ich wissen, wie ich dorthin komme.",
                              "Der Vergleich zwischen Python und Dart prüft meine Umsetzung. Ob der Vorschlag im Alltag hilft, zeigt sich erst, wenn jemand mit dem Handy in der Hand ein Foto macht und die Karte teilen möchte.",
                              "Bei einem vergleichbaren Auftrag würde ich zuerst einen kleinen, durchgängigen Ablauf vereinbaren, etwa vom Ortstermin bis zum Angebot. Die weiteren Funktionen würde ich in getrennten Etappen planen.",
                          ]
                        : [
                              "I’d watch someone publish their first menu much earlier. A polished editor is little help if entering the first few dishes takes too long. The number I want to follow is the share of restaurants that publish a menu after signing up.",
                              "The swipe card helps me decide whether I like a place. My saved list tells me which of my picks is closest. The detail screen shows me how to get there.",
                              "Comparing Python and Dart checks the implementation. To find out whether the suggestion helps, I need to watch someone take a photo and share a card.",
                              "On a similar project, I’d agree on a smaller first milestone with the client, such as getting from a site visit to a quote. I’d plan time tracking and invoicing as separate stages.",
                          ])[i]
                }
            </p>
            <Link
                href={`/${lang}/work/${projects[next]}`}
                className='group arrow-link mt-14 flex items-center justify-between gap-4 rounded-3xl px-5 py-7 ring-1 ring-inset ring-white/10 transition-colors hover:bg-white/[.04] hover:ring-white/20 sm:px-7'
            >
                <span className='text-sm text-zinc-400'>
                    {de ? "Nächstes Projekt" : "Next project"}
                </span>
                <span className='flex items-baseline gap-2 text-2xl font-medium tracking-[-0.02em] text-zinc-100 group-hover:text-indigo-200'>
                    {titles[next]}
                    <span aria-hidden='true' className='arrow text-indigo-300'>
                        →
                    </span>
                </span>
            </Link>
        </section>
    );
}
function Switch({
    labels,
    index,
    select,
}: {
    labels: string[];
    index: number;
    select: (n: number) => void;
}) {
    return (
        <div className='flex flex-wrap gap-2'>
            {labels.map((label, j) => (
                <button
                    type='button'
                    className={button}
                    key={label}
                    aria-pressed={index === j}
                    onClick={() => select(j)}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
export function Compare({ lang }: Props) {
    const de = lang === "de",
        [view, setView] = useState(0),
        [version, setStage] = useState(2);
    const labels = [
        "Original 2025",
        de ? "Entwurf 2026" : "2026 draft",
        de ? "Heute" : "Today",
    ];
    const names = de
        ? ["Swipe-Karte", "Liste", "Details"]
        : ["Card", "List", "Details"];
    return (
        <div className={panel + " grid items-center gap-6 sm:grid-cols-2"}>
            <div className='relative mx-auto aspect-[804/1748] w-full max-w-[240px] overflow-hidden rounded-[2rem] border-4 border-zinc-900 bg-zinc-900 shadow-2xl shadow-black/50 ring-1 ring-white/10'>
                {[0, 1, 2].map((n) => (
                    <Image
                        key={view + "-" + n}
                        src={
                            n === 2
                                ? `/real/nearby-today-${view}.webp`
                                : `/real/nearby-${view * 2 + n}.webp`
                        }
                        fill
                        sizes='240px'
                        alt={names[view] + " · " + labels[n]}
                        aria-hidden={version !== n}
                        className={`motion-safe:transition-opacity duration-500 ${version === n ? "opacity-100" : "opacity-0"}`}
                    />
                ))}
            </div>
            <div className='space-y-5'>
                <Switch labels={labels} index={version} select={setStage} />
                <Switch labels={names} index={view} select={setView} />
                <p aria-live='polite'>
                    {version === 2
                        ? (de
                              ? [
                                    "Wisch nach rechts oder tippe auf „Auf geht’s!“, um einen Ort auszuwählen. Mit dem Lesezeichen merkst du ihn dir für später.",
                                    "Die Liste zeigt heute nur noch Orte, die du dir gemerkt hast. Du öffnest sie über das Lesezeichen neben dem Filter.",
                                    "Tippe auf die Karte oder wische nach oben, um die Details zu öffnen. Die Route kannst du direkt am unteren Bildschirmrand starten.",
                                ]
                              : [
                                    "Swipe right or tap “Let’s go” to choose a place. The bookmark saves it for later.",
                                    "The list now shows only saved places. Open it with the bookmark next to the filter.",
                                    "Tap the card or swipe up to see the details. Start directions from the bottom of the screen.",
                                ])[view]
                        : (de
                              ? [
                                    "Für Öffnungszeiten und Aktionen musste man auf der Karte scrollen.",
                                    "Foto, Entfernung und Öffnungsstatus waren erstmals zusammen sichtbar.",
                                    "Die Liste zeigte nur Name und Öffnungsstatus.",
                                    "Entfernung und Bewertung kamen als Vergleichswerte hinzu.",
                                    "Die Route startete über einen Button mitten im Inhalt.",
                                    "Die Route blieb beim Scrollen erreichbar. Der aktuelle Tag war hervorgehoben.",
                                ]
                              : [
                                    "Hours and actions were spread down a scrolling card.",
                                    "The new layout showed the photo, distance and opening status together.",
                                    "Rows only showed the name and opening status.",
                                    "The list added distances and ratings to each row.",
                                    "The directions button sat halfway down the page.",
                                    "Directions stayed in reach while scrolling. The current day was highlighted.",
                                ])[2 * view + version]}
                </p>
                <p className='text-sm text-zinc-400'>
                    {de
                        ? "Alle drei Versionen zeigen Beispieldaten aus Stuttgart."
                        : "All three versions show sample data from Stuttgart."}
                </p>
            </div>
        </div>
    );
}
export function SwipeLab({ lang }: Props) {
    const de = lang === "de",
        [x, X] = useState(86),
        [speed, S] = useState(0.2);
    const pass = Math.abs(x) > 402 * 0.28 || (Math.abs(x) > 40 && speed > 0.45);
    return (
        <div className={panel}>
            <div className='relative mx-auto mb-6 max-w-[402px] overflow-hidden rounded-2xl bg-black/25 py-5 ring-1 ring-inset ring-white/5'>
                {[22, 78].map((l) => (
                    <div
                        key={l}
                        className='absolute inset-y-0 border-l border-dashed border-white/40'
                        aria-hidden
                        style={{ left: l + "%" }}
                    />
                ))}
                <div
                    className='relative mx-auto w-1/4 overflow-hidden rounded-xl shadow-lg shadow-black/40'
                    style={{
                        left: (x / 402) * 100 + "%",
                        transform: "rotate(" + x / 14 + "deg)",
                    }}
                >
                    <Image
                        src='/nearby-card-1.webp'
                        width={104}
                        height={120}
                        className='aspect-[4/5] object-cover'
                        alt=''
                    />
                </div>
            </div>
            <label className='block text-sm text-zinc-300'>
                {de ? "Wischstrecke" : "Swipe distance"} ·{" "}
                <span className='tabular-nums text-zinc-100'>{x} px</span>
                <input
                    className='block my-3 w-full accent-indigo-300'
                    type='range'
                    min={-150}
                    max={150}
                    value={x}
                    onChange={(e) => X(+e.target.value)}
                />
            </label>
            <label className='block text-sm text-zinc-300'>
                {de ? "Tempo" : "Speed"} ·{" "}
                <span className='tabular-nums text-zinc-100'>
                    {speed.toLocaleString(lang)} px/ms
                </span>
                <input
                    className='block my-3 w-full accent-indigo-300'
                    type='range'
                    min={0}
                    step={0.01}
                    max={1}
                    value={speed}
                    onChange={(e) => S(+e.target.value)}
                />
            </label>
            <p aria-live='polite' className='mt-2 font-medium text-indigo-200'>
                {pass
                    ? x > 0
                        ? de
                            ? "Ort auswählen"
                            : "Choose place"
                        : de
                          ? "Überspringen"
                          : "Skip"
                    : de
                      ? "Karte springt zurück"
                      : "Card returns"}
            </p>
            <p className='mt-3 text-sm text-zinc-400'>
                {de
                    ? "Simulation für 402 px Breite. Die Karte reagiert ab einer Strecke von über 28 % oder bei einem schnellen Wisch über 40 px mit mehr als 0,45 px/ms."
                    : "Simulated on a 402 px-wide screen. Move past 28% of the screen or flick more than 40 px at over 0.45 px/ms."}
            </p>
        </div>
    );
}
export function Quota({ lang }: Props) {
    const de = lang === "de",
        [used, U] = useState<string[]>([]),
        [msg, M] = useState("");
    const [stage, setStage] = useState(0);
    return (
        <div className={panel}>
            <p className='mb-3 text-sm font-medium text-teal-200'>
                {de ? "Weg einer Suchanfrage" : "Request path"}
            </p>
            <Switch
                labels={["1 · nearby", "2 · Backend", "3 · Google Places"]}
                index={stage}
                select={setStage}
            />
            <p
                aria-live='polite'
                className='my-5 border-b border-white/10 pb-5'
            >
                {
                    (de
                        ? [
                              "Die App sendet den Suchmittelpunkt, den Radius und eine Gerätekennung an meinen Server.",
                              "Der Server prüft die Anfrage und die verfügbaren Kontingente. Der Google-Schlüssel bleibt hier. Erst nach einer erfolgreichen Suche zählt ein neues Gebiet.",
                              "Google Places liefert passende Orte an den Server zurück. Für Bilder und die Autovervollständigung gelten eigene Limits.",
                          ]
                        : [
                              "The app sends a search center, radius and device ID to my server.",
                              "The server checks the request and available quotas. The Google key stays here. Only a successful search counts toward the area limit.",
                              "Google Places returns matching places to the server. Photos and autocomplete have separate limits.",
                          ])[stage]
                }
            </p>
            <p className='mb-4'>
                {de
                    ? "Simulation · Neue Suchgebiete übrig"
                    : "Simulation · New areas left"}{" "}
                <b className='tabular-nums text-zinc-50'>{3 - used.length}/3</b>
            </p>
            <div className='flex flex-wrap gap-2'>
                {["Mitte", "West", "Ost", "Nord"].map((a) => (
                    <button
                        type='button'
                        key={a}
                        className={button}
                        onClick={() => {
                            const repeat = used.includes(a);
                            if (!repeat && used.length < 3) U([...used, a]);
                            M(
                                a +
                                    " · " +
                                    (repeat
                                        ? de
                                            ? "Bereits gesucht, kein weiteres Gebiet verbraucht."
                                            : "Repeat search, no extra area used."
                                        : used.length === 3
                                          ? de
                                              ? "Tageslimit erreicht."
                                              : "Daily limit reached."
                                          : de
                                            ? "Neues Gebiet erfasst."
                                            : "New area counted."),
                            );
                        }}
                    >
                        {a}
                    </button>
                ))}
            </div>
            <p role='status' className='my-4'>
                {msg ||
                    (de
                        ? "Wähle ein Gebiet in Stuttgart."
                        : "Pick a district in Stuttgart.")}
            </p>
            <button
                type='button'
                className='text-sm font-medium text-indigo-300 transition-colors hover:text-indigo-200'
                onClick={() => {
                    U([]);
                    M("");
                }}
            >
                {de ? "Zurücksetzen" : "Reset"}
            </button>
        </div>
    );
}
// A full A4 sheet scaled to the viewer width, including print-sized type.
const printMenu = [
    [
        "Antipasti",
        "Bruschetta al Pomodoro",
        "Carpaccio di Manzo",
        "Caprese",
        "Vitello tonnato",
        "Burrata",
        "Antipasto misto",
    ],
    [
        "Insalate",
        "Insalata verde",
        "Insalata mista",
        "Rucola e Grana",
        "Insalata di tonno",
        "Insalata Roma",
        "Insalata della casa",
    ],
    [
        "Pasta",
        "Spaghetti al Pomodoro",
        "Penne all’Arrabbiata",
        "Lasagne al forno",
        "Spaghetti carbonara",
        "Rigatoni alla Norma",
        "Tagliatelle al ragù",
    ],
    [
        "Pizza",
        "Margherita",
        "Funghi",
        "Napoli",
        "Prosciutto",
        "Quattro stagioni",
        "Diavola",
    ],
    [
        "Secondi",
        "Saltimbocca alla romana",
        "Pollo alla griglia",
        "Scaloppine al limone",
        "Bistecca di manzo",
        "Orata al forno",
        "Salmone alla griglia",
    ],
    [
        "Dolci",
        "Tiramisù",
        "Panna cotta",
        "Gelato misto",
        "Affogato",
        "Cannoli siciliani",
        "Torta della nonna",
    ],
];

const prices = [
    ["7,50", "14,90", "9,90", "13,50", "11,50", "15,90"],
    ["5,90", "7,50", "9,50", "12,90", "11,90", "13,50"],
    ["11,50", "12,90", "14,50", "15,90", "14,90", "16,50"],
    ["10,50", "12,90", "13,50", "14,50", "16,90", "15,50"],
    ["23,90", "18,50", "21,50", "27,90", "25,50", "24,90"],
    ["7,50", "6,90", "5,50", "5,90", "7,90", "6,50"],
];
const ingredients = [
    [
        "Pomodoro, basilico, olio",
        "Manzo, rucola, grana",
        "Mozzarella, pomodoro",
        "Vitello, tonno, capperi",
        "Pomodorini, pesto",
        "Salumi, verdure, formaggi",
    ],
    [
        "Lattuga, cetrioli",
        "Insalata, pomodori, carote",
        "Rucola, grana, balsamico",
        "Tonno, cipolla, olive",
        "Pollo, pane, grana",
        "Verdure, mozzarella, olive",
    ],
    [
        "Pomodoro, aglio, basilico",
        "Peperoncino, pomodoro",
        "Ragù, besciamella",
        "Uovo, guanciale, pecorino",
        "Melanzane, ricotta",
        "Manzo, pomodori",
    ],
    [
        "Pomodoro, mozzarella, basilico",
        "Funghi, mozzarella",
        "Acciughe, olive",
        "Prosciutto cotto, mozzarella",
        "Carciofi, funghi, prosciutto",
        "Salame piccante, mozzarella",
    ],
    [
        "Vitello, prosciutto, salvia",
        "Pollo, patate, rosmarino",
        "Vitello, limone",
        "Manzo, verdure",
        "Orata, limone, patate",
        "Salmone, spinaci",
    ],
    [
        "Mascarpone, caffè, cacao",
        "Vaniglia, frutti di bosco",
        "Tre gusti",
        "Espresso, gelato alla vaniglia",
        "Ricotta, pistacchio",
        "Crema, pinoli",
    ],
];
function PrintPreview({ de }: { de: boolean }) {
    return (
        <svg
            viewBox='0 0 320 647'
            className='block h-full w-full'
            role='img'
            aria-label={
                de
                    ? "A4-Speisekarte in zwei Spalten, auf Bildschirmbreite verkleinert"
                    : "Two-column A4 menu scaled to fit the phone"
            }
        >
            <rect width='320' height='647' fill='#a9aaaf' />
            <g fontFamily='Georgia, serif' fill='#28221d'>
                {[12, 443].map((y, i) => (
                    <g key={y} transform={`translate(12 ${y})`}>
                        <rect
                            x='-1'
                            y='2'
                            width='298'
                            height='419'
                            fill='#0003'
                        />
                        <rect width='296' height='419' fill='#fffdf7' />
                        <rect
                            x='7'
                            y='7'
                            width='282'
                            height='405'
                            fill='none'
                            stroke='#987445'
                            strokeWidth='.45'
                        />
                        <text
                            x='148'
                            y='23'
                            textAnchor='middle'
                            fontSize='4.3'
                            letterSpacing='1.5'
                            fill='#885c30'
                        >
                            CUCINA ITALIANA DAL 1987
                        </text>
                        <text
                            x='148'
                            y='40'
                            textAnchor='middle'
                            fontStyle='italic'
                            fontSize='15'
                            fill='#682f22'
                        >
                            Trattoria Bella Vista
                        </text>
                        <path
                            d='M20 50H276 M148 61V380 M20 388H276'
                            stroke='#987445'
                            strokeWidth='.35'
                        />
                        {!i ? (
                            <>
                                {printMenu.map(([category, ...items], k) => (
                                    <g
                                        key={category}
                                        transform={`translate(${k < 3 ? 18 : 157} ${66 + (k % 3) * 108})`}
                                    >
                                        <text
                                            fontSize='7.5'
                                            letterSpacing='.8'
                                            fill='#792f24'
                                            fontWeight='bold'
                                        >
                                            {category.toUpperCase()}
                                        </text>
                                        {items.map((dish, j) => (
                                            <g
                                                key={dish}
                                                transform={`translate(0 ${12 + j * 15})`}
                                                fontSize='5.6'
                                            >
                                                <text fill='#9e7654'>
                                                    {String(
                                                        k * 6 + j + 1,
                                                    ).padStart(2, "0")}
                                                </text>
                                                <text x='10' fontWeight='bold'>
                                                    {dish}
                                                </text>
                                                <text x='121' textAnchor='end'>
                                                    {featured.find(
                                                        (d) => d[0] === dish,
                                                    )?.[3] ?? prices[k][j]}{" "}
                                                    €
                                                </text>
                                                <text
                                                    x='10'
                                                    y='6'
                                                    fontStyle='italic'
                                                    fill='#756d62'
                                                    fontSize='4.9'
                                                >
                                                    {ingredients[k][j]}
                                                </text>
                                            </g>
                                        ))}
                                    </g>
                                ))}
                                <text
                                    x='148'
                                    y='402'
                                    textAnchor='middle'
                                    fontSize='4.8'
                                >
                                    {de
                                        ? "Alle Preise in Euro inkl. MwSt."
                                        : "All prices in euros including VAT."}{" "}
                                    · 1
                                </text>
                            </>
                        ) : (
                            ["Caffetteria", "Bevande"].map((title, col) => (
                                <g
                                    key={title}
                                    transform={`translate(${col ? 157 : 18} 66)`}
                                >
                                    <text fontSize='8' fill='#792f24'>
                                        {title}
                                    </text>
                                    {(col
                                        ? [
                                              "Acqua naturale",
                                              "Acqua frizzante",
                                              "Limonata",
                                              "Aranciata",
                                              "Cola",
                                              "Succo di mela",
                                          ]
                                        : [
                                              "Espresso",
                                              "Espresso doppio",
                                              "Cappuccino",
                                              "Latte macchiato",
                                              "Caffè americano",
                                              "Caffè corretto",
                                          ]
                                    ).map((v, n) => (
                                        <g
                                            key={v}
                                            transform={`translate(0 ${14 + n * 12})`}
                                            fontSize='5.8'
                                        >
                                            <text>{v}</text>
                                            <text x='121' textAnchor='end'>
                                                {[2, 3, 3, 4, 3, 4][n]},50 €
                                            </text>
                                        </g>
                                    ))}
                                </g>
                            ))
                        )}
                    </g>
                ))}
            </g>
            <rect
                x='20'
                y='20'
                width='45'
                height='22'
                rx='6'
                fill='#33343a'
                opacity='.87'
            />
            <text
                x='42.5'
                y='34.5'
                textAnchor='middle'
                fontSize='10'
                fill='white'
            >
                {de ? "1 von 2" : "1 of 2"}
            </text>
        </svg>
    );
}
export function MenuCompare({ lang }: Props) {
    const de = lang === "de",
        [split, set] = useState(50);
    return (
        <div className={panel}>
            <div className='mx-auto max-w-[320px]'>
                <div className='mb-4 grid grid-cols-3 gap-1 rounded-full bg-white/5 p-1 text-sm'>
                    {["PDF", de ? "Vergleich" : "Compare", "Simpli"].map(
                        (name, i) => (
                            <button
                                type='button'
                                className='rounded-full py-2 text-zinc-300 hover:text-white aria-pressed:bg-white/15 aria-pressed:text-white'
                                key={name}
                                onClick={() => set([100, 50, 0][i])}
                                aria-pressed={
                                    i === 0
                                        ? split === 100
                                        : i === 2
                                          ? split === 0
                                          : split > 0 && split < 100
                                }
                            >
                                {name}
                            </button>
                        ),
                    )}
                </div>
                <div
                    style={{ containerType: "inline-size" }}
                    className='relative aspect-[320/696] overflow-hidden rounded-[2rem] bg-zinc-100 text-stone-800 shadow-2xl shadow-black/40 ring-1 ring-white/10 focus-within:ring-2 focus-within:ring-indigo-300'
                >
                    <div className='absolute inset-x-0 top-[7.1%] bottom-0 overflow-hidden bg-[#bcbec2]'>
                        <GuestMenu de={de} />
                        <div
                            className='absolute inset-0'
                            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                        >
                            <PrintPreview de={de} />
                        </div>
                    </div>
                    <BrowserBars />
                    <div
                        className='absolute top-[7.1%] bottom-[10.5%] w-0.5 bg-white shadow-[0_0_4px_#0005]'
                        hidden={split === 0 || split === 100}
                        style={{ left: split + "%" }}
                    >
                        <span className='absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-900/80 px-2 py-1 text-white shadow-lg ring-1 ring-white/70 backdrop-blur-md'>
                            ↔
                        </span>
                    </div>
                    <input
                        aria-label={
                            de
                                ? "PDF mit Simpli vergleichen"
                                : "Compare PDF and Simpli"
                        }
                        aria-valuetext={`PDF ${split} %, Simpli ${100 - split} %`}
                        type='range'
                        min='0'
                        max='100'
                        value={split}
                        onChange={(e) => set(+e.target.value)}
                        className='absolute inset-x-0 top-[7.1%] h-[82.4%] w-full cursor-ew-resize opacity-0 focus-visible:opacity-20'
                    />
                </div>
            </div>
            <p className='mt-4 text-center text-sm text-zinc-400'>
                {de
                    ? "Zieh den Regler über die Karte. Links siehst du ein nachgebautes PDF, rechts einen Ausschnitt als mobile Simpli-Beispielkarte."
                    : "Drag across the menu. The left side is an illustrative PDF layout, the right shows a sample mobile menu in Simpli."}
            </p>
        </div>
    );
}
export function Performance({ lang }: Props) {
    const de = lang === "de",
        [index, set] = useState(0),
        ref = useRef<HTMLDivElement>(null);
    const labels = de
        ? [
              "QR-Weiterleitung",
              "Layout Shift",
              "Stylesheets",
              "Bildgröße",
              "Menüimport",
          ]
        : [
              "QR redirect",
              "Layout shift",
              "Stylesheets",
              "Image size",
              "Menu import",
          ];
    const [before, after] = [
        [370, 215],
        [0.204, 0],
        [15, 2],
        [280, 14],
        [30, 3],
    ][index];
    const unit = [" ms", "", "", " KB", " min"][index];
    return (
        <div className={panel}>
            <Switch labels={labels} index={index} select={set} />
            <div ref={ref} key={index}>
                {[before, after].map((v, j) => (
                    <div className='mt-5' key={j}>
                        <div className='mb-2 flex justify-between'>
                            <span>
                                {j
                                    ? de
                                        ? "Nachher"
                                        : "After"
                                    : de
                                      ? "Vorher"
                                      : "Before"}
                            </span>
                            <b className='tabular-nums text-zinc-50'>
                                {index === 4 ? (j ? "< " : "≈ ") : ""}
                                {v.toLocaleString(lang)}
                                {unit}
                            </b>
                        </div>
                        <div className='h-3 rounded-full bg-black/25'>
                            <div
                                className={
                                    "h-full rounded-full " +
                                    (j ? "bg-teal-300" : "bg-indigo-300")
                                }
                                style={{ width: (100 * v) / before + "%" }}
                            />
                        </div>
                    </div>
                ))}
            </div>
            {index === 0 && (
                <div className='mt-5'>
                    <button
                        type='button'
                        className={button + " motion-reduce:hidden"}
                        onClick={() =>
                            ref.current
                                ?.querySelectorAll(".rounded-full > div")
                                .forEach((el, j) => {
                                    el.getAnimations().forEach((a) =>
                                        a.cancel(),
                                    );
                                    el.animate(
                                        [
                                            {
                                                transform: "scaleX(0)",
                                                transformOrigin: "left",
                                            },
                                            {
                                                transform: "scaleX(1)",
                                                transformOrigin: "left",
                                            },
                                        ],
                                        { duration: 5 * (j ? after : before) },
                                    );
                                })
                        }
                    >
                        {de
                            ? "Vergleich starten · 5× langsamer"
                            : "Replay at ⅕ speed"}
                    </button>
                    <p className='mt-3 text-sm text-zinc-400'>
                        {de
                            ? "Simulation der gemessenen Zeit bis zum ersten Byte. Beide Anfragen starten gleichzeitig."
                            : "Simulation of recorded time to first byte. Both requests start together."}
                    </p>
                </div>
            )}
            {index === 4 && (
                <p className='mt-4 text-sm text-zinc-400'>
                    {de
                        ? "Je nach Umfang der Karte. Der Balken zeigt die Obergrenze von drei Minuten."
                        : "Varies by menu. The bar shows the three-minute upper bound."}
                </p>
            )}
        </div>
    );
}
export function Workflow({ lang }: Props) {
    const [i, set] = useState(0),
        de = lang === "de";
    return (
        <div className={panel}>
            <Switch
                index={i}
                select={set}
                labels={
                    de
                        ? ["Ortstermin", "Angebot", "Arbeitszeit", "Rechnung"]
                        : ["Site visit", "Quote", "Hours", "Invoice"]
                }
            />
            <p aria-live='polite' className='mt-5 leading-relaxed'>
                {
                    (de
                        ? [
                              "Beim Ortstermin beginnt die Planung für den Auftrag.",
                              "Für das Angebot lassen sich Bilder vom Ortstermin auswählen.",
                              "Das Team erfasst Arbeitszeiten. Torga gruppiert sie pro Tag für den Stundenzettel.",
                              "Am Ende steht die Rechnung als XRechnung oder ZUGFeRD.",
                          ]
                        : [
                              "The site visit starts the job planning process.",
                              "Selected photos from the site visit carry over to the quote.",
                              "The team logs hours. Torga groups them by day for timesheets.",
                              "The final invoice can be exported as XRechnung or ZUGFeRD.",
                          ])[i]
                }
            </p>
        </div>
    );
}
