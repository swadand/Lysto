import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, Smartphone, PenTool, TrendingUp } from "lucide-react";
import TextReveal from "../common/TextReveal";
import "../../styles/home/Service.css";

const services = [
    { number: "01", title: "Websites", icon: Globe, description: "A clear introduction to your business. We design and develop websites that help people understand what you offer and take the next step.", tags: "Website design / Development / E-commerce" },
    { number: "02", title: "Applications", icon: Smartphone, description: "Useful tools for the people who use them. From customer-facing apps to internal platforms, we build around the way your business works.", tags: "Web apps / Mobile apps / Integrations" },
    { number: "03", title: "Product design", icon: PenTool, description: "Bring an idea into focus before you build. We work through the journeys, interfaces and prototypes that give your product a clear direction.", tags: "UI & UX / Prototyping / MVPs" },
    { number: "04", title: "Digital growth", icon: TrendingUp, description: "Keep moving after launch. We help with campaigns, ongoing improvements and the technical support your digital presence needs.", tags: "Digital marketing / Maintenance / Consultancy" },
];

export default function Service() {
    return (
        <section className="services-section" id="services" aria-labelledby="services-title">
            <div className="services-heading">
                <h2 id="services-title"><TextReveal text="What we do" /></h2>
                <p><TextReveal text="The right expertise for your next move." delay={0.15} /></p>
            </div>
            <div className="services-list">
                {services.map((service) => (
                    <Link href="/services" className="services-row" key={service.number}>
                        <span className="services-row-number">{service.number}</span>
                        <div className="services-row-title"><service.icon className="services-row-icon" size={30} strokeWidth={1.3} aria-hidden="true" /><h3><TextReveal text={service.title} /></h3></div>
                        <div className="services-row-copy">
                            <p>{service.description}</p>
                        </div>
                        <span className="services-row-arrow"><ArrowRight size={26} strokeWidth={1.3} aria-hidden="true" /></span>
                    </Link>
                ))}
            </div>
            <Link href="/services" className="services-all">Explore our services <ArrowUpRight size={20} aria-hidden="true" /></Link>
        </section>
    );
}
