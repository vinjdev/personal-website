import { Panel } from "../layout/Panel"
import { ArrowUpRight } from "lucide-react"
import BlockoutPng from "../../assets/blockout.png"
import InterpreterPng from "../../assets/interpreter.png"

const projects = [
    {
        title: "Blockout",
        description: "3D versjon av tetris",
        image: BlockoutPng,
        tags: ["C++", "OpenGL 4.6"],
        link: "https://github.com/vinjdev/Blockout-opengl",
    },
    {
        title: "Interpreter",
        description: "stack basert interpreter (LIFO arkitektur)",
        image: InterpreterPng,
        tags: ["Haskell"],
        link: "https://github.com/vinjdev/bprogInterpreter",
    },
]

export const ProjectSection = () => {
    return (
        <Panel className="flex flex-col overflow-hidden">
            <h2 className="text-center text-lg font-semibold">Prosjekter</h2>

            <div className="mt-3 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-1">
                {projects.map((p) => (
                    <a
                        key={p.title}
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        className="group overflow-hidden rounded-xl border border-border bg-foreground/5 transition-colors hover:border-primary/50"
                    >
                        <img
                            src={p.image}
                            alt={p.title}
                            loading="lazy"
                            className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="p-3">
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="font-medium">{p.title}</h3>
                                <ArrowUpRight className="h-4 w-4 shrink-0 text-foreground/50 transition-colors group-hover:text-primary" />
                            </div>
                            <p className="mt-1 text-xs text-foreground/60">{p.description}</p>
                            <div className="mt-2 flex flex-wrap gap-1">
                                {p.tags.map((t) => (
                                    <span
                                        key={t}
                                        className="rounded-md border border-border px-1.5 py-0.5 text-[10px] text-foreground/70"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </Panel>
    )
}
