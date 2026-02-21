"use client";

import React, { useEffect, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import "./page.css";

const STAGES = [
    { id: 1, title: "Discovery & Alignment", desc: "Establishing the narrative and defining the emotional tone. We review architectural plans and align on budget expectations.", img: "https://images.unsplash.com/photo-1542662565-7e4b66ae52d5?q=80&w=1000&auto=format&fit=crop" },
    { id: 2, title: "Conceptual Architecture", desc: "Translating the ethos into physical form. Mood boards evolve into rigorous spatial plans, material selections, and lighting strategies.", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop" },
    { id: 3, title: "Material Sourcing & Curation", desc: "Global procurement of rare stones, bespoke textiles, and custom millwork. Selecting elements that age gracefully.", img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop" },
    { id: 4, title: "Execution & Build Management", desc: "Overseeing the implementation with unrelenting precision. Coordinating trades to ensure every detail matches the absolute blueprint.", img: "https://images.unsplash.com/photo-1503387837-b154d5074bd2?q=80&w=1000&auto=format&fit=crop" },
    { id: 5, title: "Final Styling & Handover", desc: "The orchestration of the final layer. Art installation, floral design, and the placement of meaningful objects before presenting the completed home.", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1000&auto=format&fit=crop" }
];

export default function Process() {
    const [activeIndex, setActiveIndex] = useState(0);
    const stageRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const index = stageRefs.current.findIndex(ref => ref === entry.target);
                        if (index !== -1) setActiveIndex(index);
                    }
                });
            },
            { rootMargin: "-40% 0px -40% 0px" } // Trigger when element hits center of viewport
        );

        stageRefs.current.forEach(ref => {
            if (ref) observer.observe(ref);
        });

        return () => {
            stageRefs.current.forEach(ref => {
                if (ref) observer.unobserve(ref);
            });
        };
    }, []);

    return (
        <article className="process-page section-padding">
            <div className="container">
                <Reveal>
                    <header className="process-header">
                        <h1>The Methodology.</h1>
                        <p className="process-intro">A singular trajectory from raw concept to absolute realization.</p>
                    </header>
                </Reveal>

                <section className="timeline-container">
                    <div className="timeline-line" />

                    <div className="grid timeline-grid">
                        <div className="timeline-events">
                            {STAGES.map((stage, idx) => (
                                <div
                                    key={stage.id}
                                    ref={el => { stageRefs.current[idx] = el }}
                                    className={`timeline-event ${activeIndex === idx ? "active" : ""}`}
                                >
                                    <Reveal>
                                        <div className="event-num eyebrow">0{stage.id}.</div>
                                        <h2 className="event-title">{stage.title}</h2>
                                        <p className="event-desc">{stage.desc}</p>
                                    </Reveal>
                                </div>
                            ))}
                        </div>

                        <div className="timeline-visuals">
                            <div className="sticky-visual-wrapper">
                                {STAGES.map((stage, idx) => (
                                    <div
                                        key={stage.id}
                                        className={`sticky-visual ${activeIndex === idx ? "visual-active" : "visual-inactive"}`}
                                        style={{ backgroundImage: `url(${stage.img})` }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </article>
    );
}
