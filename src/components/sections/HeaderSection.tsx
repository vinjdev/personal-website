import { Panel } from "../layout/Panel"
import { ThemeToggle } from "./ThemeToggle"

export const HeaderSection = () => {
    return (
        <Panel className="flex-none">
            <div className="flex items-center">
                <div className="flex-1" />
                <header className="shrink-0 whitespace-nowrap text-center text-2xl font-semibold">
                    Vinjar Aurstad Berland
                </header>
                <div className="flex flex-1 justify-end">
                    <ThemeToggle />
                </div>
            </div>
        </Panel>
    )
}
