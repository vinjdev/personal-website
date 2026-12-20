import { AboutMe } from "../components/sections/AboutMeSection"
import { DegreeSection } from "../components/sections/DegreeSection"
import { FooterSection } from "../components/sections/FooterSection"
import { HeaderSection } from "../components/sections/HeaderSection"
import { HeroSection } from "../components/sections/HeroSection"
import { ProjectSection } from "../components/sections/ProjectSection"

export const Home = () => {
    return (
        <div className="flex flex-row min-h-screen bg-background gap-1">
            <div className="flex flex-col gap-1">
                <DegreeSection />
                <AboutMe />
            </div>
            <div>
                <HeaderSection />
                <HeroSection />
                <FooterSection />
            </div>
            <ProjectSection />
        </div>
    )
}
