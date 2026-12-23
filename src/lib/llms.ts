import { simpliCaseStudy } from "@/lib/caseStudies";
import { previewContent } from "@/lib/previewContent";
import { previewMore } from "@/lib/previewMore";
import { SITE_URL, pageUrl } from "@/lib/seo";
import { prostNext, prostProgress, studies } from "@/lib/studies";
import { translations } from "@/lib/translations";

// Plain-text versions of the site for AI agents (https://llmstxt.org), built
// from the same content as the pages so they can't drift apart.
const home = previewContent.en;
const more = previewMore.en;
const simpli = simpliCaseStudy.en;

// Sentences that point at an interactive demo, reworded for plain text.
const DEMO_REFERENCES: [string, string][] = [
    [
        "The timings below come from tests on a Mac with an M1 Pro chip.",
        "In three recorded runs on a Mac with an M1 Pro chip, computing the image embedding took 41 to 44 ms per photo.",
    ],
    [
        "Compare the two colas below, then try the beer.",
        "For a bottle of Augustiner Edelstoff, it got the brand right but suggested wheat beer instead of pale lager.",
    ],
    [" The dashed lines mark the slow swipe threshold.", ""],
    [" This example allows three new areas per day.", ""],
];

const studyText = Object.values(studies)
    .flatMap((study) => study.en.map(([, body]) => body))
    .join("\n");

for (const [sentence] of DEMO_REFERENCES) {
    // Fails the build when the page copy changes, so no stale reference slips through.
    if (!studyText.includes(sentence))
        throw new Error(`llms.ts: sentence not found in studies: "${sentence}"`);
}

const toPlainText = (body: string) =>
    DEMO_REFERENCES.reduce((text, [from, to]) => text.replace(from, to), body);

const extraSections: Record<string, { heading: string; body: string }[]> = {
    prost: [
        {
            heading: "Development status",
            body: prostProgress.en
                .map(([name, status]) => `- ${name}: ${status}`)
                .join("\n"),
        },
        prostNext.en,
    ],
};

const caseStudies = [
    {
        name: simpli.title,
        path: "/work/simpli",
        intro: simpli.intro,
        stack: simpli.stack,
        sections: simpli.sections.map((section) => ({
            heading: section.heading,
            body: [
                ...section.paragraphs,
                section.facts
                    ?.map((fact) => `- ${fact.value} (${fact.label})`)
                    .join("\n"),
            ]
                .filter(Boolean)
                .join("\n\n"),
        })),
    },
    ...Object.entries(studies).map(([slug, study]) => ({
        name: study.name,
        path: `/work/${slug}`,
        intro: study.intro.en,
        stack: study.stack,
        sections: [
            ...study.en.map(([heading, body]) => ({
                heading,
                body: toPlainText(body),
            })),
            ...(extraSections[slug] ?? []),
        ],
    })),
];

const header = `# Jannik Thieme

> ${translations.en.metadata.description}

${home.intro.role}. ${home.intro.note}.`;

const links = `## Profile

- [Homepage (English)](${pageUrl("en")}): Projects, experience, education, skills and contact form
- [Homepage (German)](${pageUrl("de")}): Same content in German
- [LinkedIn](https://www.linkedin.com/in/jannik-thieme-51878a354/)
- [SoundCloud](https://soundcloud.com/jnkoriginals): Music released as JnK
- [Contact form](${pageUrl("en")}#contact)`;

const otherWork = more.work.filter(
    (item) => !caseStudies.some((study) => study.name === item.name),
);

export const llmsTxt = `${header}

${links}

## Case studies

${caseStudies.map((s) => `- [${s.name}](${pageUrl("en", s.path)}): ${s.intro}`).join("\n")}

German versions use /de instead of /en in the URL.

## Products

- [Simpli](https://simpli.menu): ${home.simpli.body}

## Optional

- [Full text](${SITE_URL}/llms-full.txt): All case studies, experience, education and skills in one file
`;

const entries = (items: typeof more.experience) =>
    items
        .map((item) =>
            [
                `### ${item.title}`,
                `${item.place} (${item.period})`,
                item.detail?.map((d) => `- ${d}`).join("\n"),
                item.tags && `Technologies: ${item.tags.join(", ")}`,
            ]
                .filter(Boolean)
                .join("\n\n"),
        )
        .join("\n\n");

export const llmsFullTxt = `${header}

${more.about}

${links}

## ${more.experienceLabel}

${entries(more.experience)}

## ${more.educationLabel}

${entries(more.education)}

## ${more.skillsLabel}

${more.skills.map((s) => `- ${s.category}: ${s.items}`).join("\n")}

${caseStudies
    .map(
        (s) => `## Case study: ${s.name}

URL: ${pageUrl("en", s.path)}

${s.intro}

Technologies: ${s.stack}

${s.sections.map((section) => `### ${section.heading}\n\n${section.body}`).join("\n\n")}`,
    )
    .join("\n\n")}

## ${more.workHeading}

${otherWork
    .map((item) =>
        [
            `### ${item.name}`,
            `${item.type}. ${item.body}`,
            `Technologies: ${item.stack}`,
            item.links.map((l) => `- [${l.label}](${l.href})`).join("\n"),
        ]
            .filter(Boolean)
            .join("\n\n"),
    )
    .join("\n\n")}
`;
