import "./globals.css";
import "@fontsource/anton";
import CookieBanner from "../components/common/CookieBanner";

export const metadata = {
    title: { default: "Lysto | Strategy, Design & Technology", template: "%s | Lysto" },
    description: "Lysto helps businesses plan, design, build and launch websites, applications and digital products.",
    icons: { apple: "/images/lysto_logo4.jpeg" },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                {children}
                <CookieBanner />
            </body>
        </html>
    );
}
