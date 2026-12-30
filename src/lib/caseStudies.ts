import type { ArchitectureDiagramContent } from "@/app/[lang]/work/simpli/ArchitectureDiagram";
import type { FlowDiagramContent } from "@/app/[lang]/work/simpli/FlowDiagram";
import type { Lang } from "@/lib/translations";

type CaseStudySection = {
    heading: string;
    paragraphs: string[];
    facts?: { value: string; label: string }[];
    assistantDemo?: boolean;
    /** Shows the performance comparison in place of the facts. */
    performanceDemo?: boolean;
    diagram?: FlowDiagramContent;
    architecture?: ArchitectureDiagramContent;
};

type CaseStudy = {
    metaTitle: string;
    metaDescription: string;
    back: string;
    title: string;
    intro: string;
    live: string;
    demo: string;
    stack: string;
    sections: CaseStudySection[];
};

export const simpliCaseStudy: Record<Lang, CaseStudy> = {
    en: {
        metaTitle: "Simpli: building a digital menu platform for restaurants",
        metaDescription:
            "How Simpli grew from a menu filter idea into a full platform, why the first customers left, and what I built because of it.",
        back: "← Projects",
        title: "Simpli",
        intro: "I started Simpli in 2023 to make restaurant menus easier to read on a phone. I built both the editor restaurants use to publish their menus and the mobile menu guests open with a QR code.",
        live: "Visit Simpli",
        demo: "Try the editor",
        stack: "Next.js · React · Firebase · Gemini · Stripe · Nx · Vercel",
        sections: [
            {
                heading: "A PDF on a phone",
                paragraphs: [
                    "Simpli started at dinner with friends in Stuttgart. We were looking for something vegetarian and wanted to see the drinks first, but that meant digging through a PDF on our phones that was never made for such a small screen. Why can't you just filter this? That question became Simpli.",
                ],
            },
            {
                heading: "From prototype to platform",
                paragraphs: [
                    "It began as nothing more than a prototype of the digital menu. Then I realised restaurants also need a dashboard to set up their menu quickly and easily, so I rebuilt everything from scratch.",
                    "A menu is part of a restaurant’s identity. Owners can choose a theme and adjust the colours, fonts, header and background to match their space.",
                    "I also deliberately separated QR codes from menus. Every code lives on its own and can be assigned any menu, automatically if you like: one menu at lunchtime, another in the evening.",
                ],
            },
            {
                heading: "How the pieces fit together",
                paragraphs: [
                    "Simpli is two apps on one Firebase project. Guests only ever see the Next.js menu site, which renders each menu on the server and caches it. Owners work in a separate Vite dashboard that reads and writes Firestore directly, with security rules deciding what each account can touch. Anything that needs a secret, like Stripe, Gemini or sending email, runs in Cloud Functions.",
                    "Both apps render menus with the same shared package, so the dashboard preview is exactly the menu guests get, not an approximation of it. When an owner saves, a Firestore trigger clears the cache for only the affected menu. The change shows up on the next reload, and guest visits still don't hit the database every time.",
                    "The editor demo builds on the same setup. Every Firebase call in the dashboard goes through one backend interface, and the demo swaps in an in-memory version seeded with the live demo menu. The real editor runs unchanged, nothing touches the database, and a reload resets everything.",
                ],
                architecture: {
                    firebase: "Backend",
                    site: { title: "Menu site", text: "Next.js. Where guests open the menu" },
                    shared: { title: "Menu package", text: "Renders the menu in both apps" },
                    dashboard: { title: "Dashboard", text: "Vite and React. Where owners edit" },
                    data: { title: "Firestore & Storage", text: "Firebase. Security rules check every access" },
                    functions: { title: "Cloud Functions", text: "Triggers and anything with a secret" },
                    services: { title: "Gemini · Stripe · email", text: "External, only reached through functions" },
                    uses: "uses",
                    reads: "cached reads, cleared on save",
                    writes: "direct writes",
                    triggers: "triggers",
                    calls: "API calls",
                },
            },
            {
                heading: "Where AI helps",
                paragraphs: [
                    "The better AI became, the more it could take off restaurants' hands. Translations and suggestions for allergens and tags came first, followed later by spell-checking.",
                ],
            },
            {
                heading: "Why the first customers left",
                paragraphs: [
                    "My first customers didn't renew their subscription. When I looked for the reason, it turned out they had never finished setting up their menu. The barrier was right at the start.",
                    "So I rethought the setup. An onboarding flow now guides new users step by step to their first published menu, and AI import cuts creating a menu from around 30 minutes to under 3, depending on the menu.",
                    "Some settings were buried in submenus. I added a chat assistant so owners could describe a change, review the proposal and confirm it.",
                    "The new onboarding is live. It’s too early to tell whether more restaurants finish setting up their menus.",
                ],
                facts: [
                    { value: "30 → under 3 min", label: "to create a menu, depending on the menu" },
                ],
            },
            {
                heading: "Speeding up the menu import",
                paragraphs: [
                    "When a restaurant uploads a photo or PDF of its menu, Gemini reads it into a draft for the owner to review. Most of the time went into writing one long answer per file. So I split the work up. First I ask Gemini to list the sections and dish names on each page. Then I send out requests in parallel, each covering the details of six dishes. I read the notes, colours and allergen key separately and merge everything into one draft.",
                    "At first I passed along just the section names and dish counts. In one of three runs, eleven pizzas went missing. Now I give every dish on the list an ID and ask again for any IDs missing from the response. If Gemini still can't read a dish, it stays in the draft marked as uncertain. I also check the list against the pages to catch dishes it missed in the first place. In my tests, long menus imported two to three times faster. One-page menus barely changed.",
                ],
                facts: [
                    {
                        value: "7–30 s, down from 8–60 s",
                        label: "to import eight menus individually, ranging from 1 to 21 pages, tested on 29 Dec 2026",
                    },
                ],
            },
            {
                heading: "The model proposes, the dashboard executes",
                paragraphs: [
                    "One decision shaped the assistant more than any other. Owners change their menu by chatting, for example raising every starter by 5%, and the obvious build gives the model write access. I didn't want that: this is a live menu that guests rely on, and a wrong tool call or instructions hidden in imported text shouldn't be able to change it on their own.",
                    "So the Cloud Function only talks to the model. Every tool call goes back to the dashboard, which validates it against the real menu and shows it as a proposal. Nothing is written until the owner confirms. Writes go through the owner's normal permissions, enforced by Firestore rules on the server. Owners can undo ordinary edits like price or text changes, but not deletions, photo replacements, AI-generated images, imports or the creation of menus or locations. Account, billing and imprint settings aren't changeable through chat at all, the assistant can only link to them.",
                    "The trade-off is one extra click per change, which I accepted on purpose. A bad suggestion can still appear, but only as a visible before and after that the owner has to approve. Each message is capped at four model rounds and eight tool calls, so a looping model can't run up costs.",
                ],
                diagram: {
                    propose: "The model proposes",
                    execute: "The dashboard executes",
                    toolCalls: "tool calls",
                    confirm: "owner confirms",
                    model: { title: "Gemini", text: "Suggests changes" },
                    fn: { title: "Cloud Function", text: "Only talks to the model" },
                    dashboard: { title: "Dashboard", text: "Validates and shows a proposal" },
                    store: { title: "Firestore", text: "Rules check every write" },
                },
                assistantDemo: true,
            },
            {
                heading: "The request nobody sees",
                performanceDemo: true,
                paragraphs: [
                    "A scanned code hits a redirect before any of the menu loads, so the guest looks at nothing until it answers. Measured against production it took about 370 ms to first byte, roughly double the menu page it redirects to, for a response the guest never sees.",
                    "It was doing four sequential Firestore round-trips, including a blocking analytics write. The write now runs after the response through waitUntil, because a plain floating promise dies with the serverless function. The two remaining reads run in parallel and are cached, reusing the cache tags the menu page already has, so deactivating a restaurant still stops its codes on the next scan. It now takes about 215 ms.",
                ],
                facts: [
                    {
                        value: "370 → 215 ms",
                        label: "QR redirect, time to first byte",
                    },
                ],
            },
            {
                heading: "A guest menu that doesn't jump",
                paragraphs: [
                    "The theme stylesheet was fetched after hydration, so guests saw a full-screen spinner that was then replaced by the menu. That single swap caused a layout shift of 0.204 on desktop. Mobile hid the problem, because CPU throttling moved the swap before first paint. The theme is known on the server, so its CSS now ships with the HTML. On production the shift now measures 0.",
                    "Rendering the menu on the server exposed two more problems: every dashboard theme was being loaded as a render-blocking stylesheet on the public page, and guests downloaded full-resolution originals for small thumbnails. The shared menu package also runs in the Vite dashboard, so it can't import next/image. The host app now injects an image renderer instead.",
                ],
                facts: [
                    { value: "0.204 → 0", label: "layout shift on desktop" },
                    {
                        value: "15 → 2",
                        label: "stylesheet links on the menu page",
                    },
                    {
                        value: "280 → 14 KB",
                        label: "for a menu image as displayed",
                    },
                ],
            },
            {
                heading: "Limiting costs and abuse",
                paragraphs: [
                    "AI calls cost real money per request, so usage is reserved in a Firestore transaction before the model runs and released again if the request fails with an error. Concurrent requests can't slip past a plan's limit, and a failed request doesn't use up the quota.",
                    "A trial is limited to one per payment method, so a new account doesn't mean a new trial. One-off purchases are confirmed right after payment, with a scheduled job as a backstop for customers who never make it back from the bank's verification page.",
                ],
            },
        ],
    },
    de: {
        metaTitle: "Simpli: Plattform für digitale Speisekarten",
        metaDescription:
            "Wie aus der Idee, Speisekarten filtern zu können, eine Plattform wurde, warum die ersten Kunden absprangen und was ich daraufhin gebaut habe.",
        back: "← Projekte",
        title: "Simpli",
        intro: "Seit 2023 entwickle ich Simpli, damit Gäste Speisekarten bequem auf dem Handy lesen können. Restaurants laden ihre bestehende Karte in meinen Editor hoch und veröffentlichen sie über einen QR-Code.",
        live: "Zu Simpli",
        demo: "Editor ausprobieren",
        stack: "Next.js · React · Firebase · Gemini · Stripe · Nx · Vercel",
        sections: [
            {
                heading: "Ein PDF auf dem Handy",
                paragraphs: [
                    "Simpli entstand bei einem Essen mit Freunden in Stuttgart. Wir suchten etwas Vegetarisches und wollten erst mal die Getränke sehen, aber dafür mussten wir uns auf dem Handy durch ein PDF wühlen, das nie für so einen kleinen Bildschirm gedacht war. Warum kann man das nicht einfach filtern? Aus dieser Frage wurde Simpli.",
                ],
            },
            {
                heading: "Vom Prototyp zur Plattform",
                paragraphs: [
                    "Am Anfang stand nur ein Prototyp der digitalen Karte. Dann wurde mir klar, dass Restaurants auch ein Dashboard brauchen, mit dem sie ihre Karte schnell und einfach einrichten können. Also habe ich alles noch einmal von vorn gebaut.",
                    "Die Speisekarte gehört zum Auftritt eines Restaurants. Deshalb lassen sich Farben, Schriften, Kopfbereich und Hintergrund für jedes Design anpassen.",
                    "Auch die QR-Codes habe ich bewusst von den Karten getrennt. Jeder Code steht für sich und lässt sich einer beliebigen Karte zuweisen, auf Wunsch automatisch: mittags die eine, abends die andere.",
                ],
            },
            {
                heading: "Wie die Teile zusammenspielen",
                paragraphs: [
                    "Simpli besteht aus zwei Apps auf einem Firebase-Projekt. Gäste sehen nur die Kartenseite in Next.js, die jede Karte serverseitig rendert und cacht. Restaurants arbeiten in einem eigenen Vite-Dashboard, das direkt mit Firestore spricht. Was ein Konto lesen und ändern darf, entscheiden die Security Rules. Alles, was einen geheimen Schlüssel braucht, also Stripe, Gemini oder der E-Mail-Versand, läuft in Cloud Functions.",
                    "Beide Apps rendern Karten mit demselben Paket. Die Vorschau im Dashboard ist also genau die Karte, die Gäste sehen, und keine bloße Annäherung. Beim Speichern leert ein Firestore-Trigger gezielt den Cache der betroffenen Karte. So ist die Änderung beim nächsten Neuladen sichtbar, ohne dass jeder Seitenaufruf die Datenbank abfragt.",
                    "Auch die Editor-Demo baut darauf auf. Alle Firebase-Zugriffe im Dashboard laufen über eine einzige Backend-Schnittstelle, und die Demo setzt dort eine In-Memory-Version ein, befüllt mit der echten Demo-Karte. Der Editor läuft unverändert, nichts landet in der Datenbank, und nach dem Neuladen ist alles wieder wie vorher.",
                ],
                architecture: {
                    firebase: "Backend",
                    site: { title: "Kartenseite", text: "Next.js. Hier öffnen Gäste die Karte" },
                    shared: { title: "Karten-Paket", text: "Rendert die Karte in beiden Apps" },
                    dashboard: { title: "Dashboard", text: "Vite und React. Hier bearbeiten Restaurants ihre Karten" },
                    data: { title: "Firestore & Storage", text: "Firebase. Security Rules prüfen jeden Zugriff" },
                    functions: { title: "Cloud Functions", text: "Trigger und alles mit geheimem Schlüssel" },
                    services: { title: "Gemini · Stripe · E-Mail", text: "Extern, nur über die Functions erreichbar" },
                    uses: "nutzt",
                    reads: "liest aus dem Cache, beim Speichern geleert",
                    writes: "schreibt direkt",
                    triggers: "Trigger",
                    calls: "API-Aufrufe",
                },
            },
            {
                heading: "Wo KI hilft",
                paragraphs: [
                    "Je besser KI wurde, desto mehr konnte sie den Restaurants abnehmen. Zuerst Übersetzungen und Vorschläge für Allergene und Tags, später auch die Rechtschreibprüfung.",
                ],
            },
            {
                heading: "Warum die ersten Kunden absprangen",
                paragraphs: [
                    "Dann kam der erste Rückschlag: Meine ersten Kunden verlängerten ihr Abo nicht. Als ich dem nachging, stellte sich heraus, dass sie ihre Karte nie fertig eingerichtet hatten. Die Hürde lag also ganz am Anfang.",
                    "Also habe ich die Einrichtung von Grund auf überarbeitet. Neue Nutzer werden jetzt Schritt für Schritt bis zur ersten veröffentlichten Karte geführt, und der KI-Import verkürzt das Anlegen einer Karte je nach Umfang von rund 30 auf unter 3 Minuten.",
                    "Einige Einstellungen waren tief in Untermenüs versteckt. Im Chat können Restaurants die gewünschte Änderung beschreiben, den Vorschlag prüfen und bestätigen.",
                    "Die neue Einrichtung ist online. Ob damit mehr Restaurants ihre Karte fertigstellen, lässt sich noch nicht beurteilen.",
                ],
                facts: [
                    { value: "30 → unter 3 Min.", label: "zum Anlegen einer Karte, je nach Umfang" },
                ],
            },
            {
                heading: "Wie ich den KI-Import beschleunigt habe",
                paragraphs: [
                    "Lädt ein Restaurant ein Foto oder PDF seiner Karte hoch, liest Gemini die Karte aus und das Restaurant prüft den Entwurf. Am längsten dauerte es, bis Gemini die ganze Antwort geschrieben hatte. Deshalb teile ich die Arbeit jetzt auf. Pro Seite lasse ich zuerst die Kategorien und Gerichte auflisten. Dann laufen viele Anfragen parallel, jede für die Details von sechs Gerichten. Hinweise, Farben und die Allergenlegende lese ich separat aus und füge alles zu einem Entwurf zusammen.",
                    "Anfangs habe ich nur die Namen der Kategorien und die Anzahl der Gerichte weitergegeben. In einem von drei Durchläufen fehlten plötzlich elf Pizzen. Jetzt bekommt jedes Gericht auf der Liste eine ID. Fehlt eine ID in der Antwort, frage ich noch mal nach. Bleibt ein Gericht unleserlich, steht es als unsicher im Entwurf. Ein zusätzlicher Abgleich mit den Seiten soll Gerichte finden, die schon auf der ersten Liste fehlten. Lange Karten ließen sich im Test zwei- bis dreimal so schnell importieren, bei einseitigen Karten änderte sich kaum etwas.",
                ],
                facts: [
                    {
                        value: "7–30 statt 8–60 Sek.",
                        label: "Importdauer bei acht Speisekarten mit 1 bis 21 Seiten, gemessen am 29.12.2026",
                    },
                ],
            },
            {
                heading: "Das Modell schlägt vor, das Dashboard führt aus",
                paragraphs: [
                    "Keine Entscheidung hat den Assistenten so geprägt wie diese. Restaurants ändern ihre Karte per Chat, erhöhen zum Beispiel alle Vorspeisen um 5 %, und am naheliegendsten wäre es, dem Modell dafür Schreibzugriff zu geben. Das wollte ich nicht: Gäste verlassen sich auf diese Karte, und ein falscher Tool-Aufruf oder in importiertem Text versteckte Anweisungen dürfen sie nicht einfach ändern können.",
                    "Deshalb spricht die Cloud Function nur mit dem Modell. Jeder Tool-Aufruf geht zurück ans Dashboard, das ihn gegen die echte Karte prüft und als Vorschlag anzeigt. Geschrieben wird erst, wenn das Restaurant bestätigt hat, und zwar mit den normalen Rechten des Kontos, die Firestore Rules serverseitig durchsetzen. Normale Änderungen an Preisen oder Texten lassen sich rückgängig machen, Löschungen, ersetzte Fotos, KI-Bilder, Importe und neu angelegte Karten oder Standorte dagegen nicht. Konto, Abrechnung und Impressum sind per Chat gar nicht änderbar, dorthin kann der Assistent nur verlinken.",
                    "Das kostet pro Änderung einen zusätzlichen Klick, und den nehme ich bewusst in Kauf. Ein schlechter Vorschlag kann zwar weiterhin auftauchen, aber nur als sichtbarer Vorher-Nachher-Vergleich, den das Restaurant freigeben muss. Außerdem ist jede Nachricht auf 4 Modellrunden und 8 Tool-Aufrufe begrenzt, damit ein Modell in einer Schleife keine Kosten hochtreiben kann.",
                ],
                diagram: {
                    propose: "Das Modell schlägt vor",
                    execute: "Das Dashboard führt aus",
                    toolCalls: "Tool-Aufrufe",
                    confirm: "Restaurant bestätigt",
                    model: { title: "Gemini", text: "Schlägt Änderungen vor" },
                    fn: { title: "Cloud Function", text: "Spricht nur mit dem Modell" },
                    dashboard: { title: "Dashboard", text: "Prüft und zeigt den Vorschlag" },
                    store: { title: "Firestore", text: "Rules prüfen jede Änderung" },
                },
                assistantDemo: true,
            },
            {
                heading: "Die Anfrage, die niemand sieht",
                performanceDemo: true,
                paragraphs: [
                    "Nach dem Scan landet man zuerst bei einer Weiterleitung, und bis die antwortet, sehen Gäste gar nichts. In Produktion dauerte das rund 370 ms bis zum ersten Byte, etwa doppelt so lange wie die Kartenseite dahinter. Und das für eine Antwort, die nie jemand zu Gesicht bekommt.",
                    "Der Grund waren vier aufeinanderfolgende Firestore-Zugriffe, darunter ein blockierender Schreibvorgang für die Analytics. Der läuft jetzt per waitUntil erst nach der Antwort, denn ein nicht abgewartetes Promise würde zusammen mit der Serverless-Funktion abgebrochen. Die beiden verbleibenden Lesezugriffe laufen parallel und werden gecacht. Dabei nutzen sie die Cache-Tags der Kartenseite mit, sodass die Codes eines deaktivierten Restaurants gleich beim nächsten Scan nicht mehr funktionieren. Jetzt sind es rund 215 ms.",
                ],
                facts: [
                    {
                        value: "370 → 215 ms",
                        label: "QR-Weiterleitung, Zeit bis zum ersten Byte",
                    },
                ],
            },
            {
                heading: "Eine Karte, die nicht springt",
                paragraphs: [
                    "Das Theme-Stylesheet wurde erst nach der Hydration geladen. Gäste sahen also zuerst einen bildschirmfüllenden Spinner, bis die Karte ihn ersetzte. Allein dieser Wechsel verursachte auf dem Desktop einen Layout Shift von 0,204. Auf Mobilgeräten fiel das nicht auf, weil die CPU-Drosselung den Wechsel vor den First Paint verschob. Da das Theme schon auf dem Server bekannt ist, wird sein CSS jetzt direkt mit dem HTML ausgeliefert. In Produktion liegt der Shift jetzt bei 0.",
                    "Durch das serverseitige Rendern fielen zwei weitere Probleme auf: Auf der öffentlichen Seite wurden sämtliche Dashboard-Themes als render-blockierende Stylesheets geladen, und Gäste luden für kleine Vorschaubilder die Originale in voller Auflösung. Das gemeinsame Karten-Paket läuft auch im Vite-Dashboard und kann next/image deshalb nicht importieren. Stattdessen übergibt die jeweilige App jetzt ihren eigenen Bild-Renderer.",
                ],
                facts: [
                    {
                        value: "0,204 → 0",
                        label: "Layout Shift auf dem Desktop",
                    },
                    {
                        value: "15 → 2",
                        label: "Stylesheet-Links auf der Kartenseite",
                    },
                    {
                        value: "280 → 14 KB",
                        label: "für ein Kartenbild in Anzeigegröße",
                    },
                ],
            },
            {
                heading: "Kosten und Missbrauch im Griff",
                paragraphs: [
                    "Jeder KI-Aufruf kostet echtes Geld. Deshalb wird das Kontingent schon vor dem Modellaufruf in einer Firestore-Transaktion reserviert und bei einem Fehler wieder freigegeben. So können parallele Anfragen das Limit eines Tarifs nicht umgehen, und eine fehlgeschlagene Anfrage verbraucht kein Kontingent.",
                    "Pro Zahlungsmittel gibt es nur eine Testphase, ein neues Konto bringt also keine neue. Einmalkäufe werden direkt nach der Zahlung bestätigt. Für alle, die von der Verifizierungsseite der Bank nicht mehr zurückkommen, springt ein geplanter Job ein.",
                ],
            },
        ],
    },
};
