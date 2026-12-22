"use client";
import { useState } from "react";
import type { Lang } from "@/lib/translations";

const runs = [
    {
        name: "Coca-Cola Zero",
        brand: "Coca-Cola",
        time: 40.9,
        scores: [97.2, 2.1, 0.6],
        en: ["Cola", "Cola mix", "Lemonade"],
        de: ["Cola", "Cola-Mix", "Limonade"],
        note: [
            "A clear match. The text on the label also identified the brand.",
            "Das Modell erkennt die Cola. Den Markennamen liest Prost vom Etikett ab.",
        ],
    },
    {
        name: "Augustiner",
        brand: "Augustiner",
        time: 42.3,
        scores: [50.6, 32.4, 9.8],
        en: ["Wheat beer", "Beer", "Stout"],
        de: ["Weizenbier", "Bier", "Stout"],
        note: [
            "Right brand, wrong style. The bottle contains Edelstoff, a pale lager.",
            "Richtige Marke, falsche Sorte. In der Flasche ist Edelstoff, ein helles Exportbier.",
        ],
    },
    {
        name: "Afri-Cola",
        brand: "—",
        time: 43.7,
        scores: [86.2, 7.2, 3.3],
        en: ["Stout", "Wheat beer", "Beer"],
        de: ["Stout", "Weizenbier", "Bier"],
        note: [
            "Prost picks a dark beer. Cola doesn’t even make the top three.",
            "Prost tippt auf ein dunkles Bier. Cola taucht unter den ersten drei Vorschlägen gar nicht auf.",
        ],
    },
];
export function Prost({ lang }: { lang: Lang }) {
    const [index, set] = useState(0);
    const de = lang === "de",
        run = runs[index];
    return (
        <div className='relative isolate overflow-hidden rounded-[2rem] bg-[#102522] p-5 sm:p-10'>
            <div
                aria-hidden
                className='absolute inset-0 -z-10'
                style={{
                    background:
                        "radial-gradient(ellipse at 12% 0%, #22675b, transparent 62%), radial-gradient(ellipse at 92% 105%,#333779,transparent 65%)",
                }}
            />
            <div
                className='flex flex-wrap gap-2'
                role='group'
                aria-label={de ? "Testbild wählen" : "Select test sample"}
            >
                {runs.map((r, i) => (
                    <button
                        type='button'
                        key={r.name}
                        aria-pressed={i === index}
                        onClick={() => set(i)}
                        className='rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white transition-colors hover:bg-white/15 aria-pressed:bg-white aria-pressed:text-black'
                    >
                        {r.name}
                    </button>
                ))}
            </div>
            <div
                aria-live='polite'
                aria-atomic
                className='mt-6 grid items-center gap-6 rounded-3xl border border-white/20 bg-white/[.07] p-5 shadow-[inset_0_1px_1px_#ffffff36,0_14px_40px_#0002] backdrop-blur-xl md:grid-cols-2 md:p-8'
            >
                <div>
                    <p className='text-sm text-teal-100'>
                        MobileCLIP-S0 · {de ? "Modellwerte" : "Model scores"}
                    </p>
                    {run[lang].map((name, i) => (
                        <div key={i} className='mt-4'>
                            <div className='flex justify-between text-white'>
                                <span>{name}</span>
                                <span className='tabular-nums'>
                                    {run.scores[i].toLocaleString(lang)} %
                                </span>
                            </div>
                            <div className='mt-1 h-2 rounded-full bg-black/25'>
                                <div
                                    className='h-full rounded-full bg-teal-200 motion-safe:transition-[width] motion-safe:duration-500'
                                    style={{ width: run.scores[i] + "%" }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
                <div className='text-white'>
                    <p className='text-xl font-medium'>
                        {run.note[de ? 1 : 0]}
                    </p>
                    <p className='mt-4 text-sm text-zinc-200'>
                        {de ? "Marke" : "Brand"} · {run.brand}　
                        {de ? "Gefäß" : "Container"} ·{" "}
                        {index === 2
                            ? de
                                ? "Glas"
                                : "Glass"
                            : de
                              ? "Flasche"
                              : "Bottle"}
                    </p>
                    <p className='text-sm text-zinc-200'>
                        Embedding · {run.time.toLocaleString(lang)} ms
                    </p>
                </div>
            </div>
            <p className='mt-5 text-sm text-zinc-200'>
                {de
                    ? "Wähle ein Getränk und vergleiche die Vorschläge. Die Ergebnisse stammen aus Tests auf einem M1 Pro."
                    : "Recorded runs on an M1 Pro CPU. Choose a drink to compare results."}
            </p>
        </div>
    );
}
