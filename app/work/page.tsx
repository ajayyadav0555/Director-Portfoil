"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

/* ------------------------------------------------------------------ */
/* Types and settings                                                  */
/* ------------------------------------------------------------------ */

type Project = {
    id: string
    title: string
    category: string
    description: string
    type: string
    // Gradient class from your CSS, shown when there is no photo
    // or when the photo fails to load.
    imageClass: string
    // Optional real photo, for example "/images/work/taupe-hour.jpg".
    image?: string
    // width divided by height. 0.8 is portrait, 1.25 is landscape.
    ratio: number
    href: string
    alt: string
}

type ApiResponse = {
    items: Project[]
    page: number
    limit: number
    total: number
    hasMore: boolean
}

type Status = 'idle' | 'loading' | 'error'

const PAGE_SIZE = 6

const PROJECTS_URL = 'https://director-portfoil.onrender.com/api/projects'

// The API has no image shape, so cards follow this repeating pattern.
const RATIOS = [0.8, 1.25, 1.25, 0.8, 1, 1.25]

// Cloudinary puts "/video/upload/" in the address of every video.
const isVideoUrl = (url: string) => url.includes('/video/upload/')

const filters = [
    'All',
    'Web and App',
    'On-set',
    'Virtual',
    'Strategy and Content',
    'Social',
]

/* ------------------------------------------------------------------ */
/* Fallback work, used whenever the API is missing or fails            */
/* ------------------------------------------------------------------ */

// Add your real photos here with the "image" field. Until then, each
// card shows its gradient. When your API is ready you can keep this list
// as a safety net or delete it.
const FALLBACK_PROJECTS: Project[] = [
    {
        id: 't1',
        title: 'The Taupe Hour',
        category: 'Virtual',
        description: 'A draped column gown and an emerald choker on painted sage.',
        type: 'Virtual shoot, jewellery and fashion',
        imageClass: 'taupe',
        // image: '/images/work/taupe-hour.jpg',
        ratio: 0.8,
        href: '/work/case-taupe-hour',
        alt: 'A model in a taupe column gown with draped cape sleeves and an emerald and diamond choker, standing against a painted sage backdrop.',
    },
    {
        id: 't2',
        title: 'Velvet and Light',
        category: 'Virtual',
        description: 'One burgundy gown, one diamond necklace, nothing else.',
        type: 'Virtual shoot, jewellery',
        imageClass: 'velvet',
        // image: '/images/work/velvet-and-light.jpg',
        ratio: 1.25,
        href: '/work/velvet-and-light',
        alt: 'A model in a burgundy velvet gown with a cut-out waist and a diamond necklace against a white backdrop.',
    },
    {
        id: 't3',
        title: 'The Stable',
        category: 'Virtual',
        description: 'Chocolate leather, brass and a chestnut horse.',
        type: 'Virtual shoot, fashion',
        imageClass: 'stable',
        // image: '/images/work/the-stable.jpg',
        ratio: 1.25,
        href: '/work/the-stable',
        alt: 'A model in a chocolate leather trench coat and suede boots beside a chestnut horse, holding a brown leather bag.',
    },
]

// Does the same job as the API route: filter by category, then slice a page.
function getFallbackPage(category: string, page: number, limit: number): ApiResponse {
    const matching =
        category === 'All'
            ? FALLBACK_PROJECTS
            : FALLBACK_PROJECTS.filter((project) => project.category === category)

    const start = (page - 1) * limit

    return {
        items: matching.slice(start, start + limit),
        page,
        limit,
        total: matching.length,
        hasMore: start + limit < matching.length,
    }
}

/* ------------------------------------------------------------------ */
/* Masonry helpers                                                     */
/* ------------------------------------------------------------------ */

// Number of columns for the current screen width.
function useColumns() {
    const [cols, setCols] = useState(1)

    useEffect(() => {
        const lg = window.matchMedia('(min-width: 1024px)')
        const md = window.matchMedia('(min-width: 768px)')
        const update = () => setCols(lg.matches ? 3 : md.matches ? 2 : 1)

        update()
        lg.addEventListener('change', update)
        md.addEventListener('change', update)
        return () => {
            lg.removeEventListener('change', update)
            md.removeEventListener('change', update)
        }
    }, [])

    return cols
}

// Puts each item into the shortest column. Because every item has a known
// ratio, the result is stable: new items load in at the bottom and the
// existing ones never jump between columns.
function distribute<T extends { ratio: number }>(list: T[], cols: number) {
    const columns: { item: T; index: number }[][] = Array.from(
        { length: cols },
        () => []
    )
    const heights: number[] = Array(cols).fill(0)

    list.forEach((item, index) => {
        let target = 0
        for (let c = 1; c < cols; c++) {
            if (heights[c] < heights[target] - 0.001) target = c
        }
        columns[target].push({ item, index })
        heights[target] += 1 / item.ratio + 0.08
    })

    return columns
}

const skeletons = [0.8, 1.25, 1, 1.25, 0.8, 1].map((ratio, i) => ({
    id: `s${i}`,
    ratio,
}))

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

const WorkHero = () => {
    const [activeFilter, setActiveFilter] = useState('All')
    const [items, setItems] = useState<Project[]>([])
    const [total, setTotal] = useState<number | null>(null)
    const [hasMore, setHasMore] = useState(true)
    const [status, setStatus] = useState<Status>('loading')

    const [selected, setSelected] = useState<Project | null>(null)

    const cols = useColumns()

    // Refs hold the paging state so the observer never reads stale values.
    const nextPage = useRef(1)
    const loading = useRef(false)
    const hasMoreRef = useRef(true)
    const controller = useRef<AbortController | null>(null)
    const sentinel = useRef<HTMLDivElement>(null)

    // Once the API has failed, skip it and use the local list directly,
    // so the browser does not keep sending requests that will fail.
    const apiFailed = useRef(false)

    const loadMore = useCallback(async (category: string, reset = false) => {
        if (!reset && (loading.current || !hasMoreRef.current)) return

        if (reset) {
            controller.current?.abort()
            nextPage.current = 1
            hasMoreRef.current = true
            setItems([])
            setHasMore(true)
            setTotal(null)
        }

        loading.current = true
        setStatus('loading')

        const ctrl = new AbortController()
        controller.current = ctrl

        const page = nextPage.current

        try {
            let data: ApiResponse

            if (apiFailed.current) {
                data = getFallbackPage(category, page, PAGE_SIZE)
            } else {
                try {
                    const params = new URLSearchParams({
                        page: String(page),
                        limit: String(PAGE_SIZE),
                        category,
                    })
                    const res = await fetch(`${PROJECTS_URL}?${params}`, {
                        signal: ctrl.signal,
                    })
                    if (!res.ok) throw new Error('Request failed')

                    const json = await res.json()
                    if (!json || !Array.isArray(json.items)) {
                        throw new Error('Unexpected response')
                    }
                    data = {
                        items: (json.items as Project[]).map((item, i) => ({
                            ...item,
                            imageClass: '',
                            ratio: RATIOS[((page - 1) * PAGE_SIZE + i) % RATIOS.length],
                        })),
                        page,
                        limit: PAGE_SIZE,
                        total: json.total,
                        hasMore: page < json.totalPages,
                    }
                } catch (apiError) {
                    // A newer request replaced this one, so stop quietly.
                    if ((apiError as Error).name === 'AbortError') throw apiError

                    apiFailed.current = true
                    console.warn('Work API unavailable, showing fallback projects.')
                    data = getFallbackPage(category, page, PAGE_SIZE)
                }
            }

            setItems((prev) => [...prev, ...data.items])
            setTotal(data.total)
            setHasMore(data.hasMore)
            hasMoreRef.current = data.hasMore
            nextPage.current += 1
            loading.current = false
            setStatus('idle')
        } catch (error) {
            if ((error as Error).name === 'AbortError') return
            loading.current = false
            setStatus('error')
        }
    }, [])

    // First load, and every time the filter changes.
    useEffect(() => {
        loadMore(activeFilter, true)
        return () => controller.current?.abort()
    }, [activeFilter, loadMore])

    // Load the next page when the bottom marker comes near the screen.
    useEffect(() => {
        const el = sentinel.current
        if (!el) return

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) loadMore(activeFilter)
            },
            { rootMargin: '600px 0px' }
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [activeFilter, loadMore, items.length])

    const columns = useMemo(() => distribute(items, cols), [items, cols])
    const skeletonColumns = useMemo(() => distribute(skeletons, cols), [cols])

    const isInitialLoad = status === 'loading' && items.length === 0
    const isEmpty = status === 'idle' && items.length === 0

    return (
        <>
            {/* Reveal animation for newly loaded cards */}
            <style>{`
                @keyframes work-reveal {
                    from { clip-path: inset(0 0 100% 0); }
                    to { clip-path: inset(0 0 0 0); }
                }
                .work-card {
                    animation: work-reveal 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
                }
                @media (prefers-reduced-motion: reduce) {
                    .work-card { animation: none; }
                }
            `}</style>

            {/* Heading and filters */}
            <section className="wrap px-8 pb-10 pt-24 md:px-20">
                <div className="mb-12 flex flex-col gap-5">
                    <h1 className="font-serif text-[56px] font-medium leading-none text-pearl sm:text-7xl md:text-8xl lg:text-[112px]">
                        Work
                    </h1>

                    <p className="max-w-[44ch] font-serif text-[20px] font-normal leading-snug text-[#B9A9AD] md:text-[22px]">
                        Websites, apps, shoots and stories. Each begins with a reading.
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y border-champagne/20 py-5">
                    <div className="flex flex-wrap gap-3" role="group" aria-label="Filter work">
                        {filters.map((filter) => {
                            const active = activeFilter === filter
                            return (
                                <button
                                    key={filter}
                                    type="button"
                                    onClick={() => setActiveFilter(filter)}
                                    aria-pressed={active}
                                    className={`rounded-full border px-5 py-2.5 text-sm transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne ${
                                        active
                                            ? 'border-champagne bg-champagne font-bold text-[#170C17]'
                                            : 'border-champagne/30 bg-transparent text-pearl hover:border-champagne hover:text-champagne'
                                    }`}
                                >
                                    {filter}
                                </button>
                            )
                        })}
                    </div>

                    <p aria-live="polite" className="text-sm text-[#B9A9AD]">
                        {total === null
                            ? 'Loading projects'
                            : `Showing ${items.length} of ${total} ${total === 1 ? 'project' : 'projects'}`}
                    </p>
                </div>
            </section>

            {/* Masonry grid */}
            <section className="wrap px-8 pb-10 md:px-20">
                {/* Skeletons while the first page loads */}
                {isInitialLoad && (
                    <div className="flex items-start gap-5 md:gap-6" aria-hidden="true">
                        {skeletonColumns.map((column, ci) => (
                            <div key={ci} className="flex flex-1 flex-col gap-5 md:gap-6">
                                {column.map(({ item }) => (
                                    <div
                                        key={item.id}
                                        className="w-full animate-pulse bg-[#241322]"
                                        style={{ aspectRatio: String(item.ratio) }}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty state */}
                {isEmpty && (
                    <div className="my-16 flex flex-col items-start gap-6 md:mb-32">
                        <p className="font-serif text-[28px] font-normal italic leading-snug text-[#B9A9AD] md:text-4xl">
                            Nothing here yet. Something beautiful is on its way.
                        </p>
                        <Link
                            href="/contact"
                            className="rounded-full border border-champagne px-7 py-3 text-sm font-bold text-champagne transition-colors duration-300 hover:bg-champagne hover:text-aubergine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                        >
                            Start an enquiry
                        </Link>
                    </div>
                )}

                {/* Projects */}
                {items.length > 0 && (
                    <div className="flex items-start gap-5 md:gap-6">
                        {columns.map((column, ci) => (
                            <div key={ci} className="flex flex-1 flex-col gap-5 md:gap-6">
                                {column.map(({ item, index }) => (
                                    <ProjectCard
                                        key={item.id}
                                        project={item}
                                        onOpen={setSelected}
                                        delay={(index % PAGE_SIZE) * 90}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                )}

                {/* Marker that triggers the next page */}
                <div ref={sentinel} aria-hidden="true" className="h-px w-full" />

                {/* Loading more */}
                {status === 'loading' && items.length > 0 && (
                    <p className="mt-10 text-center font-serif text-lg italic text-[#B9A9AD]">
                        Loading more work
                    </p>
                )}

                {/* Error with retry (only if even the fallback fails) */}
                {status === 'error' && (
                    <div className="mt-10 flex flex-col items-center gap-4 text-center">
                        <p className="text-base text-pearl">
                            The work could not be loaded. Check your connection and try again.
                        </p>
                        <button
                            type="button"
                            onClick={() => loadMore(activeFilter, items.length === 0)}
                            className="rounded-full border border-champagne px-7 py-3 text-sm font-bold text-champagne transition-colors duration-300 hover:bg-champagne hover:text-aubergine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                        >
                            Try again
                        </button>
                    </div>
                )}

                {/* End of list */}
                {!hasMore && items.length > 0 && status === 'idle' && (
                    <div className="mt-14 flex flex-col items-center gap-5 border-t border-champagne/20 pt-10 text-center">
                        <p className="font-serif text-2xl italic text-pearl">
                            That is all for now.
                        </p>
                        <Link
                            href="/contact"
                            className="rounded-full border-2 border-champagne bg-champagne px-7 py-3 text-sm font-bold text-aubergine transition-colors duration-300 hover:border-white hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                            Begin a project
                        </Link>
                    </div>
                )}

                {/* Note */}
                <p className="mb-0 mt-12 text-[13px] text-[#B9A9AD]">
                    Virtual shoots are created with AI assistance and art-directed by Aarti Yadav.
                </p>
            </section>

            {selected && <ProjectDetail project={selected} onClose={() => setSelected(null)} />}
        </>
    )
}

export default WorkHero

/* ------------------------------------------------------------------ */
/* Card                                                                */
/* ------------------------------------------------------------------ */

const ProjectCard = ({
    project,
    delay,
    onOpen,
}: {
    project: Project
    delay: number
    onOpen: (project: Project) => void
}) => {
    // If the photo file is missing or broken, show the gradient instead
    // of a broken image icon.
    const [imageFailed, setImageFailed] = useState(false)

    return (
        <button
            type="button"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            aria-label={`${project.title}, ${project.type}`}
            className="work-card group relative block w-full cursor-pointer overflow-hidden bg-[#241322] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
            style={{
                aspectRatio: String(project.ratio),
                animationDelay: `${delay}ms`,
            }}
        >
            {/* Picture: real photo if set, otherwise your gradient class */}
            {project.image && !imageFailed && isVideoUrl(project.image) ? (
                <video
                    src={project.image}
                    aria-label={project.alt}
                    autoPlay
                    muted
                    loop
                    playsInline
                    onError={() => setImageFailed(true)}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            ) : project.image && !imageFailed ? (
                <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    onError={() => setImageFailed(true)}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
            ) : (
                <div
                    role="img"
                    aria-label={project.alt}
                    className={`absolute inset-0 ${project.imageClass} transition-transform duration-700 group-hover:scale-105`}
                />
            )}

            {/* Shade so the text is always readable */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#170C17]/90 via-[#170C17]/20 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Text */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 text-pearl">
                <span className="text-sm font-medium text-champagne">{project.type}</span>

                <h3 className="font-serif text-[28px] font-normal leading-[1.15] transition-colors duration-300 group-hover:text-champagne">
                    {project.title}
                </h3>

                <p className="max-w-[38ch] text-sm leading-relaxed text-[#D9CDD0]">
                    {project.description}
                </p>
            </div>
        </button>
    )
}

/* ------------------------------------------------------------------ */
/* Full page detail screen                                             */
/* ------------------------------------------------------------------ */

const ProjectDetail = ({ project, onClose }: { project: Project; onClose: () => void }) => {
    const ref = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = ref.current
        if (dialog && !dialog.open) dialog.showModal()

        // Stop the page behind from scrolling.
        const previous = document.documentElement.style.overflow
        document.documentElement.style.overflow = 'hidden'
        return () => {
            document.documentElement.style.overflow = previous
        }
    }, [])

    // Only show a link that leads somewhere real.
    const link = /^(https?:\/\/|\/)\S+$/.test(project.href) && project.href !== '/work' ? project.href : ''

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            aria-labelledby="project-title"
            className="m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-[#170C17] p-0 text-pearl"
        >
            <button
                type="button"
                onClick={() => ref.current?.close()}
                className="fixed right-4 top-4 z-10 rounded-full border border-champagne bg-[#170C17]/90 px-5 py-2.5 text-sm font-bold text-champagne transition-colors hover:bg-champagne hover:text-aubergine md:right-8 md:top-6"
            >
                Close ✕
            </button>

            <div className="grid min-h-full lg:grid-cols-[1.3fr_1fr]">
                {/* The whole photo or video, never cropped */}
                <div className="relative h-[65dvh] bg-[#241322] lg:sticky lg:top-0 lg:h-[100dvh]">
                    {project.image && isVideoUrl(project.image) ? (
                        <video
                            src={project.image}
                            aria-label={project.alt}
                            controls
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 h-full w-full object-contain"
                        />
                    ) : project.image ? (
                        <Image
                            src={project.image}
                            alt={project.alt}
                            fill
                            unoptimized
                            className="object-contain"
                        />
                    ) : (
                        <div role="img" aria-label={project.alt} className={`absolute inset-0 ${project.imageClass}`} />
                    )}
                </div>

                <div className="flex flex-col justify-center gap-6 px-8 py-16 md:px-16">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-champagne">{project.category}</p>
                    <h2 id="project-title" className="break-words font-serif text-5xl font-medium leading-[1.05] md:text-7xl">
                        {project.title}
                    </h2>
                    {project.type && (
                        <p className="break-words border-y border-champagne/30 py-4 font-serif text-xl italic text-champagne">
                            {project.type}
                        </p>
                    )}
                    <p className="max-w-[56ch] whitespace-pre-wrap break-words text-lg leading-relaxed text-[#D9CDD0]">
                        {project.description}
                    </p>

                    <div className="flex flex-wrap gap-4 pt-2">
                        <Link
                            href="/contact"
                            className="rounded-full bg-champagne px-7 py-3 text-sm font-bold text-aubergine hover:bg-white"
                        >
                            Begin a project
                        </Link>
                        {link && (
                            <Link
                                href={link}
                                className="rounded-full border border-champagne px-7 py-3 text-sm font-bold text-champagne hover:bg-champagne hover:text-aubergine"
                            >
                                View project ↗
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </dialog>
    )
}