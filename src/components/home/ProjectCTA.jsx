"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TextReveal from "../common/TextReveal";
import "../../styles/home/ProjectCTA.css";

export default function ProjectCTA() {
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { amount: 0.1 });
    const reducedMotion = useReducedMotion();

    function moveBackground(event) {
        if (reducedMotion || event.pointerType === "touch") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 26;
        const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 20;
        event.currentTarget.style.setProperty("--orbit-x", `${x}px`);
        event.currentTarget.style.setProperty("--orbit-y", `${y}px`);
    }

    function resetBackground(event) {
        event.currentTarget.style.setProperty("--orbit-x", "0px");
        event.currentTarget.style.setProperty("--orbit-y", "0px");
    }

    return (
        <section className="project-finale" ref={sectionRef} data-active={inView}
            aria-labelledby="project-finale-title" onPointerMove={moveBackground} onPointerLeave={resetBackground}>
            <div className="project-finale-art" aria-hidden="true">
                <svg viewBox="0 0 1000 700" fill="none">
                    <g transform="translate(500 350) rotate(-26)">
                        <ellipse rx="414" ry="228" className="finale-orbit-line" />
                        <g transform="scale(1 .5507)">
                            <g className="finale-orbit-runner"><circle cx="414" r="5" fill="#ae83d3" /></g>
                        </g>
                    </g>
                    <g transform="translate(500 350) rotate(32)">
                        <ellipse rx="370" ry="192" className="finale-orbit-line finale-orbit-line-faint" />
                        <g transform="scale(1 .5189)">
                            <g className="finale-orbit-runner finale-orbit-runner-reverse"><circle cx="370" r="4" fill="#805597" /></g>
                        </g>
                    </g>
                    <circle cx="500" cy="350" r="295" className="finale-orbit-guide" />
                    <path d="M500 43V57M500 643V657M193 350H207M793 350H807" stroke="#ae83d3" strokeWidth="1" />
                </svg>
            </div>

            <div className="project-finale-content">
                <p className="project-finale-eyebrow">Something in mind?</p>
                <h2 id="project-finale-title">
                    <span className="project-finale-line"><TextReveal text="Your next big thing." /></span>
                    <span className="project-finale-line">
                        <TextReveal text="Let's make it" delay={0.15} />{" "}
                        <span className="project-finale-dash"><TextReveal text="-" delay={0.3} /></span>{" "}
                        <TextReveal text="happen." delay={0.4} />
                    </span>
                </h2>
                <p className="project-finale-description">
                    Tell us what you have in mind.<br />We&apos;ll work out the next step together.
                </p>
                <Link href="/contact" className="project-finale-button">
                    <span>Make the first move</span>
                    <ArrowRight size={25} strokeWidth={1.7} aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
