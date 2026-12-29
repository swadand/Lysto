import SpinningGlobe from "./SpinningGlobe";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TextReveal from "../common/TextReveal";
import "../../styles/services/ServicesCTA.css";

export default function ServicesCTA() {
    return (
        <section className="services-outro" aria-labelledby="services-outro-title">
            <div className="services-outro-orbit" aria-hidden="true" />
            <div className="services-outro-content">
                <SpinningGlobe />
                <p className="services-outro-eyebrow">From direction to delivery</p>
                <h2 id="services-outro-title">
                    <TextReveal text="Your ambition sets the direction." /><br />
                    <TextReveal text="We build" delay={0.15} />{" "}
                    <em><TextReveal text="what comes next." delay={0.3} /></em>
                </h2>
                <p className="services-outro-description">
                    <TextReveal text="From websites and applications to marketing and ongoing support, we bring the right skills together around your business." delay={0.25} stagger={0.02} />
                </p>
                <Link href="/contact" className="services-outro-button">
                    Let&apos;s build together <ArrowRight size={23} strokeWidth={1.5} aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
