import TextReveal from "../common/TextReveal";
import "../../styles/portfolio/PortfolioHero.css";

export default function PortfolioHero() {
    return (
        <section className="portfolio-hero" aria-labelledby="portfolio-title">
            <h1 id="portfolio-title">
                <TextReveal text="Ideas explored." delay={0.1} /><br />
                <span><TextReveal text="Projects delivered." delay={0.25} /></span>
            </h1>
            <p className="portfolio-hero-intro"><TextReveal text="A collection of websites, applications and digital products. Different businesses, each with something of their own to build." delay={0.4} stagger={0.02} /></p>
        </section>
    );
}
