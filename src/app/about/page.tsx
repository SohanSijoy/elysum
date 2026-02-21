import React from "react";
import Reveal from "@/components/ui/Reveal";
import "./page.css";

export default function About() {
    return (
        <article className="about-page">
            {/* Abstract Hero */}
            <section className="about-hero">
                <div
                    className="about-hero-bg"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2000&auto=format&fit=crop')` }} /* Detail shot */
                />
                <div className="about-hero-content container">
                    <Reveal delay={200}>
                        <h1>The Studio.</h1>
                    </Reveal>
                </div>
            </section>

            {/* Philosophy Statement */}
            <section className="about-philosophy container section-padding">
                <Reveal>
                    <div className="philosophy-statement">
                        <h2>Our work is defined by an obsessive pursuit of purity in form, celebrating the tension between raw material and refined execution.</h2>
                    </div>
                </Reveal>
            </section>

            {/* Founder / Principal Section */}
            <section className="about-founder container section-padding">
                <div className="grid founder-grid">
                    <div className="founder-image">
                        <Reveal>
                            <img
                                src="/women%20image%20to%20use%20in%20about%20page.jpeg"
                                alt="Principal Architect"
                                loading="lazy"
                                className="desaturated"
                            />
                        </Reveal>
                    </div>
                    <div className="founder-bio">
                        <Reveal delay={200}>
                            <h3 className="founder-name">Elias Thorne</h3>
                            <p className="eyebrow founder-title">Principal & Founder</p>
                            <p className="bio-text">
                                With a background deeply rooted in classical architecture and global art curation, Elias approaches interior spaces not merely as backdrops for living, but as emotional landscapes. Her work heavily references brutalist restraint softened by organic, highly tactile materials.
                            </p>
                            <p className="bio-text">
                                Prior to founding Elysium, she led high-profile international commissions in London, Geneva, and Tokyo, developing a vocabulary that speaks to the uncompromisingly refined.
                            </p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Awards & Press */}
            <section className="about-press container section-padding">
                <Reveal>
                    <h3 className="press-section-title">Recognition</h3>
                </Reveal>

                <div className="press-list">
                    {/* Row 1 */}
                    <Reveal>
                        <div className="press-row">
                            <div className="press-col press-year eyebrow">2024</div>
                            <div className="press-col press-pub">Vogue Living</div>
                            <div className="press-col press-proj">The Alpine Estate</div>
                        </div>
                    </Reveal>

                    {/* Row 2 */}
                    <Reveal delay={100}>
                        <div className="press-row">
                            <div className="press-col press-year eyebrow">2023</div>
                            <div className="press-col press-pub">Architectural Digest</div>
                            <div className="press-col press-proj">Coastal Retreat — AD100</div>
                        </div>
                    </Reveal>

                    {/* Row 3 */}
                    <Reveal delay={200}>
                        <div className="press-row">
                            <div className="press-col press-year eyebrow">2022</div>
                            <div className="press-col press-pub">Wallpaper*</div>
                            <div className="press-col press-proj">Lumina Restaurant Design</div>
                        </div>
                    </Reveal>

                    {/* Row 4 */}
                    <Reveal delay={300}>
                        <div className="press-row">
                            <div className="press-col press-year eyebrow">2021</div>
                            <div className="press-col press-pub">Elle Decor</div>
                            <div className="press-col press-proj">The Penthouse (Cover)</div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </article>
    );
}
