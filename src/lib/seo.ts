import type { Metadata } from "next";
import { translations, type Lang } from "@/lib/translations";

export const SITE_URL = "https://thieme.io";

/** Bump when page content changes. Feeds the sitemap and the structured data. */
export const CONTENT_UPDATED = "2026-12-23";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const pageUrl = (lang: Lang, path = "") => `${SITE_URL}/${lang}${path}`;

export const languageUrls = (path = "") => ({
    de: pageUrl("de", path),
    en: pageUrl("en", path),
    "x-default": pageUrl("de", path),
});

export function pageMetadata({
    lang,
    path = "",
    title,
    description,
    type,
}: {
    lang: Lang;
    path?: string;
    title: string;
    description: string;
    type: "article" | "profile";
}): Metadata {
    const url = pageUrl(lang, path);

    return {
        title,
        description,
        alternates: {
            canonical: url,
            languages: languageUrls(path),
            types: { "text/plain": `${SITE_URL}/llms.txt` },
        },
        openGraph: {
            title,
            description,
            url,
            siteName: "Jannik Thieme",
            type,
            locale: lang === "de" ? "de_DE" : "en_US",
            alternateLocale: lang === "de" ? "en_US" : "de_DE",
            images: [
                { url: "/og.png", width: 1200, height: 630, alt: "Jannik Thieme" },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: ["/og.png"],
        },
    };
}

/** Site-wide entities. Other pages point to them by @id. */
export const siteJsonLd = (lang: Lang) => ({
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Person",
            "@id": PERSON_ID,
            name: "Jannik Thieme",
            alternateName: "JnK",
            url: SITE_URL,
            image: `${SITE_URL}/avatar.png`,
            jobTitle: "Product Engineer",
            description: translations[lang].metadata.description,
            address: {
                "@type": "PostalAddress",
                addressLocality: "Stuttgart",
                addressCountry: "DE",
            },
            worksFor: {
                "@type": "Organization",
                name: "Mercedes-Benz AG",
            },
            // Still enrolled, so not alumniOf.
            affiliation: {
                "@type": "CollegeOrUniversity",
                name: "Hochschule der Medien Stuttgart",
                url: "https://www.hdm-stuttgart.de",
            },
            knowsLanguage: ["de", "en", "es", "fr"],
            knowsAbout: [
                "Product Engineering",
                "Full-Stack Development",
                "React",
                "Next.js",
                "Angular",
                "TypeScript",
                "Python",
                "Spring Boot",
                "Mobile App Development",
                "DevOps",
                "AWS",
                "Kubernetes",
                "Sound Design",
            ],
            sameAs: [
                "https://www.linkedin.com/in/jannik-thieme-51878a354/",
                "https://soundcloud.com/jnkoriginals",
            ],
        },
        {
            "@type": "WebSite",
            "@id": WEBSITE_ID,
            url: SITE_URL,
            name: "Jannik Thieme",
            inLanguage: ["de", "en"],
            publisher: { "@id": PERSON_ID },
        },
    ],
});

export const profileJsonLd = (lang: Lang) => ({
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": pageUrl(lang),
    url: pageUrl(lang),
    name: translations[lang].metadata.title,
    inLanguage: lang,
    dateModified: CONTENT_UPDATED,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
});

export function caseStudyJsonLd({
    lang,
    path,
    name,
    headline,
    description,
    stack,
}: {
    lang: Lang;
    path: string;
    name: string;
    headline: string;
    description: string;
    stack: string;
}) {
    const url = pageUrl(lang, path);

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Article",
                "@id": `${url}#article`,
                mainEntityOfPage: url,
                headline,
                description,
                image: `${SITE_URL}/og.png`,
                inLanguage: lang,
                dateModified: CONTENT_UPDATED,
                keywords: stack.split(" · "),
                author: {
                    "@type": "Person",
                    "@id": PERSON_ID,
                    name: "Jannik Thieme",
                    url: SITE_URL,
                },
                isPartOf: { "@id": WEBSITE_ID },
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Jannik Thieme",
                        item: pageUrl(lang),
                    },
                    { "@type": "ListItem", position: 2, name, item: url },
                ],
            },
        ],
    };
}
