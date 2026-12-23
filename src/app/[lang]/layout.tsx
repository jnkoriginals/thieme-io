import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { Providers } from "@/app/providers";
import { Navbar } from "@/app/components/Navbar";
import { JsonLd } from "@/app/components/JsonLd";
import { SITE_URL, pageMetadata, siteJsonLd } from "@/lib/seo";
import { translations, type Lang } from "@/lib/translations";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

type Props = {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
};

// Only /de and /en exist; anything else (e.g. /avatar.jpg) must 404 instead of rendering the homepage.
export const dynamicParams = false;

const isLang = (lang: string): lang is Lang => lang in translations;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lang: rawLang } = await params;
    const lang = isLang(rawLang) ? rawLang : "de";

    return {
        metadataBase: new URL(SITE_URL),
        ...pageMetadata({
            lang,
            ...translations[lang].metadata,
            type: "profile",
        }),
        robots: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    };
}

export function generateStaticParams() {
    return [{ lang: "de" }, { lang: "en" }];
}

export default async function LangLayout({ children, params }: Props) {
    const { lang } = await params;
    if (!isLang(lang)) notFound();

    return (
        <html lang={lang} suppressHydrationWarning>
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                <JsonLd data={siteJsonLd(lang)} />
                <Providers>
                    <Navbar lang={lang} />
                    {children}
                </Providers>
            </body>
        </html>
    );
}
