"use client";

import Link from "next/link";
import React from "react";
import "./Button.css";

interface ButtonProps {
    children: React.ReactNode;
    href?: string;
    variant?: "solid" | "text";
    onClick?: () => void;
    className?: string;
}

export default function Button({
    children,
    href,
    variant = "solid",
    onClick,
    className = "",
}: ButtonProps) {
    const baseClass = `btn btn-${variant} ${className}`;

    if (href) {
        return (
            <Link href={href} className={baseClass}>
                {children}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={baseClass}>
            {children}
        </button>
    );
}
