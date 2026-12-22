import { Panel } from "../layout/Panel"

const about = [
    {
        title: "Demomesser",
        text: "Har bidratt til å sette opp nettsiden til demomesser.no",
    },
    {
        title: "Skiskyting",
        text: "Har hatt en aktiv karriere som skiskytter/langrennsloper frem til 2024",
    },
    {
        title: "Deltidsjobb",
        text: "Jobbet ved Scandic Lillehammer hotell på deltid som bartender/servitør"
    }
]

export const AboutMe = () => {
    return (
        <Panel className="overflow-y-auto">
            <h2 className="text-center text-lg font-semibold">Litt om meg</h2>

            <ul className="mt-3 flex flex-col gap-3">
                {about.map((item) => (
                    <li key={item.title} className="flex gap-2">
                        <p className="text-sm">
                            <span className="font-medium">{item.title}: </span>
                            <span className="text-foreground/70">{item.text}</span>
                        </p>
                    </li>
                ))}
            </ul>
        </Panel>
    )
}
