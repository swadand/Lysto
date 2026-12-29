"use client";

import { useState } from "react";
import { works, workFilters } from "./workData";
import PortfolioCard from "./PortfolioCard";
import "../../styles/portfolio/PortfolioGrid.css";

export default function PortfolioGrid() {
    const [activeFilter, setActiveFilter] = useState("ALL");
    const filteredWorks = activeFilter === "ALL" ? works : works.filter((work) => work.category === activeFilter);

    return (
        <section className="portfolio-work-section" aria-label="Selected projects">
            <div className="portfolio-filters" role="group" aria-label="Filter projects">
                {workFilters.map((filter) => (
                    <button key={filter} type="button" className={`portfolio-filter${activeFilter === filter ? " portfolio-filter-active" : ""}`}
                        aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>
                        {filter}
                    </button>
                ))}
            </div>
            <p className="portfolio-results-status" role="status">{filteredWorks.length} projects</p>
            {filteredWorks.length ? (
                <div className="portfolio-work-grid">
                    {[0, 1].map((column) => (
                        <div className="portfolio-work-column" key={column}>
                            {filteredWorks.map((work, index) => index % 2 === column
                                ? <PortfolioCard key={work.id} work={work} index={index} /> : null)}
                        </div>
                    ))}
                </div>
            ) : <p className="portfolio-empty">No projects in this category yet.</p>}
        </section>
    );
}
