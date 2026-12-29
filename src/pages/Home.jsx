"use client";

import { useEffect, useRef } from "react";
import Hero from "../components/home/Hero";
import WhatWeBuild from "../components/home/WhatWeBuild";
import Footer from "../components/common/Footer";
import Navbar from "../components/common/Navbar";
import HowWeWork from "../components/home/HowWeWork";
import Service from "../components/home/Service";
import ProjectCTA from "../components/home/ProjectCTA";

const Home = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        const page = pageRef.current;
        const services = page.querySelector("#services");
        let frame;
        let light = false;
        const setTheme = () => {
            frame = undefined;
            const top = services.getBoundingClientRect().top;
            const threshold = window.innerHeight * (light ? 0.78 : 0.65);
            light = top < threshold;
            page.dataset.theme = light ? "light" : "dark";
        };
        const schedule = () => {
            if (frame === undefined) frame = window.requestAnimationFrame(setTheme);
        };
        setTheme();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        return () => {
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            if (frame !== undefined) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <main className="home-page" ref={pageRef}>
            <Navbar />
            <Hero />
            <WhatWeBuild />
            <HowWeWork />
            <div className="home-light">
            <Service />
            <ProjectCTA />
            <Footer />
            </div>
        </main>
    );
};

export default Home;