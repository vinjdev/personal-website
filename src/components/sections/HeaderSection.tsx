import { Panel } from "../layout/Panel"
import { ThemeToggle } from "./ThemeToggle"

export const HeaderSection = () => {
    return (
        <Panel className="flex-none">
            <div className="relative flex items-center justify-center">
                <header className="px-12 text-center text-base font-semibold sm:text-2xl">
                    Vinjar Aurstad Berland
                </header>
                <div className="absolute inset-y-0 right-0 flex items-center">
                    <ThemeToggle />
                </div>
            </div>
        </Panel>
    )
}
