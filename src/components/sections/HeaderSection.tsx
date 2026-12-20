import { Panel } from "../layout/Panel"
import { ThemeToggle } from "./ThemeToggle"

export const HeaderSection = () => {
    return (
        <Panel className="flex-none">
            <header className="text-center text-lg font-semibold">
                Vinjar Aurstad Berland
            </header>
            <ThemeToggle />
        </Panel>
    )
}
