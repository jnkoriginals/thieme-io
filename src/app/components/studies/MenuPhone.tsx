import Image from "next/image";
import {
    IoChevronBack,
    IoCopyOutline,
    IoReload,
    IoWifi,
    IoNotificationsOff,
    IoFilter,
    IoSearchOutline,
} from "react-icons/io5";

const glass =
    "flex h-[12cqw] items-center rounded-full bg-[#402f35]/70 text-white backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_1px_#ffffff59,inset_0_0_0_1px_#ffffff24,0_2px_8px_#0003]";

export function BrowserBars() {
    return (
        <div
            aria-hidden
            className='pointer-events-none absolute inset-0 text-white'
        >
            <div className='absolute inset-x-0 top-0 flex h-[7.1%] items-center justify-between bg-[#27161c] pl-[10.5%] pr-[9%] text-[4.2cqw] font-semibold'>
                <span className='flex items-center gap-[.7cqw]'>
                    19:22
                    <IoNotificationsOff className='text-[3.7cqw]' />
                </span>
                <div className='flex items-center gap-[1.5cqw]'>
                    <svg
                        viewBox='0 0 20 12'
                        fill='currentColor'
                        className='w-[5cqw]'
                    >
                        {[6, 8, 10, 12].map((h, i) => (
                            <rect
                                key={h}
                                x={i * 5}
                                y={12 - h}
                                width='3.5'
                                height={h}
                                rx='1.6'
                                opacity={i < 2 ? 1 : 0.3}
                            />
                        ))}
                    </svg>
                    <IoWifi className='text-[4.9cqw]' />
                    <span
                        className='relative flex h-[3.5cqw] w-[6.4cqw] items-center justify-center rounded-[1cqw] bg-white/50 text-[2.9cqw] font-bold text-[#27161c] after:absolute after:-right-[.6cqw] after:h-[1.3cqw] after:w-[.4cqw] after:rounded-r-full after:bg-white/50'
                        style={{
                            backgroundImage:
                                "linear-gradient(90deg,white 29%, transparent 29%)",
                        }}
                    >
                        29
                    </span>
                </div>
            </div>
            <div className='absolute inset-x-[8.5%] bottom-[3.9%] flex gap-[2cqw] text-[5.8cqw]'>
                <span className={glass + " w-[12cqw] justify-center"}>
                    <IoChevronBack />
                </span>
                <span
                    className={
                        glass +
                        " flex-1 justify-between px-[4cqw] text-[4.6cqw]"
                    }
                >
                    <svg
                        viewBox='0 0 20 18'
                        className='w-[5cqw]'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='1.6'
                        strokeLinecap='round'
                    >
                        <path d='M1 4h16M1 9h16M1 14h10' />
                    </svg>
                    <span className='font-medium tracking-tight'>
                        simpli.menu
                    </span>
                    <IoReload />
                </span>
                <span className={glass + " w-[12cqw] justify-center"}>
                    <IoCopyOutline />
                </span>
            </div>
        </div>
    );
}

export const dishes = [
    [
        "Bruschetta al Pomodoro",
        "Tomaten, Basilikum, Olivenöl",
        "Tomato, basil, olive oil",
        "7,50",
        "bruschetta-1",
    ],
    [
        "Carpaccio di Manzo",
        "Rind, Rucola, Parmesan",
        "Beef, rocket, parmesan",
        "14,90",
        "carpaccio-1",
    ],
    [
        "Burrata",
        "Kirschtomaten, Pesto",
        "Cherry tomatoes, pesto",
        "11,50",
        "burrata-1",
    ],
    [
        "Margherita",
        "Tomate, Mozzarella, Basilikum",
        "Tomato, mozzarella, basil",
        "10,50",
        "pizza",
    ],
    [
        "Diavola",
        "Scharfe Salami, Mozzarella",
        "Spicy salami, mozzarella",
        "15,50",
        "",
    ],
];
export function GuestMenu({ de }: { de: boolean }) {
    return (
        <div className='absolute inset-0 bg-[#27161c] text-[#fff4df]'>
            <div className='relative flex h-[36cqw] flex-col items-center justify-end overflow-hidden pb-[2cqw]'>
                <Image
                    src='/real/menu/header.webp'
                    alt=''
                    fill
                    sizes='340px'
                    className='object-cover object-center'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-[#27161c] via-[#27161c]/60 to-black/10' />
                <span className='absolute right-[4cqw] top-[3cqw] rounded-full bg-white/85 px-[2.4cqw] py-[1cqw] text-[3cqw] font-medium text-stone-900 backdrop-blur-md'>
                    {de ? "DE" : "EN"}
                </span>
                <p className='relative text-[2.7cqw] uppercase tracking-[.18em]'>
                    Cucina italiana dal 1987
                </p>
                <p className='relative font-serif text-[7cqw] font-semibold leading-tight'>
                    Trattoria Bella Vista
                </p>
            </div>
            <div className='mx-[5cqw] flex h-[13cqw] items-center justify-between text-[3.6cqw]'>
                <IoSearchOutline className='size-[8cqw] rounded-full border border-white/25 p-[1.4cqw]' />
                {["Antipasti", "Pasta", "Pizza", "Dolci"].map((item, i) => (
                    <span
                        key={item}
                        className={`rounded-full px-[2.7cqw] py-[1.2cqw] ${i === 0 ? "bg-[#efbf80] text-[#27161c]" : "ring-1 ring-white/25"}`}
                    >
                        {item}
                    </span>
                ))}
                <IoFilter className='size-[8cqw] rounded-full border border-white/25 p-[1.4cqw]' />
            </div>
            <div className='mx-[5cqw]'>
                {dishes.map(([name, ger, en, price, image], i) => (
                    <div key={name}>
                        {(i === 0 || i === 3) && (
                            <p className='flex h-[10cqw] items-center font-serif text-[5.8cqw] font-bold'>
                                {i === 0 ? "Antipasti" : "Pizza"}
                            </p>
                        )}
                        <div className='flex h-[20.8cqw] items-center justify-between gap-[2cqw] border-t border-white/10'>
                            <div>
                                <p className='font-serif text-[4.85cqw] font-medium leading-tight'>
                                    {name}
                                </p>
                                <p className='my-[.6cqw] text-[3.45cqw] leading-snug text-[#e2d4cb]'>
                                    {de ? ger : en}
                                </p>
                                <p className='font-serif text-[4.35cqw] font-bold leading-tight text-[#efbf80]'>
                                    {price} €
                                </p>
                            </div>
                            {image && (
                                <div className='relative size-[17.7cqw] shrink-0 overflow-hidden rounded-[3cqw]'>
                                    <Image
                                        src={`/real/menu/${image}.webp`}
                                        alt=''
                                        fill
                                        sizes='70px'
                                        className='object-cover'
                                    />
                                    {i < 3 && (
                                        <span className='absolute bottom-1 left-1 rounded-full bg-black/60 px-1 text-[2.5cqw] font-bold text-white'>
                                            {de ? "KI" : "AI"}
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
