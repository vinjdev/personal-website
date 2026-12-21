import { useState } from "react"
import { AboutMe } from "../components/sections/AboutMeSection"
import { DegreeSection } from "../components/sections/DegreeSection"
import { FooterSection } from "../components/sections/FooterSection"
import { HeaderSection } from "../components/sections/HeaderSection"
import { HeroSection } from "../components/sections/HeroSection"
import { ProjectSection } from "../components/sections/ProjectSection"
import { TechSection } from "../components/sections/TechSection"

const tabs = [
    { id: "meg", label: "Meg" },
    { id: "prosjekter", label: "Prosjekter" },
    { id: "om-meg", label: "Om meg" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export const Home = () => {
    const [tab, setTab] = useState<TabId>(tabs[0].id);

    return (
        <div className="flex min-h-dvh flex-col bg-background gap-0.5 p-2 lg:h-dvh lg:flex-row lg-overflow-hidden">
            <nav className="flex gap-1 lg:hidden">
                {tabs.map((t) => (
                    <button
                        key={t.id}
                        onClick={() => setTab(t.id)}
                        aria-current={tab === t.id}
                        className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition-color ${
                            tab === t.id ? "border-primary bg-border/15" : "border-border text-foreground/60"
                        }`}
                    >
                        {t.label}
                    </button>
                ))}
            </nav>
            <div
                className={`${tab === "meg" ? "flex" : "hidden"} min-h-0 flex-col gap-0.5 lg:order-2 lg:flex lg:flex-1`}
            >
                <HeaderSection />
                <HeroSection />
                <FooterSection />
            </div>

            {/* Prosjekter */}
            <div
                className={`${tab === "prosjekter" ? "flex" : "hidden"} min-h-0 flex-col gap-0.5 lg:order-3 lg:flex lg:w-1/4`}
            >
                <ProjectSection />
            </div>

            {/* CV */}
            <div
                className={`${tab === "om-meg" ? "flex" : "hidden"} min-h-0 flex-col gap-0.5 lg:order-1 lg:flex lg:w-1/6`}
            >
                <DegreeSection />
                <TechSection />
                <AboutMe />
            </div>
        </div>
    )
}
