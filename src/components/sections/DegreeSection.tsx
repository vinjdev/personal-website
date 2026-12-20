import { Panel } from "../layout/Panel"
import { GraduationCap, CheckCircle2, LoaderCircle } from "lucide-react"

const degrees = [
    {
        title: "Bachelor i programmering",
        school: "NTNU",
        period: "2023 - 2026",
        done: true,
    },
    {
        title: "Master i informatikk",
        school: "NTNU",
        period: "2026 - Nå",
        done: false,
    }
]

export const DegreeSection = () => {
    return (
        <Panel>
            <h2 className="flex items-center justify-center gap-2 text-lg font-semibold">
                <GraduationCap className="h-6 w-6" />
                Utdanning
            </h2>

            <div className="mt-3 flex flex-col gap-3">
                {degrees.toReversed().map((d) => (
                    <div key={d.title} className="flex items-start gap-2">
                        {d.done ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4" />
                        ) : (
                            <LoaderCircle className="mt-0.5 h-4 w-4" />
                        )}
                        <div className="min-w-0">
                            <p className="text-sm font-medium">{d.title}</p>
                            <p className="text-xs font-medium">{d.school} . {d.period}</p>
                        </div>
                    </div>
                ))}

            </div>
        </Panel>
    )
}
