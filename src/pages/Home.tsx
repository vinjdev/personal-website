import { AboutMe } from "../components/sections/AboutMeSection"
import { DegreeSection } from "../components/sections/DegreeSection"
import { FooterSection } from "../components/sections/FooterSection"
import { HeaderSection } from "../components/sections/HeaderSection"
import { HeroSection } from "../components/sections/HeroSection"
import { ProjectSection } from "../components/sections/ProjectSection"
import { TechSection } from "../components/sections/TechSection"

export const Home = () => {
    return (
        <div className="flex overflow-hidden min-h-screen bg-background gap-2 p-2">
            <div className="flex w-1/6 flex-col gap-2">
                <DegreeSection />
                <TechSection />
                <AboutMe />
            </div>
            <div className="flex flex-1 flex-col gap-2">
                <HeaderSection />
                <HeroSection />
                <FooterSection />
            </div>
            <div className="flex w-1/4 flex-col gap-2">
                <ProjectSection />
            </div>
        </div>
    )
}
