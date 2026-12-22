"use client";

import { useState } from "react";
import { previewMore } from "@/lib/previewMore";
import type { Lang } from "@/lib/translations";
import { ExternalIcon } from "@/app/components/ExternalIcon";

const TRACK_ID = "7iIZ5H7Bqkoj6lXLQtKj92";
const SPOTIFY_URL = `https://open.spotify.com/track/${TRACK_ID}`;

// Load Spotify only after the visitor opens the player.
export function MusicPlayer({ lang }: { lang: Lang }) {
    const text = previewMore[lang].music;
    const [open, setOpen] = useState(false);
    const playerUrl = `https://open.spotify.com/embed/track/${TRACK_ID}?theme=0`;

    const spotifyLink = (
        <a
            href={SPOTIFY_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300'
        >
            {text.spotify}<ExternalIcon />
        </a>
    );

    if (open) {
        return (
            <div className='mt-6'>
                <iframe
                    src={playerUrl}
                    title={text.title}
                    allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
                    className='h-[152px] w-full rounded-2xl border-0'
                />
                <div className='mt-2 flex flex-wrap gap-x-5 gap-y-1'>
                    <button
                        type='button'
                        onClick={() => setOpen(false)}
                        className='text-sm text-zinc-400 transition-colors hover:text-zinc-100'
                    >
                        {text.close}
                    </button>
                    {spotifyLink}
                </div>
            </div>
        );
    }

    return (
        <div className='mt-8 flex items-center gap-3 text-sm'>
            <button
                type='button'
                onClick={() => setOpen(true)}
                aria-label={text.play}
                className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-950 shadow-[0_6px_20px_-6px_rgba(52,211,153,0.45)] transition-transform hover:scale-105 active:scale-95 motion-reduce:transform-none'
            >
                <svg
                    viewBox='0 0 24 24'
                    fill='currentColor'
                    aria-hidden='true'
                    className='ml-0.5 h-4 w-4'
                >
                    <path d='M7 4.5v15l13-7.5z' />
                </svg>
            </button>
            <div>
                <p className='text-zinc-100'>
                    {text.intro}
                    <span className='text-zinc-500'> · </span>
                    {spotifyLink}
                </p>
                <button
                    type='button'
                    tabIndex={-1}
                    onClick={() => setOpen(true)}
                    className='text-left text-zinc-400 transition-colors hover:text-zinc-100'
                >
                    {text.track}
                </button>
            </div>
        </div>
    );
}
