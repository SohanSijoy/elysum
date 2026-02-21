import React from "react";
import Reveal from "@/components/ui/Reveal";
import "./page.css";

export default function Services() {
    return (
        <article className="services-page section-padding">
            <div className="container">
                {/* Overview */}
                <section className="services-overview">
                    <Reveal>
                        <h1 className="project-title-large">End-to-End Execution.</h1>
                        <p className="overview-text" style={{ fontSize: '1.5rem', maxWidth: '500px', marginTop: '2rem' }}>
                            We accept absolute responsibility for the entire lifecycle of a project—from the foundational architectural mathematics to the curation of the final antique object. This singular creative control ensures the integrity of the vision remains untainted.
                        </p>
                    </Reveal>
                </section>

                {/* Pillars */}
                <section className="services-pillars section-padding">
                    <div className="grid">
                        <div className="pillar">
                            <Reveal>
                                <div className="pillar-num eyebrow">01.</div>
                                <h2 className="pillar-title">Interior Architecture</h2>
                                <ul className="pillar-list">
                                    <li>Spatial Planning & Reconfiguration</li>
                                    <li>Custom Millwork & Joinery Design</li>
                                    <li>Lighting Design Strategy</li>
                                    <li>Material Specification</li>
                                </ul>
                            </Reveal>
                        </div>

                        <div className="pillar">
                            <Reveal delay={200}>
                                <div className="pillar-num eyebrow">02.</div>
                                <h2 className="pillar-title">Bespoke Furnishing & Curation</h2>
                                <ul className="pillar-list">
                                    <li>Custom Furniture Design & Production</li>
                                    <li>Global Antique & Vintage Sourcing</li>
                                    <li>Art Advising & Acquisition</li>
                                    <li>Soft Furnishings & Textiles</li>
                                </ul>
                            </Reveal>
                        </div>

                        <div className="pillar">
                            <Reveal delay={400}>
                                <div className="pillar-num eyebrow">03.</div>
                                <h2 className="pillar-title">Turnkey Execution</h2>
                                <ul className="pillar-list">
                                    <li>Procurement & Logistics Management</li>
                                    <li>White-glove Installation</li>
                                    <li>Styling & Final Art Placement</li>
                                    <li>Ongoing Estate Curation</li>
                                </ul>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* Investment Framing */}
                <section className="services-investment" style={{ marginTop: '15vh' }}>
                    <Reveal>
                        <div className="investment-content" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
                            <h3 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Private Commissions</h3>
                            <p className="investment-text" style={{ fontSize: '1.25rem' }}>
                                Commissions are evaluated purely on architectural merit and alignment of vision. We operate with strict exclusivity, dedicating profound resources to a highly limited number of global projects per year to maintain absolute creative control.
                            </p>
                        </div>
                    </Reveal>
                </section>
            </div>
        </article>
    );
}
