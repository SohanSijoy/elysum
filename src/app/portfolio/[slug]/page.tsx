import React from "react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import "./page.css";

// Mock Data
const PROJECT = {
    title: "The Penthouse",
    location: "Tribeca, New York",
    scale: "4,500 sq ft",
    year: "2024",
    scope: "Interior Architecture & Custom Furnishing",
    heroImage: "/penthouse.jpeg",
    narrative: "Commanding views of the Manhattan skyline, The Penthouse represents an exercise in restrained luxury. The objective was to create a sanctuary above the city—a space defined by profound silence, achieved through rigorous acoustic engineering and the use of deeply tactile, light-absorbing materials.",
    gallery: [
        { url: "https://images.unsplash.com/photo-1628592102751-ba83b0314276?q=80&w=2000&auto=format&fit=crop", type: "full" },
        { url: "https://images.unsplash.com/photo-1555636222-6e8fd1aa2bbd?q=80&w=1000&auto=format&fit=crop", type: "half" },
        { url: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=1000&auto=format&fit=crop", type: "half" },
    ],
    materials: [
        "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop", // Plaster
        "https://images.unsplash.com/photo-1590488052140-5e6082c9e8cd?q=80&w=800&auto=format&fit=crop", // Linen
        "https://images.unsplash.com/photo-1522273400909-fd1a8f77637e?q=80&w=800&auto=format&fit=crop", // Travertine
    ],
    nextProject: {
        title: "Alpine Estate",
        slug: "alpine-estate"
    }
};

export default function ProjectDetail() {
    return (
        <article className="project-detail">
            {/* Parallax Hero */}
            <section className="project-hero">
                <div
                    className="project-hero-bg"
                    style={{ backgroundImage: `url(${PROJECT.heroImage})` }}
                />
                <div className="project-hero-content container">
                    {/* Title overlaps the bottom of the image intentionally */}
                    <Reveal delay={200}>
                        <h1 className="project-title-large">{PROJECT.title}</h1>
                    </Reveal>
                </div>
            </section>

            {/* Narrative with massive top padding now that meta grid is gone */}
            <section className="project-narrative container section-padding" style={{ paddingTop: '20vh' }}>
                <Reveal>
                    <p className="narrative-text">{PROJECT.narrative}</p>
                </Reveal>
            </section>

            {/* Editorial Gallery */}
            <section className="project-gallery">
                {PROJECT.gallery.map((img, idx) => (
                    img.type === "full" ? (
                        <div key={idx} className="gallery-full">
                            <Reveal>
                                <img src={img.url} alt="Project detail full" loading="lazy" />
                            </Reveal>
                        </div>
                    ) : null
                ))}
                <div className="gallery-halves container">
                    {PROJECT.gallery.map((img, idx) => (
                        img.type === "half" ? (
                            <div key={idx} className="gallery-half">
                                <Reveal delay={(idx % 2) * 200}>
                                    <img src={img.url} alt="Project detail half" loading="lazy" />
                                </Reveal>
                            </div>
                        ) : null
                    ))}
                </div>
            </section>

            {/* Materials / Concept Board */}
            <section className="project-materials section-padding">
                <div className="container">
                    <Reveal>
                        <h3 className="materials-title">Material Palette</h3>
                    </Reveal>
                    <div className="materials-grid">
                        {PROJECT.materials.map((mat, idx) => (
                            <div key={idx} className="material-item">
                                <Reveal delay={idx * 150}>
                                    <img src={mat} alt={`Material ${idx + 1}`} loading="lazy" />
                                </Reveal>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pagination */}
            <section className="project-pagination section-padding container">
                <Reveal>
                    <Link href={`/portfolio/${PROJECT.nextProject.slug}`} className="pagination-link">
                        Next Project: <span>{PROJECT.nextProject.title} ⟶</span>
                    </Link>
                </Reveal>
            </section>
        </article>
    );
}
