import type { MetadataRoute } from "next";
import { CONTENT_UPDATED, languageUrls, pageUrl } from "@/lib/seo";
import { studies } from "@/lib/studies";

export default function sitemap(): MetadataRoute.Sitemap {
    const paths = [
        "",
        "/work/simpli",
        ...Object.keys(studies).map((slug) => `/work/${slug}`),
    ];

    return paths.flatMap((path) =>
        (["de", "en"] as const).map((lang) => ({
            url: pageUrl(lang, path),
            lastModified: CONTENT_UPDATED,
            alternates: { languages: languageUrls(path) },
        })),
    );
}
