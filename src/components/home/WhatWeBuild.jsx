"use client";

import Image from "next/image";
import TextReveal from "../common/TextReveal";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "../../styles/home/WhatWeBuild.css";

const featured = [
    {
        title: "Websites", label: "Web design & development", style: "websites",
        description: "A digital home for your business. Designed to make a strong first impression and turn interest into action.",
        image: "/images/services/websites.jpg", alt: "Developer working on a laptop with code on screen",
    },
    {
        title: "Applications", label: "Web & mobile applications", style: "applications",
        description: "Useful experiences, right at your fingertips. Apps that connect your customers, your team and the way you work.",
        image: "/images/services/applications.jpg", alt: "Hands interacting with a smartphone",
    },
    {
        title: "Product design", label: "UI, UX & prototyping", style: "design",
        description: "Make the idea tangible. Thoughtful journeys and interfaces that bring clarity to what you build next.",
        image: "/images/services/design.jpg", alt: "Interface wireframes sketched beside a smartphone and keyboard",
    },
    {
        title: "Digital growth", label: "Marketing & ongoing improvement", style: "growth",
        description: "Give your next chapter momentum. Digital campaigns and ongoing improvements that help your business reach further.",
        image: "/images/services/growth.jpg", alt: "A person reviewing business charts on a laptop",
    },
];

const marketingFeature = {
    title: "Digital marketing",
    label: "Strategy, campaigns & audience growth",
    style: "marketing",
    description: "Reach the people who matter. We bring creative thinking and campaign strategy together to help your business get noticed and turn attention into enquiries.",
    image: "/images/services/digital-marketing.jpg",
    alt: "Analytics and campaign performance charts displayed on a monitor",
};

function Project({ project, wide = false }) {
    const reducedMotion = useReducedMotion();

    return (
        <motion.article
            className={`build-project build-project--${project.style}${wide ? " build-project--wide" : ""}`}
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
            <Link href="/services" className="build-project-link">
                <div className="build-project-image">
                    <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes={wide ? "89vw" : "(max-width: 700px) 89vw, 43vw"}
                    />
                    <span className="build-project-open" aria-hidden="true"><ArrowUpRight size={24} strokeWidth={1.5} /></span>
                </div>
                <div className="build-project-meta">{project.label}</div>
                <h3><TextReveal text={project.title} delay={0.15} /></h3>
                <p><TextReveal text={project.description} delay={0.25} stagger={0.025} /></p>
            </Link>
        </motion.article>
    );
}

export default function WhatWeBuild() {
    return (
        <section className="what-we-build" aria-labelledby="what-we-build-title" id="work">
            <div className="build-section-heading">
                <h2 id="what-we-build-title"><TextReveal text="What we build" /><span>.</span></h2>
                <p><TextReveal text="Different businesses. Different challenges." delay={0.15} /><br /><TextReveal text="Thoughtful digital experiences, built around each one." delay={0.25} stagger={0.025} /></p>
            </div>
            <div className="build-featured"><Project project={marketingFeature} wide /></div>
            <div className="build-projects">
                <div className="build-project-column">
                    <Project project={featured[0]} />
                    <Project project={featured[2]} />
                </div>
                <div className="build-project-column">
                    <Project project={featured[1]} />
                    <Project project={featured[3]} />
                </div>
            </div>
            <Link href="/services" className="build-view-all">Explore our services <ArrowUpRight size={20} aria-hidden="true" /></Link>
        </section>
    );
}
