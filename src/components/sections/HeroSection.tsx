import { Panel } from "../layout/Panel"
import heroImg from "../../assets/hero.png"

export const HeroSection = () => {
    return (
        <Panel className="flex flex-row items-center justify-center gap-4">
            <img src={heroImg} alt="Portrait" className="h-60 w-60 object-cover" />
            <h1 className="flex-1 text-4xl font-semibold">
                Programvare utvikler fra Lillehammer
            </h1>
        </Panel>
    )
}
