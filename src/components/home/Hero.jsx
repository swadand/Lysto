import TextReveal from "../common/TextReveal";
import "../../styles/home/Hero.css";

export default function Hero() {
    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="hero-orbit" aria-hidden="true"><span className="hero-orbit-dot" /></div>

            <div className="hero-content">
                <h1
                    id="hero-title"
                    className="hero-heading"
                    aria-label="Designed to connect. Built to grow."
                >
                    <span className="hero-title-line"><TextReveal text="Designed to connect." delay={0.15} /></span>
                    <span className="hero-title-line hero-title-line-offset">
                        <span><TextReveal text="Built to" delay={0.35} /></span>
                        <span className="hero-title-dash" aria-hidden="true"><TextReveal text="-" delay={0.46} /></span>
                        <span><TextReveal text="grow." delay={0.55} /></span>
                    </span>
                </h1>

                <p className="hero-description">
                    <TextReveal text="Emotionally engaging. Tactically precise." delay={0.7} stagger={0.035} /><br />
                    <TextReveal text="Digital built to move business forward." delay={0.8} stagger={0.035} />
                </p>
            </div>
        </section>
    );
}
