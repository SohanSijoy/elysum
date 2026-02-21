import Link from "next/link";
import React from "react";
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="footer container">
            <div className="footer-line" />
            <div className="footer-grid">
                <div className="footer-col">
                    <h3 className="footer-brand">ELYSIUM</h3>
                </div>
                <div className="footer-col">
                    <p className="footer-label eyebrow">Studio</p>
                    <p className="footer-text">
                        Symphony Enclave, 4th Floor<br />
                        Marine Drive, Kochi<br />
                        Kerala 682031, India
                    </p>
                </div>
                <div className="footer-col">
                    <p className="footer-label eyebrow">Connect</p>
                    <div className="footer-links">
                        <a href="#" className="footer-text">Instagram</a>
                        <a href="#" className="footer-text">Pinterest</a>
                        <a href="#" className="footer-text">LinkedIn</a>
                    </div>
                </div>
                <div className="footer-col">
                    <p className="footer-label eyebrow">Legal</p>
                    <div className="footer-links">
                        <Link href="#" className="footer-text">Privacy Policy</Link>
                        <Link href="#" className="footer-text">Terms of Service</Link>
                        <span className="footer-text">© {new Date().getFullYear()} Elysium</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
