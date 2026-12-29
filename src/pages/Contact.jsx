import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import ContactFormSection from "../components/contact/ContactFormSection";

export default function Contact() {
    return (
        <div className="contact-page">
            <Navbar />
            <main><ContactFormSection /></main>
            <Footer />
        </div>
    );
}
