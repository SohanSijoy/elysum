"use client";

import React, { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import "./page.css";

const PROJECTS = [
    { id: 1, title: "The Penthouse", category: "Residential", slug: "the-penthouse", img: "/penthouse.jpeg", aspect: "4/5" },
    { id: 2, title: "Lumina Restaurant", category: "Hospitality", slug: "lumina", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop", aspect: "16/9" },
    { id: 3, title: "Apex Tower Lobby", category: "Commercial", slug: "apex-tower", img: "/Apex%20tower%20lobby.jpeg", aspect: "1/1" },
    { id: 4, title: "Coastal Retreat", category: "Residential", slug: "coastal-retreat", img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop", aspect: "4/5" },
    { id: 5, title: "Alpine Estate", category: "Residential", slug: "alpine-estate", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop", aspect: "16/9" },
    { id: 6, title: "Oasis Spa", category: "Hospitality", slug: "oasis-spa", img: "/Oasis%20spa.jpeg", aspect: "1/1" },
];

export default function Portfolio() {
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredProjects = activeFilter === "All"
        ? PROJECTS
        : PROJECTS.filter(p => p.category === activeFilter);

    return (
        <div className="portfolio-page">
            <section className="portfolio-header container section-padding">
                <Reveal>
                    <h1>Selected Works.</h1>
                </Reveal>
            </section>

            <div className="portfolio-filters container">
                <div className="filter-list">
                    {["All", "Residential", "Commercial", "Hospitality"].map(filter => (
                        <button
                            key={filter}
                            className={`filter-btn eyebrow ${activeFilter === filter ? "active" : ""}`}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            <section className="portfolio-gallery container section-padding">
                <div className="masonry-grid">
                    {filteredProjects.map((project, idx) => (
                        <div key={project.id} className="masonry-item">
                            <Reveal delay={(idx % 3) * 150}>
                                <Link href={`/portfolio/${project.slug}`} className="portfolio-card">
                                    <div
                                        className="portfolio-img-wrapper"
                                        style={{ aspectRatio: project.aspect }}
                                    >
                                        <div
                                            className="portfolio-img"
                                            style={{ backgroundImage: `url(${project.img})` }}
                                        />
                                    </div>
                                    <div className="portfolio-meta">
                                        <h3>{project.title}</h3>
                                        <p className="eyebrow">{project.category}</p>
                                    </div>
                                </Link>
                            </Reveal>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
