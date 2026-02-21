import Image from "next/image";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import "./page.css";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content container">
          <Reveal delay={200}>
            <h1>Architecture of the Senses.</h1>
          </Reveal>
          <Reveal delay={400}>
            <p className="hero-sub eyebrow">Curating timeless interiors for the uncompromising.</p>
          </Reveal>
          <Reveal delay={600}>
            <div className="hero-ctas">
              <Button href="/portfolio" variant="solid" className="btn-hero-solid">View Portfolio</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="philosophy container section-padding">
        <div className="grid philosophy-grid">
          <div className="philosophy-eyebrow">
            <Reveal>
              <h2 className="eyebrow">Our Ethos</h2>
            </Reveal>
          </div>
          <div className="philosophy-text">
            <Reveal delay={200}>
              <h2>We distill the complexities of living into spaces of profound architectural silence.</h2>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="projects-preview section-padding">
        <div className="container">
          <div className="grid projects-grid">
            <div className="project-item item-1">
              <Reveal>
                <div className="project-image-wrapper">
                  <div className="project-image item-1-img" />
                </div>
                <div className="project-meta">
                  <h3>The Penthouse</h3>
                  <p className="eyebrow">Tribeca</p>
                </div>
              </Reveal>
            </div>
            <div className="project-item item-2">
              <Reveal delay={200}>
                <div className="project-image-wrapper">
                  <div className="project-image item-2-img" />
                </div>
                <div className="project-meta">
                  <h3>Coastal Retreat</h3>
                  <p className="eyebrow">Malibu</p>
                </div>
              </Reveal>
            </div>
            <div className="project-item item-3">
              <Reveal>
                <div className="project-image-wrapper">
                  <div className="project-image item-3-img" />
                </div>
                <div className="project-meta">
                  <h3>Historic Townhouse</h3>
                  <p className="eyebrow">London</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="client-experience">
        <div className="grid experience-grid">
          <div className="experience-image">
            <div className="exp-img-inner" />
          </div>
          <div className="experience-text">
            <Reveal>
              <p className="experience-quote">
                <i>"Their ability to translate abstract desire into structural reality is profound. It is not just design; it is curation."</i>
              </p>
              <p className="eyebrow">— Private Client, London</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="process-snapshot container section-padding">
        <div className="grid process-grid">
          <div className="process-stage">
            <Reveal>
              <span className="eyebrow">01.</span>
              <h3>Discovery & Alignment</h3>
            </Reveal>
          </div>
          <div className="process-stage">
            <Reveal delay={200}>
              <span className="eyebrow">02.</span>
              <h3>Conceptual Architecture</h3>
            </Reveal>
          </div>
          <div className="process-stage">
            <Reveal delay={400}>
              <span className="eyebrow">03.</span>
              <h3>Execution & Build</h3>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="final-cta section-padding" style={{ paddingBottom: '25vh' }}>
        <div className="container final-cta-inner">
          <Reveal>
            <span className="eyebrow" style={{ opacity: 0.6, display: 'block', marginBottom: '1rem' }}>Status</span>
          </Reveal>
          <Reveal delay={200}>
            <h2 style={{ fontSize: 'clamp(2.5rem, 7vw, 6.5rem)', lineHeight: 1.05, maxWidth: '18ch', margin: '0 auto' }}>
              Commissions are currently open for Q3.
            </h2>
          </Reveal>
          <Reveal delay={400}>
            <div style={{ marginTop: '2rem' }}>
              <Button href="/contact" variant="solid" className="submit-inquiry-btn">Submit Request</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
