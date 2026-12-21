import { Panel } from "../layout/Panel"
import heroImg from "../../assets/hero.png"

export const HeroSection = () => {
    return (
        <Panel className="flex flex-row items-center justify-center gap-2">
            <img
                src={heroImg}
                alt="Portrait"
                className="h-40 w-auto shrink-0 sm:h-48 lg:h-60"
            />
            <h1 className="text-xl font-semibold sm:flex-1 sm:text-2xl lg:text-4xl">
                Programvareutvikler fra Lillehammer
            </h1>
        </Panel>
    )
}
