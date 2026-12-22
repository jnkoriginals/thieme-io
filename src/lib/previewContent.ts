import type { Lang } from "@/lib/translations";

export type SimpliDemoText = {
    editorAlt: string;
    menuTitle: string;
    skipMenu: string;
    menuActivate: string;
    replayNote: string;
    menuHint: string;
    scenesLabel: string;
    scenes: Record<"prices" | "soldout" | "images" | "translate" | "design", string>;
};

export type NearbyText = {
    screenAlt: string;
    save: string;
    skip: string;
    go: string;
    hint: string;
    routeNote: string;
};

type PreviewContent = {
    intro: {
        role: string;
        before: string;
        simpli: string;
        middle: string;
        mercedes: string;
        after: string;
        note: string;
    };
    simpli: {
        headline: string;
        body: string;
        story: string;
        caseStudy: string;
        demo: string;
        text: SimpliDemoText;
    };
    nearby: {
        tagline: string;
        paragraphs: string[];
        storyHeading: string;
        story: string;
        press: string;
        text: NearbyText;
    };
};

export const previewContent: Record<Lang, PreviewContent> = {
    en: {
        intro: {
            role: "Product Engineer · Stuttgart",
            before: "Hi, I'm Jannik. I build products from the first idea to launch. I’m currently building ",
            simpli: "Simpli",
            middle: ", a digital menu platform for restaurants. I also work as a software developer at ",
            mercedes: "Mercedes-Benz",
            after: ".",
            note: "Mobile Media Student at HdM Stuttgart, graduating 2027",
        },
        simpli: {
            headline: "From printed menu to digital menu in minutes.",
            body: "Restaurants upload an existing menu. Simpli extracts dishes and prices, and guests open the published menu with a QR code. Owners can ask the assistant to suggest edits and review them before saving.",
            story: "I built both sides of Simpli, from the editor restaurants use to the menu guests see at the table.",
            caseStudy: "Read the case study",
            demo: "Open the editor demo",
            text: {
                editorAlt:
                    "The Simpli menu editor with a weekly lunch menu and the first dishes",
                menuTitle: "Live Simpli demo menu",
                skipMenu: "Skip the live menu",
                menuActivate: "Tap to use the menu",
                replayNote:
                    "A scripted replay of the assistant flow, recorded from simpli.menu.",
                menuHint:
                    "This is the live menu guests see. Scroll it, open a dish, change the language.",
                scenesLabel: "Assistant examples",
                scenes: {
                    prices: "Prices",
                    soldout: "Sold out",
                    images: "Photos",
                    translate: "Translation",
                    design: "Design",
                },
            },
        },
        nearby: {
            tagline:
                "What's worth going to, within walking distance, right now.",
            paragraphs: [
                "Picture yourself out in a city, in the mood for a coffee or a drink with friends. But where do you go? There are so many options that you end up not picking any. That's the idea behind nearby: it shows one place at a time as a card. Swipe left for the next one, right to go.",
                "Each card shows distance, rating and whether it's open right now, with one tap to navigate or save it.",
                "Built with Ionic and React and wrapped with Capacitor for iOS and Android.",
            ],
            storyHeading: "How it started",
            story: "Five of us built nearby at HdM Stuttgart from April to July 2025. We presented it at the university and edit.Magazin covered it. In 2026 I continued on my own. I redesigned the cards and onboarding, added haptic feedback and built a backend that keeps the Google API key on the server and limits requests.",
            press: "Read the press article",
            text: {
                screenAlt:
                    "Real nearby app screen with location, filters and swipe actions",
                save: "Save for later",
                skip: "Next place",
                go: "Let's go",
                hint: "Swipe the card.",
                routeNote: "In the app, this opens the route in Apple Maps or Google Maps.",
            },
        },
    },
    de: {
        intro: {
            role: "Product Engineer · Stuttgart",
            before: "Hi, ich bin Jannik. Ich entwickle Produkte von der ersten Idee bis zum Launch. Mein aktuelles Projekt ist ",
            simpli: "Simpli",
            middle: ", eine Plattform für digitale Speisekarten. Außerdem arbeite ich als Werkstudent bei ",
            mercedes: "Mercedes-Benz",
            after: ".",
            note: "Mobile-Medien-Studium an der HdM Stuttgart, Abschluss 2027",
        },
        simpli: {
            headline: "In wenigen Minuten zur digitalen Speisekarte.",
            body: "Restaurants laden ihre bisherige Speisekarte hoch. Simpli übernimmt Gerichte und Preise. Gäste öffnen die veröffentlichte Karte per QR-Code. Änderungen lassen sich im Chat vorbereiten und vor dem Speichern prüfen.",
            story: "Ich habe Simpli selbst entwickelt, vom Editor für die Restaurants bis zur Karte, die Gäste am Tisch sehen.",
            caseStudy: "Case Study lesen",
            demo: "Editor-Demo öffnen",
            text: {
                editorAlt:
                    "Der Simpli-Editor mit Mittagstisch und den ersten Gerichten der Karte",
                menuTitle: "Live-Demo der Simpli-Speisekarte",
                skipMenu: "Live-Karte überspringen",
                menuActivate: "Zum Ausprobieren tippen",
                replayNote:
                    "Aufzeichnung eines vorbereiteten Ablaufs mit dem Assistenten auf simpli.menu.",
                menuHint:
                    "Genau diese Karte sehen auch die Gäste. Scroll durch, öffne ein Gericht oder wechsle die Sprache.",
                scenesLabel: "Das kann der Assistent",
                scenes: {
                    prices: "Preise",
                    soldout: "Ausverkauft",
                    images: "Fotos",
                    translate: "Übersetzung",
                    design: "Design",
                },
            },
        },
        nearby: {
            tagline: "Was sich gerade lohnt, nur ein paar Schritte entfernt.",
            paragraphs: [
                "Stell dir vor, du bist in einer Stadt unterwegs und willst einen Kaffee trinken oder mit Freunden in eine Bar. Aber wo gehst du hin? Es gibt so viele Möglichkeiten, dass man sich am Ende für keine entscheidet. Genau daraus ist nearby entstanden: Die App zeigt immer nur einen Ort. Ein Wisch nach links zeigt den nächsten, ein Wisch nach rechts startet den Weg dorthin.",
                "Auf jeder Karte siehst du Entfernung, Bewertung und ob gerade geöffnet ist. Mit einem Tipp startest du die Navigation oder merkst dir den Ort.",
                "Gebaut mit Ionic und React, per Capacitor als App für iOS und Android verpackt.",
            ],
            storyHeading: "Wie alles anfing",
            story: "Von April bis Juli 2025 haben wir nearby zu fünft an der HdM Stuttgart entwickelt und dort vorgestellt. Das edit.Magazin hat darüber berichtet. 2026 habe ich die App allein weiterentwickelt. Ich habe die Karten und die Einführung in die App überarbeitet, haptisches Feedback ergänzt und ein Backend gebaut, das den Google-API-Schlüssel schützt und Anfragen begrenzt.",
            press: "Presseartikel lesen",
            text: {
                screenAlt:
                    "Screenshot der nearby-App mit Standort, Filtern und Swipe-Aktionen",
                save: "Für später merken",
                skip: "Nächster Ort",
                go: "Auf geht's",
                hint: "Wisch die Karte zur Seite.",
                routeNote: "In der App öffnet sich hier die Route in Apple Maps oder Google Maps.",
            },
        },
    },
};
