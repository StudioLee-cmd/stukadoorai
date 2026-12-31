"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import '@/utils/articleLayout.css';
import AiLabel, { aiLabelId } from '@/components/AiLabel';

interface Author {
    name: string;
    image: string;
}

interface PostWithAuthor {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    aiImage: boolean;
    tags: string[];
    cluster: string;
    author: Author | null;
}

interface ClusterInfo {
    id: string;
    label: string;
    count: number;
}

interface BlogGridProps {
    posts: PostWithAuthor[];
    clusters: ClusterInfo[];
}

const cardHovers: Record<string, string> = {
    "/images/blog/administratie-stukadoor-automatiseren.jpg": "/images/blog/administratie-stukadoor-automatiseren-2.jpg",
    "/images/blog/ai-stukadoor-pleistert.jpg": "/images/blog/ai-stukadoor-pleistert-2.jpg",
    "/images/blog/ai-telefonist-stukadoor-bereikbaar.jpg": "/images/blog/ai-telefonist-stukadoor-bereikbaar-2.jpg",
    "/images/blog/annulering-stucwerk-schade-beperken.jpg": "/images/blog/annulering-stucwerk-schade-beperken-2.jpg",
    "/images/blog/btw-tarief-stukadoor-factuur.jpg": "/images/blog/btw-tarief-stukadoor-factuur-2.jpg",
    "/images/blog/concurrentieanalyse-stukadoor-onderscheiden.jpg": "/images/blog/concurrentieanalyse-stukadoor-onderscheiden-2.jpg",
    "/images/blog/dagbon-stukadoor-voorbeeld.jpg": "/images/blog/dagbon-stukadoor-voorbeeld-2.jpg",
    "/images/blog/factuur-niet-betaald-stukadoor-stappenplan.jpg": "/images/blog/factuur-niet-betaald-stukadoor-stappenplan-2.jpg",
    "/images/blog/herstelpunt-stucwerk-ploeg-toewijzen.jpg": "/images/blog/herstelpunt-stucwerk-ploeg-toewijzen-2.jpg",
    "/images/blog/inkoopfactuur-groothandel-per-klus-boeken.jpg": "/images/blog/inkoopfactuur-groothandel-per-klus-boeken-2.jpg",
    "/images/blog/keurmerk-stukadoor-noa-afbouwkeur.jpg": "/images/blog/keurmerk-stukadoor-noa-afbouwkeur-2.jpg",
    "/images/blog/leads-opvolgen-stukadoor-offerte.jpg": "/images/blog/leads-opvolgen-stukadoor-offerte-2.jpg",
    "/images/blog/leads-opvolgen-stukadoor.jpg": "/images/blog/leads-opvolgen-stukadoor-2.jpg",
    "/images/blog/leerling-stukadoor-aannemen-bbl.jpg": "/images/blog/leerling-stukadoor-aannemen-bbl-2.jpg",
    "/images/blog/lokale-seo-stukadoor-meer-opdrachten.jpg": "/images/blog/lokale-seo-stukadoor-meer-opdrachten-2.jpg",
    "/images/blog/materiaalverspilling-stukadoor-no-show.jpg": "/images/blog/materiaalverspilling-stukadoor-no-show-2.jpg",
    "/images/blog/meerwerk-vastleggen-stukadoor.jpg": "/images/blog/meerwerk-vastleggen-stukadoor-2.jpg",
    "/images/blog/nacalculatie-stucwerk-voorbeeld.jpg": "/images/blog/nacalculatie-stucwerk-voorbeeld-2.jpg",
    "/images/blog/no-shows-stukadoor-voorkomen-tips.jpg": "/images/blog/no-shows-stukadoor-voorkomen-tips-2.jpg",
    "/images/blog/no-shows-stukadoor-voorkomen.jpg": "/images/blog/no-shows-stukadoor-voorkomen-2.jpg",
    "/images/blog/offerte-afspraak-stukadoor-herinneringen.jpg": "/images/blog/offerte-afspraak-stukadoor-herinneringen-2.jpg",
    "/images/blog/opdrachtbevestiging-stukadoor-voorbeeld.jpg": "/images/blog/opdrachtbevestiging-stukadoor-voorbeeld-2.jpg",
    "/images/blog/opleverformulier-stucwerk.jpg": "/images/blog/opleverformulier-stucwerk-2.jpg",
    "/images/blog/overdracht-stucwerk-aan-schilder-per-ruimte.jpg": "/images/blog/overdracht-stucwerk-aan-schilder-per-ruimte-2.jpg",
    "/images/blog/pagina-per-afwerking-stukadoor-website.jpg": "/images/blog/pagina-per-afwerking-stukadoor-website-2.jpg",
    "/images/blog/pakbon-stucmateriaal-controleren-bouw.jpg": "/images/blog/pakbon-stucmateriaal-controleren-bouw-2.jpg",
    "/images/blog/perfecte-offerte-stukadoor-opdrachten.jpg": "/images/blog/perfecte-offerte-stukadoor-opdrachten-2.jpg",
    "/images/blog/prijsstijging-materiaal-stucofferte.jpg": "/images/blog/prijsstijging-materiaal-stucofferte-2.jpg",
    "/images/blog/reageren-negatieve-review-stukadoor.jpg": "/images/blog/reageren-negatieve-review-stukadoor-2.jpg",
    "/images/blog/review-timing-stukadoor-perfecte-moment-vragen.jpg": "/images/blog/review-timing-stukadoor-perfecte-moment-vragen-2.jpg",
    "/images/blog/review-vragen-stukadoor-na-oplevering.jpg": "/images/blog/review-vragen-stukadoor-na-oplevering-2.jpg",
    "/images/blog/reviews-automatisch-verzamelen-stukadoor.jpg": "/images/blog/reviews-automatisch-verzamelen-stukadoor-2.jpg",
    "/images/blog/samenwerken-als-stukadoor-partnerschappen.png": "/images/blog/samenwerken-als-stukadoor-partnerschappen-2.png",
    "/images/blog/scheuren-stucwerk-na-oplevering-klacht.jpg": "/images/blog/scheuren-stucwerk-na-oplevering-klacht-2.jpg",
    "/images/blog/specialisatie-kiezen-als-stukadoor.jpg": "/images/blog/specialisatie-kiezen-als-stukadoor-2.jpg",
    "/images/blog/startdatum-stucwerk-wijzigen-planning.jpg": "/images/blog/startdatum-stucwerk-wijzigen-planning-2.jpg",
    "/images/blog/stucmateriaal-per-klus-boeken-gedeelde-bus.jpg": "/images/blog/stucmateriaal-per-klus-boeken-gedeelde-bus-2.jpg",
    "/images/blog/stucwerk-droogtijd-winter-klant.jpg": "/images/blog/stucwerk-droogtijd-winter-klant-2.jpg",
    "/images/blog/stucwerk-inmeten-materiaalstaat.jpg": "/images/blog/stucwerk-inmeten-materiaalstaat-2.jpg",
    "/images/blog/stucwerk-video-maken-stukadoor.jpg": "/images/blog/stucwerk-video-maken-stukadoor-2.jpg",
    "/images/blog/stukadoor-aanvragen-telefoon-gemiste-kansen-per-week.jpg": "/images/blog/stukadoor-aanvragen-telefoon-gemiste-kansen-per-week-2.jpg",
    "/images/blog/stukadoor-adverteren-of-seo-wat-werkt.jpg": "/images/blog/stukadoor-adverteren-of-seo-wat-werkt-2.jpg",
    "/images/blog/stukadoor-foto-intake-bezichtiging-overslaan.jpg": "/images/blog/stukadoor-foto-intake-bezichtiging-overslaan-2.jpg",
    "/images/blog/stukadoor-gevonden-worden-ai-zoekmachines.jpg": "/images/blog/stukadoor-gevonden-worden-ai-zoekmachines-2.jpg",
    "/images/blog/stukadoor-meer-klanten-werven.jpg": "/images/blog/stukadoor-meer-klanten-werven-2.jpg",
    "/images/blog/stukadoor-personeel-vinden-social-media.jpg": "/images/blog/stukadoor-personeel-vinden-social-media-2.jpg",
    "/images/blog/stukadoor-snel-offerte-versturen-tips.jpg": "/images/blog/stukadoor-snel-offerte-versturen-tips-2.jpg",
    "/images/blog/stukadoor-website-meer-aanvragen.jpg": "/images/blog/stukadoor-website-meer-aanvragen-2.jpg",
    "/images/blog/stukadoorsbedrijf-automatiseren.jpg": "/images/blog/stukadoorsbedrijf-automatiseren-2.jpg",
    "/images/blog/stukadoorsbedrijf-vinden-google.jpg": "/images/blog/stukadoorsbedrijf-vinden-google-2.jpg",
    "/images/blog/termijnfactuur-stucwerk-schema.jpg": "/images/blog/termijnfactuur-stucwerk-schema-2.jpg",
    "/images/blog/uitgangssituatie-vastleggen-stucwerk.jpg": "/images/blog/uitgangssituatie-vastleggen-stucwerk-2.jpg",
    "/images/blog/uren-vastleggen-stucploeg-per-adres.jpg": "/images/blog/uren-vastleggen-stucploeg-per-adres-2.jpg",
    "/images/blog/uurtarief-berekenen-stukadoor.jpg": "/images/blog/uurtarief-berekenen-stukadoor-2.jpg",
    "/images/blog/verzekering-stukadoor-avb-car.jpg": "/images/blog/verzekering-stukadoor-avb-car-2.jpg",
    "/images/blog/vindbaarheid-stukadoor-google-gevonden-worden.jpg": "/images/blog/vindbaarheid-stukadoor-google-gevonden-worden-2.jpg",
    "/images/blog/voicemail-inspreken-stukadoor.jpg": "/images/blog/voicemail-inspreken-stukadoor-2.jpg",
    "/images/blog/voorrijkosten-stukadoor-berekenen.jpg": "/images/blog/voorrijkosten-stukadoor-berekenen-2.jpg",
    "/images/blog/website-stukadoor-wat-moet-erop.jpg": "/images/blog/website-stukadoor-wat-moet-erop-2.jpg",
    "/images/blog/weekplanning-stucploeg-vrije-vrijdag.jpg": "/images/blog/weekplanning-stucploeg-vrije-vrijdag-2.jpg",
    "/images/blog/werkgebiedpagina-stukadoor-website.jpg": "/images/blog/werkgebiedpagina-stukadoor-website-2.jpg",
    "/images/blog/werkomschrijving-onderaannemer-stucwerk.jpg": "/images/blog/werkomschrijving-onderaannemer-stucwerk-2.jpg",
    "/images/blog/werkspot-alternatief-stukadoor.jpg": "/images/blog/werkspot-alternatief-stukadoor-2.jpg",
    "/images/blog/whatsapp-business-stukadoor-inrichten.jpg": "/images/blog/whatsapp-business-stukadoor-inrichten-2.jpg",
    "/images/blog/whatsapp-herinneringen-stukadoor-no-shows.jpg": "/images/blog/whatsapp-herinneringen-stukadoor-no-shows-2.jpg",
    "/images/blog/zzp-stukadoor-inhuren-wet-dba.jpg": "/images/blog/zzp-stukadoor-inhuren-wet-dba-2.jpg"
};

function getSupportImage(heroImage: string): string {
    return cardHovers[heroImage] || "";
}

export default function BlogGrid({ posts, clusters }: BlogGridProps) {
    const [activeCluster, setActiveCluster] = useState<string>("all");

    const filteredPosts = useMemo(() => {
        if (activeCluster === "all") return posts;
        return posts.filter((post) => post.cluster === activeCluster);
    }, [posts, activeCluster]);

    return (
        <>
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                <button
                    onClick={() => setActiveCluster("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCluster === "all"
                            ? "bg-[var(--secondary)] text-white shadow-md"
                            : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                    }`}
                >
                    Alles ({posts.length})
                </button>
                {clusters.map((cluster) => (
                    <button
                        key={cluster.id}
                        onClick={() => setActiveCluster(cluster.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            activeCluster === cluster.id
                                ? "bg-[var(--secondary)] text-white shadow-md"
                                : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                        }`}
                    >
                        {cluster.label} ({cluster.count})
                    </button>
                ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                    <div
                        key={post.slug}
                        className="group flex flex-col h-full border border-[var(--card-border)] bg-[var(--card-background)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="blog-card-img relative w-full overflow-hidden"
                        >
                            <Image
                                src={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                alt={post.title}
                                aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {getSupportImage(post.image) && (
                                <img
                                    src={getSupportImage(post.image)}
                                    alt={post.title}
                                    aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                    loading="lazy"
                                    className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            )}
                            {post.aiImage && <AiLabel id={aiLabelId(post.image)} />}
                        </Link>
                        <div className="flex flex-col flex-grow p-6">
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-[var(--foreground-accent)] text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between text-xs text-[var(--foreground-accent)]">
                                <span>
                                    {new Date(post.date).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {post.author && (
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={post.author.image}
                                            alt={post.author.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full"
                                        />
                                        <span>{post.author.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPosts.length === 0 && (
                <p className="text-center text-[var(--foreground-accent)] py-12">
                    Geen artikelen gevonden in deze categorie.
                </p>
            )}
        </>
    );
}
