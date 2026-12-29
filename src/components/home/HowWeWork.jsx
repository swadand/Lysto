import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TextReveal from "../common/TextReveal";
import "../../styles/home/HowWeWork.css";

const stages = [
    {
        number: "01",
        title: "Discover",
        description: "We start with a conversation about your business, your customers and what needs to change. Together, we agree on the problem, the priorities and a practical plan.",
        deliverables: "Goals, scope & project direction",
    },
    {
        number: "02",
        title: "Design",
        description: "We map the experience and explore how it should look and feel. You see the ideas early, give feedback and help shape the direction before development begins.",
        deliverables: "User journeys, layouts & prototypes",
    },
    {
        number: "03",
        title: "Build",
        description: "We turn the agreed designs into a working website or application. We share progress as we go and test the details across screens, devices and real user flows.",
        deliverables: "Development, integrations & testing",
    },
    {
        number: "04",
        title: "Launch",
        description: "We handle the final checks, bring your product online and walk you through how it works. After launch, we can help with maintenance and the next round of improvements.",
        deliverables: "Deployment, handover & ongoing support",
    },
];

export default function HowWeWork() {
    return (
        <section className="work-method" id="about" aria-labelledby="work-method-title">
            <div className="work-method-intro">
                <h2 id="work-method-title"><TextReveal text="How we work" /></h2>
                <p className="work-method-subtitle">
                    <TextReveal text="Good work starts here." delay={0.15} />
                </p>
                <p className="work-method-summary">
                    We work with you from the first conversation to launch,
                    keeping decisions clear and you involved at every step.
                </p>
                <Link href="/contact" className="work-method-contact">
                    <span>Let&apos;s talk about your project</span>
                    <span className="work-method-contact-arrow" aria-hidden="true">
                        <ArrowRight size={24} strokeWidth={1.8} />
                    </span>
                </Link>
            </div>

            <div className="work-method-steps">
                {stages.map((stage, index) => (
                    <details key={stage.number} className="work-method-step" name="lysto-working-process" open={index === 0}>
                        <summary>
                            <span className="work-method-number">{stage.number}</span>
                            <h3>{stage.title}</h3>
                            <span className="work-method-toggle" aria-hidden="true" />
                        </summary>
                        <div className="work-method-detail">
                            <p>{stage.description}</p>
                            <span className="work-method-deliverables">{stage.deliverables}</span>
                        </div>
                    </details>
                ))}
            </div>
        </section>
    );
}
