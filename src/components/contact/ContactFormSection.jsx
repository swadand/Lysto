"use client";

import Image from "next/image";
import { Mail, Phone, User, Building2, MessageSquare, Send, MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import ContactHero from "./ContactHero";
import "../../styles/contact/ContactFormSection.css";

export default function ContactFormSection() {
    const reducedMotion = useReducedMotion();
    return (
        <section className="contact-form-section" aria-label="Contact Lysto">
            <div className="contact-form-inner">
                <div className="contact-form-column">
                    <ContactHero />
                <motion.form
                    className="contact-form"
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{
                        once: true,
                        amount: 0.2,
                    }}
                    transition={{
                        duration: 0.7,
                        delay: 0.08,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                >
                    <div className="contact-form-row">
                        <div className="contact-field">
                            <label htmlFor="name">
                                <User />
                                Full Name *
                            </label>

                            <input
                                id="name"
                                type="text"
                                placeholder="John Doe"
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="email">
                                <Mail />
                                Email Address *
                            </label>

                            <input
                                id="email"
                                type="email"
                                placeholder="john@example.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="contact-form-row">
                        <div className="contact-field">
                            <label htmlFor="phone">
                                <Phone />
                                Phone Number *
                            </label>

                            <input
                                id="phone"
                                type="tel"
                                placeholder="+91 98765 43210"
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="company">
                                <Building2 />
                                Company / Project Type
                            </label>

                            <input
                                id="company"
                                type="text"
                                placeholder="Company or project type"
                            />
                        </div>
                    </div>

                    <div className="contact-field contact-field-full">
                        <label htmlFor="message">
                            <MessageSquare />
                            Message / Project Details
                        </label>

                        <textarea
                            id="message"
                            rows="5"
                            placeholder="Tell us about your project or what you&apos;d like to discuss..."
                        />
                    </div>

                    <button
                        type="submit"
                        className="contact-submit"
                    >
                        <Send />
                        <span>Schedule Meeting</span>
                    </button>
                </motion.form>
                    <div className="contact-direct">
                        <p>Prefer a conversation?</p>
                        <a href="mailto:info@lysto.in">info@lysto.in</a>
                        <a href="tel:+918369877560">+91 83698 77560</a>
                        <a href="https://wa.me/918369877560" target="_blank" rel="noreferrer">WhatsApp <MessageCircle size={16} aria-hidden="true" /></a>
                        <span>Mumbai, Maharashtra, India</span>
                    </div>
                </div>
                <motion.aside className="contact-photo"
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}>
                    <Image src="/images/contact/studio-conversation.jpg" alt="A candid conversation in a warm, sunlit creative studio"
                        fill sizes="(max-width: 850px) 89vw, 39vw" />
                </motion.aside>
            </div>
        </section>
    );
}
