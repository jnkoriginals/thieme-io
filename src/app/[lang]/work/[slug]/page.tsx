import {
    Guide,
    End,
    Compare,
    SwipeLab,
    Quota,
    Workflow,
} from "@/app/components/studies/Study";
import { ProstProgress, ProstStatus } from "@/app/components/home/ProstStatus";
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

const cases = {
    prost: {
        name: "Prost",
        intro: {de:"Mit zwei Designern entwickle ich eine App, mit der Freunde einander per Foto zuprosten und die Momente als Karten sammeln.",en:"I’m building an app with two designers that lets friends toast each other with photos and collect those moments as cards."},
        stack: "Flutter · Supabase · Python · MobileCLIP · ONNX Runtime",
        en: [
            [
                "A toast between friends",
                "You’re having coffee in Stuttgart. A friend in another city sends you a photo of their espresso. With Prost, you can toast them back with a photo of your own. Each photo becomes a card in your collection, so you can look back at the moment long after the cups are empty.",
            ],
            [
                "From a photo to a collection",
                "You take a photo in the app, confirm the drink and share your card in the friends feed. Friends can respond with an emoji or a photo. We’re planning weekly challenges that unlock special reward cards.",
            ],
            [
                "What runs on the phone",
                "I’m building the camera, cards and feed in Flutter for iOS and Android. Supabase handles accounts, shared photos and replies. I designed the recognition prototype to run on the phone. The timings below come from tests on a Mac with an M1 Pro chip.",
            ],
            [
                "Keeping the camera flow short",
                "Scrolling through a drinks list interrupts the moment. The idea is to suggest a drink as soon as someone takes a photo. They can accept or correct it before sharing the card.",
            ],
            [
                "Two colas, two very different results",
                "Prost recognized a Coca-Cola Zero almost instantly. For a photo of Afri-Cola, its top three guesses were all beers. Compare the two colas below, then try the beer.",
            ],
            [
                "Reading the label",
                "In 4 of 24 brand tests the model guessed the wrong brand from appearance alone. In the Apple Vision prototype I read the label and match the text against known brands. If nothing matches, the field stays blank. This test doesn’t cover Android.",
            ],
            [
                "Choosing a model for the phone",
                "I compared two versions of MobileCLIP. The smaller model, S0, takes up 23 MB and identified the right drink group in 24 of 30 photos. S1 got two more right. I also used these photos to refine the descriptions the model compares against, so I’ll need fresh images to see how well those results hold up.",
            ],
            [
                "Did the move to Dart change the results?",
                "I wrote the prototype in Python and ported the image preparation code to Dart for the app. A script compared both versions on 81 photos, from the resized pixels to the final prediction. They agreed on 78 photos. In the other three, the top two choices were almost tied. Agreement measures consistency. Both versions can still mistake a cola for a beer.",
            ],
        ],
        de: [
            [
                "Ein Prost unter Freunden",
                "Du sitzt in Stuttgart beim Kaffee. Ein Freund schickt dir aus einer anderen Stadt ein Foto von seinem Espresso. Mit Prost kannst du ihm mit einem Foto deiner eigenen Tasse zurückprosten. Aus jedem Foto wird eine Karte in deiner Sammlung. So kannst du dich später noch an den gemeinsamen Kaffee erinnern, auch wenn ihr in verschiedenen Städten wart.",
            ],
            [
                "Vom Foto zur Sammlung",
                "Du machst ein Foto in der App, bestätigst das Getränk und teilst die Karte im Freundeskreis. Wer sie im Feed sieht, kann mit einem Emoji oder einem eigenen Foto antworten. Für wöchentlich wechselnde Challenges planen wir besondere Karten als Belohnung.",
            ],
            [
                "Was auf dem Handy passiert",
                "Kamera, Karten und Feed entwickle ich mit Flutter. Für Nutzerkonten, geteilte Fotos und Antworten nutze ich Supabase. Die Bilderkennung soll direkt auf dem Smartphone laufen. Die Zeiten in der Demo habe ich auf einem Mac mit M1 Pro gemessen.",
            ],
            [
                "Weniger tippen beim Anstoßen",
                "Wer gerade mit Freunden anstößt, möchte nicht durch eine Getränkeliste scrollen. Die App soll deshalb direkt nach dem Foto ein Getränk vorschlagen. Vor dem Teilen lässt sich der Vorschlag bestätigen oder korrigieren.",
            ],
            [
                "Zwei Fotos von Cola, zwei ganz verschiedene Ergebnisse",
                "Auf einem Foto von Coca-Cola Zero erkannte Prost sofort eine Cola. Bei Afri-Cola landeten gleich drei Biersorten auf den ersten Plätzen. Wähle unten die beiden Colas und anschließend das Bier aus.",
            ],
            [
                "Warum Prost das Etikett liest",
                "Bei 4 von 24 Markentests lag das Modell mit seiner Einschätzung anhand des Flaschenbilds falsch. Im Prototyp lese ich deshalb mit Apple Vision das Etikett aus und gleiche den Text mit bekannten Marken ab. Ohne Treffer bleibt das Feld leer. Android war nicht Teil dieses Tests.",
            ],
            [
                "Welches Modell eignet sich fürs Smartphone?",
                "Ich habe zwei Varianten von MobileCLIP verglichen. Die kleinere Variante S0 braucht 23 MB Speicher und ordnete 24 von 30 Fotos der richtigen Getränkegruppe zu. S1 schaffte zwei Treffer mehr. Mit denselben Fotos habe ich auch die Beschreibungen verfeinert, mit denen das Modell die Bilder vergleicht. Wie gut das im Alltag funktioniert, muss sich deshalb noch an neuen Aufnahmen zeigen.",
            ],
            [
                "Erkennt die App dasselbe wie der Prototyp?",
                "Den Prototyp habe ich in Python geschrieben. Für die App habe ich die Bildverarbeitung in Dart umgesetzt. Ein Skript vergleicht beide Versionen Schritt für Schritt, vom Verkleinern der Bilder bis zur Vorhersage. Bei 78 von 81 Fotos kamen beide zum selben Ergebnis. Bei den übrigen drei lagen die beiden besten Vorschläge fast gleichauf. Auch wenn beide Versionen übereinstimmen, können sie eine Cola für Bier halten.",
            ],
        ],
    },
    nearby: {
        name: "nearby",
        intro: {de:"2025 haben wir nearby zu fünft an der HdM entwickelt. Seit 2026 arbeite ich allein daran, die Wahl des nächsten Cafés oder der nächsten Bar einfacher zu machen.",en:"Five of us built nearby at HdM in 2025. In 2026 I took on the redesign myself to make picking a café or bar easier."},
        stack: "Ionic · React · TypeScript · Capacitor",
        en: [
            [
                "One place at a time",
                "The more cafés we compared on our phones, the harder it was to pick one. So nearby shows one place at a time. Swipe left to skip or right to choose. The buttons work too.",
            ],
            [
                "Rebuilding the interaction",
                "In my 2026 draft, swiping right saved a place. Saving somewhere for later and deciding where to go now are two different intentions. Today, swiping right opens the “Let’s go” screen. A separate bookmark saves the place for later.",
            ],
            [
                "When does a swipe count?",
                "A small movement while scrolling shouldn’t dismiss a place. The app checks both distance and speed. The dashed lines mark the slow swipe threshold. The app gives haptic feedback and offers buttons for the same actions.",
            ],
            [
                "Keeping requests under control",
                "I moved Google Places requests behind my own backend. The API key stays off the device and rounded coordinates plus radius define an area. Repeat visits count once per day. Separate device, IP and global limits cap requests. This example allows three new areas per day.",
            ],
        ],
        de: [
            [
                "Ein Ort nach dem anderen",
                "Je mehr Cafés wir auf dem Handy verglichen, desto schwerer fiel die Wahl. Deshalb zeigt nearby immer nur einen Vorschlag. Wir wollten uns für ein Ziel entscheiden, bevor der Spaziergang vorbei ist. Wische nach links zum nächsten Ort oder nach rechts zum Auswählen. Die Buttons funktionieren auch.",
            ],
            [
                "Die Swipe-Karte im Wandel",
                "In meinem Entwurf von 2026 bedeutete ein Wisch nach rechts noch „Merken“. Aber einen Ort für später zu speichern und sich jetzt dafür zu entscheiden, sind zwei verschiedene Dinge. Deshalb öffnet der Wisch heute die Ansicht „Auf geht’s!“. Zum Merken gibt es ein eigenes Lesezeichen.",
            ],
            [
                "Wann zählt ein Wisch?",
                "Eine kleine Bewegung beim Scrollen soll keinen Ort überspringen. Dafür prüft die App Strecke und Tempo. Die gestrichelten Linien zeigen die Schwelle für einen langsamen Wisch. In der App gibt es haptisches Feedback. Wer lieber tippt, kann dieselben Aktionen über Buttons auslösen.",
            ],
            [
                "Kosten im Blick",
                "Anfragen an Google Places laufen über mein eigenes Backend. Der API-Schlüssel bleibt auf dem Server. Ein Gebiet ergibt sich aus gerundeten Koordinaten und Suchradius. Dasselbe Gebiet zählt nur einmal pro Tag. Zusätzlich begrenze ich Anfragen pro Gerät und IP und setze ein Gesamtlimit für Anfragen. Probier das hier mit drei Beispielgebieten pro Tag aus.",
            ],
        ],
    },
    torga: {
        name: "Torga",
        intro: {de:"Für einen Gartenbaubetrieb habe ich eine Webanwendung entwickelt, die Fotos vom Ortstermin, Angebote und Arbeitszeiten zusammenführt.",en:"I worked on a web app for a landscaping business to bring site photos, quotes and time tracking together."},
        stack: "Java 21 · Spring Boot · React · MySQL",
        de: [
            [
                "Ein Auftrag aus dem Gartenbau",
                "Ich entwickelte Torga allein und übergab das Projekt vor der Fertigstellung, weil mir die Zeit für die weitere Entwicklung fehlte. Hier zeige ich, was bis dahin entstanden ist.",
            ],
            [
                "Vom Ortstermin zum Angebot",
                "Welche Fotos vom Ortstermin gehören ins Angebot? In Torga kann der Betrieb einzelne Aufnahmen auswählen. Das Angebot verweist auf die Originalbilder. So bleibt der Bezug zum Ortstermin erhalten, ohne dass jemand die Dateien erneut hochladen muss.",
            ],
            [
                "Arbeitszeiten im Überblick",
                "Für den Stundenzettel müssen einzelne Buchungen einem Tag und einer Person zugeordnet werden. Im Java-Backend gruppierte ich die Einträge nach dem Datum des Arbeitsbeginns und verknüpfte die Mitarbeiter-IDs mit den Namen. Für den Export habe ich PDF und CSV vorgesehen.",
            ],
            [
                "Zwei Wege zur E-Rechnung",
                "Für die Rechnungsstellung habe ich zwei Exportformate umgesetzt. XRechnung liefert strukturierte XML-Daten. Bei ZUGFeRD sind diese Daten in ein lesbares PDF eingebettet. So lässt sich dieselbe Rechnung am Bildschirm prüfen und maschinell verarbeiten.",
            ],
        ],
        en: [
            [
                "A commission from a landscaping business",
                "I was the sole developer. When I could no longer dedicate the time the project needed, I handed it over before completion. Here’s what I built during my time on Torga.",
            ],
            [
                "From site visit to quote",
                "Which photos from a site visit belong in the quote? I built a way to select individual shots and link them to the quote. Each link points back to the original image, so the team can reuse photos without uploading them again.",
            ],
            [
                "Turning clock-ins into timesheets",
                "A timesheet needs to show who worked on which day. I used Java Streams to group entries by the date each shift started and matched employee IDs to names. The project includes PDF and CSV exports.",
            ],
            [
                "Two invoice formats",
                "I implemented two e-invoice exports. XRechnung provides structured XML data. ZUGFeRD embeds invoice data in a readable PDF, so a person can check the same document that accounting software processes.",
            ],
        ],
    },
};
type Props = { params: Promise<{ lang: string; slug: string }> };
export function generateStaticParams() {
    return Object.keys(cases).map((slug) => ({ slug }));
}
async function resolve({ params }: Props) {
    const { lang, slug } = await params;
    if ((lang !== "de" && lang !== "en") || !Object.hasOwn(cases, slug))
        notFound();
    const item = cases[slug as keyof typeof cases];
    return { lang, slug, item, sections: item[lang] } as const;
}
export async function generateMetadata(props: Props) {
    const { item, lang, slug } = await resolve(props);
    return {
        title: item.name + " · Jannik Thieme",
        description: item.intro[lang],
        alternates: {
            canonical: `/${lang}/work/${slug}`,
            languages: { de: "/de/work/" + slug, en: "/en/work/" + slug },
        },
    };
}
export default async function Study(props: Props) {
    const { lang, slug, item, sections } = await resolve(props);
    return (
        <main>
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
                        <h2 className={H2}>
                            {lang === "de"
                                ? "Was wir als Nächstes testen wollen"
                                : "What we want to test next"}
                        </h2>
                        <p className={`mt-4 ${P}`}>
                            {lang === "de"
                                ? "Wie gut funktioniert die Erkennung bei wenig Licht, mit halb leeren Gläsern oder wenn mehrere Getränke auf dem Tisch stehen? Dafür möchte ich neue Fotos aus dem Alltag nutzen. Genauso wichtig ist mir, wie schnell sich ein falscher Vorschlag beim Erstellen einer Karte korrigieren lässt. Einen Termin für die Veröffentlichung gibt es noch nicht."
                                : "How well does recognition work in low light, with half-empty glasses or several drinks on a table? I want to test fresh photos from everyday settings and see how quickly people can correct a wrong suggestion while making a card. We haven’t set a release date yet."}
                        </p>
                    </section>
                )}
                <End lang={lang} slug={slug} />
            </article>
            <ClosingFooter lang={lang} />
        </main>
    );
}
