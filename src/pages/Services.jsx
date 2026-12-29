"use client";

import { useEffect, useRef } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import ServiceHero from "../components/services/ServiceHero";
import ServiceCard from "../components/services/ServiceCard";
import ServicesCTA from "../components/services/ServicesCTA";
import { services } from "../components/services/servicesData";
import "../styles/services/Services.css";

export default function Services() {
    const pageRef = useRef(null);

    useEffect(() => {
        const page = pageRef.current;
        const outro = page.querySelector(".services-outro");
        let frame;
        let light = false;
        const setTheme = () => {
            frame = undefined;
            const top = outro.getBoundingClientRect().top;
            const threshold = window.innerHeight * (light ? 0.78 : 0.65);
            light = top < threshold;
            page.dataset.theme = light ? "light" : "dark";
        };
        const schedule = () => {
            if (frame === undefined) frame = window.requestAnimationFrame(setTheme);
        };
        setTheme();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        return () => {
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            if (frame !== undefined) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div className="home-page services-theme-page" ref={pageRef}>
            <Navbar />
            <main className="services-page">
                <ServiceHero />
                <section className="services-page-list" aria-label="Our services">
                    {services.map((service) => <ServiceCard key={service.number} service={service} />)}
                </section>
                <ServicesCTA />
            </main>
            <Footer />
        </div>
    );
}
