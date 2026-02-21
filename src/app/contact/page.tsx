"use client";

import React, { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import "./page.css";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        projectScope: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Normally handle submission here
        alert("Inquiry submitted. We will review your application.");
    };

    return (
        <article className="contact-page section-padding">
            <div className="container contact-container">
                {/* Massive Header now spans full width to prevent overlap */}
                <Reveal>
                    <header className="contact-header" style={{ marginBottom: '15vh' }}>
                        <h1>
                            <span className="contact-line">Private</span>
                            <span className="contact-line indent">Commissions.</span>
                        </h1>
                    </header>
                </Reveal>

                <div className="grid contact-grid">
                    {/* Left: Studio Info */}
                    <div className="contact-info">
                        <Reveal delay={200}>
                            <p className="contact-intro" style={{ fontSize: '1.25rem', marginBottom: '4rem', maxWidth: '40ch' }}>
                                We accept a profoundly limited number of global commissions per annum to ensure absolute, undisturbed dedication to each architectural environment. Please introduce yourself and the nature of your inquiry below.
                            </p>

                            <div className="studio-details">
                                <div className="detail-group">
                                    <span className="eyebrow">Studio</span>
                                    <p>Symphony Enclave, 4th Floor</p>
                                    <p>Marine Drive, Kochi</p>
                                    <p>Kerala 682031, India</p>
                                </div>
                                <div className="detail-group">
                                    <span className="eyebrow">Direct Inquiry</span>
                                    <p>inquiries@elysium.studio</p>
                                    <p>+1 (212) 555-0198</p>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    {/* Right: Minimal Form */}
                    <div className="contact-form-wrapper">
                        <Reveal delay={200}>
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder=" " /* Use space for placeholder-shown trick */
                                    />
                                    <label>Full Name</label>
                                </div>

                                <div className="form-group">
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder=" "
                                    />
                                    <label>Email Address</label>
                                </div>

                                <div className="form-group select-group">
                                    <select
                                        name="projectScope"
                                        value={formData.projectScope}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="" disabled hidden></option>
                                        <option value="Interior Architecture & Turnkey">Interior Architecture & Turnkey Execution</option>
                                        <option value="Bespoke Furnishing">Bespoke Furnishing & Curation</option>
                                        <option value="Commercial Hospitality">Commercial / Hospitality Strategy</option>
                                    </select>
                                    <label className={formData.projectScope ? "filled" : ""}>Nature of Inquiry</label>
                                    <div className="select-arrow" />
                                </div>

                                <div className="form-submit">
                                    <Button variant="solid" className="submit-btn" onClick={() => handleSubmit}>
                                        Submit Request
                                    </Button>
                                </div>
                            </form>
                        </Reveal>
                    </div>
                </div>
            </div>
        </article>
    );
}
