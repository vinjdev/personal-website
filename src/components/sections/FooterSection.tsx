import { Panel } from "../layout/Panel"

export const FooterSection = () => {
    return (
        <Panel className="flex-none">
            <div className="flex flex-col items-center sm:flex-row">
                <a
                    href="https://github.com/vinjdev"
                    target="_blank"
                    rel="noreferrer"
                    className="text-center text-sm font-semibold hover:underline hover:text-primary sm:flex-1 sm:text-base"
                >
                    GitHub
                </a>
                <a
                    href="https://www.linkedin.com/in/vinjar-berland-661332244/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-center text-sm font-semibold hover:underline hover:text-primary sm:flex-1 sm:text-base"
                >
                    LinkedIn
                </a>
                <a
                    href="mailto:vinjar.berland@gmail.com"
                    className="text-center text-sm font-semibold hover:underline hover:text-primary sm:flex-1 sm:text-base"
                >
                    vinjar.berland@gmail.com
                </a>
            </div>
        </Panel>
    )
}
