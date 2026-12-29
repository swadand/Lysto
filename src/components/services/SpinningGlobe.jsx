"use client";

import { useEffect, useRef } from "react";

function meridian(angle) {
    const longitude = ((angle + Math.PI / 2) % Math.PI + Math.PI) % Math.PI - Math.PI / 2;
    const radius = Math.sin(longitude) * 58;
    if (Math.abs(radius) < 0.08) return "M60 2L60 78";
    return `M60 2A${Math.abs(radius).toFixed(3)} 38 0 0 ${radius > 0 ? 1 : 0} 60 78`;
}

export default function SpinningGlobe() {
    const globeRef = useRef(null);

    useEffect(() => {
        const globe = globeRef.current;
        const paths = globe.querySelectorAll("[data-meridian]");
        const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
        let frame;
        let visible = false;
        const animate = (time) => {
            paths.forEach((path, index) => {
                path.setAttribute("d", meridian(index * Math.PI / 5 + time * 0.0004));
            });
            frame = window.requestAnimationFrame(animate);
        };
        const sync = () => {
            if (frame !== undefined) window.cancelAnimationFrame(frame);
            frame = undefined;
            if (visible && !motionPreference.matches) frame = window.requestAnimationFrame(animate);
        };
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        });
        observer.observe(globe);
        motionPreference.addEventListener("change", sync);
        return () => {
            observer.disconnect();
            motionPreference.removeEventListener("change", sync);
            if (frame !== undefined) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <svg ref={globeRef} className="services-outro-globe" viewBox="0 0 120 80"
            fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <ellipse cx="60" cy="40" rx="58" ry="38" />
            <path d="M2 40H118M10.7 20H109.3M10.7 60H109.3" />
            {[0, 1, 2, 3, 4].map((index) => <path key={index} data-meridian="" d={meridian(index * Math.PI / 5)} />)}
        </svg>
    );
}
