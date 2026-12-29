"use client";

import { motion, useReducedMotion } from "motion/react";
import "../../styles/common/TextReveal.css";

export default function TextReveal({ text, delay = 0, stagger = 0.055 }) {
    const reducedMotion = useReducedMotion();
    return (
        <motion.span
            className="text-reveal"
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
                hidden: {},
                visible: { transition: { delayChildren: delay, staggerChildren: stagger } },
            }}
        >
            {text.split(" ").map((word, index, words) => (
                <span className="text-reveal-mask" key={`${word}-${index}`}>
                    <motion.span
                        className="text-reveal-word"
                        variants={{
                            hidden: { y: "110%", opacity: 0 },
                            visible: { y: 0, opacity: 1 },
                        }}
                        transition={{ duration: reducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {word}{index < words.length - 1 ? "\u00a0" : ""}
                    </motion.span>
                </span>
            ))}
        </motion.span>
    );
}
