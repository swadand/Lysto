import TextReveal from "../common/TextReveal";
import "../../styles/contact/ContactHero.css";

export default function ContactHero() {
    return (
        <header className="contact-hero">
            <h1><TextReveal text="Let's connect" delay={0.1} /></h1>
            <p><TextReveal text="Tell us what you're building. We'd love to hear about it." delay={0.25} stagger={0.025} /></p>
        </header>
    );
}
