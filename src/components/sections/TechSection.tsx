import { Panel } from "../layout/Panel"

const tech = [
    {
        label: "Programmeringsspråk",
        items: ["Go", "C/C++", "TypeScript", "Kotlin", "Haskell", "Python"],
    },
    {
        label: "Teknologier",
        items: ["PostgresSQL", "TimescaleDB", "MongoDB", "Docker", "OpenGL 3.3/4.6", "MQTT"],
    },
    {
        label: "Utviklingsverktøy",
        items: ["Git", "CMake", "NeoVim", "VS Code", "OpenCode"],
    },
]

export const TechSection = () => {
    return (
        <Panel className="overflow-y-auto">
            <h2 className="text-center text-lg font-semibold">Teknologi</h2>
            <div className="mt-3 flex flex-col gap-3">
                {tech.map((group) => (
                    <div key={group.label} className="flex flex-col gap-1.5">
                        <h3 className="text-xs font-medium uppercase tracking-wide text-foreground/60">
                            {group.label}
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                            {group.items.map((item) => (
                                <span
                                    key={item}
                                    className="rounded-md border border-border bg-foreground/5 px-2 py-0.5 text-xs"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Panel>
    )
}
