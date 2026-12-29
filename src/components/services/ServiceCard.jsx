"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import TextReveal from "../common/TextReveal";
import "../../styles/services/ServiceCard.css";

const visuals = {
    "01": { src: "/images/services/details/service-01.jpg", alt: "A marketing team discussing campaigns and audience strategy", mode: "photo" },
    "02": { src: "/images/services/details/service-02.jpg", alt: "A team planning a digital strategy together", mode: "photo" },
    "03": { src: "/images/services/details/service-03.jpg", alt: "A developer writing code on a laptop", mode: "photo" },
    "04": { src: "/images/services/details/service-04.jpg", alt: "A website displayed on a laptop in a creative workspace", mode: "photo" },
    "05": { src: "/images/services/details/service-05.jpg", alt: "A team developing product ideas and prototypes on a whiteboard", mode: "photo" },
    "06": { src: "/images/services/details/service-06.jpg", alt: "Server racks and network cables in a data center", mode: "photo" },
    "07": { src: "/images/services/details/service-07.jpg", alt: "A technician providing computer and technical support", mode: "photo" },
    "08": { src: "/images/services/details/service-08.jpg", alt: "A hand using a mobile application on a smartphone", mode: "photo" },
};

export default function ServiceCard({ service }) {
    const reducedMotion = useReducedMotion();
    const visual = visuals[service.number];
    return (
        <motion.article className="service-detail" id={`service-${service.number}`}
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: reducedMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}>
            <div className="service-detail-copy">
                <span className="service-detail-number">{service.number}</span>
                <h2><TextReveal text={service.title} /></h2>
                <p className="service-detail-description"><TextReveal text={service.description} delay={0.12} stagger={0.02} /></p>
                <ul className="service-detail-capabilities" aria-label={`${service.title} features`}>
                    {service.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
            </div>
            <motion.div
                className={`service-detail-visual service-detail-visual--${visual.mode}`}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reducedMotion ? 0 : 0.9, delay: reducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className="service-detail-image">
                    <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 760px) 89vw, 46vw" />
                </div>
            </motion.div>
        </motion.article>
    );
}
