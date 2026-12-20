import { Panel } from "../layout/Panel"

const projects = [
    {
        title: "Prosjektnavn",
        description: "Kort beskrivelse av prosjektet.",
        image: "/projects/prosjekt1.webp",
        tags: ["Go", "PostgreSQL"],
        link: "https://github.com/your-username/prosjekt1",
    },
    {
        title: "Et annet prosjekt",
        description: "Enda en kort beskrivelse.",
        image: "/projects/prosjekt2.webp",
        tags: ["TypeScript", "React"],
        link: "https://github.com/your-username/prosjekt2",
    },
]

export const ProjectSection = () => {
    return (
        <Panel>
            <h2 className="text-center text-lg font-semibold">Prosjekter</h2>
        </Panel>
    )
}
