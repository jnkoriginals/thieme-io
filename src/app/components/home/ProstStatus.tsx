import type { Lang } from "@/lib/translations";

export function ProstStatus({ lang }: { lang: Lang }) {
    return (
        <span className='inline-flex items-center gap-2 rounded-full border border-teal-100/20 bg-teal-300/10 px-3 py-1 text-sm font-medium text-teal-100 shadow-[inset_0_1px_1px_#ffffff20] backdrop-blur-md'>
            <span aria-hidden className='size-1.5 rounded-full bg-teal-300' />
            {lang === "de" ? "In Entwicklung" : "In development"}
        </span>
    );
}

export function ProstProgress({ lang }: { lang: Lang }) {
    const de = lang === "de";
    const rows = de
        ? [
              ["Getränkeerkennung", "Prototyp getestet"],
              ["Backend", "Grundfunktionen umgesetzt"],
              ["App für iOS und Android", "In Entwicklung"],
              ["Kartendesign und Bedienung", "In Arbeit"],
              ["Veröffentlichung", "Termin noch offen"],
          ]
        : [
              ["Drink recognition", "Prototype tested"],
              ["Backend", "Core features implemented"],
              ["iOS and Android app", "In development"],
              ["Card design and interactions", "In progress"],
              ["Public release", "No date set"],
          ];
    return (
        <details className='group mt-6 rounded-3xl border border-white/15 bg-gradient-to-br from-teal-300/10 to-indigo-400/5 px-5 shadow-[inset_0_1px_1px_#ffffff18]'>
            <summary className='flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-medium text-zinc-100 [&::-webkit-details-marker]:hidden'>
                {de ? "Wo steht Prost gerade?" : "How far along is Prost?"}
                <span
                    aria-hidden
                    className='text-xl text-teal-200 motion-safe:transition-transform group-open:rotate-45'
                >
                    +
                </span>
            </summary>
            <dl className='pb-3'>
                {rows.map(([name, value]) => (
                    <div
                        key={name}
                        className='flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-white/10 py-3 text-sm'
                    >
                        <dt className='text-zinc-300'>{name}</dt>
                        <dd className='text-teal-100'>{value}</dd>
                    </div>
                ))}
            </dl>
        </details>
    );
}
