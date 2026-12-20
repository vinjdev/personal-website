import { Panel } from "../layout/Panel"

export const FooterSection = () => {
    return (
        <Panel className="flex-none">
            <div className="flex items-center">
                <a
                    href="https://github.com/vinjdev"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center text-base font-semibold hover:underline"
                >
                    GitHub
                </a>
                <a
                    href="https://www.linkedin.com/in/vinjar-berland-661332244/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center text-base font-semibold hover:underline"
                >
                    LinkedIn
                </a>
                <a
                    href="mailto:vinjar.berland@gmail.com"
                    className="flex-1 text-center text-base font-semibold hover:underline break-all"
                >
                    vinjar.berland@gmail.com
                </a>
            </div>
        </Panel>
    )
}
