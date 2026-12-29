import TextReveal from "../common/TextReveal";
import "../../styles/services/ServiceHero.css";

export default function ServiceHero() {
    return (
        <section className="services-hero" aria-labelledby="services-page-title">
            <h1 id="services-page-title">
                <TextReveal text="Your ideas." delay={0.1} /><br />
                <span className="services-hero-accent"><TextReveal text="Our expertise." delay={0.25} /></span>
            </h1>
            <p className="services-hero-intro">
                <TextReveal text="From your first website to your next digital product, we bring strategy, design and development together to help you take the next step." delay={0.4} stagger={0.02} />
            </p>
        </section>
    );
}
