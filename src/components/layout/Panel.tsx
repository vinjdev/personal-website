import type { ComponentProps } from "react";

export const Panel = ({ className = "", ...props }: ComponentProps<"div">) => {
    return (
        <div
            className={`flex-1 min-h-0 rounded-2xl border border-border bg-card p-5 inset-shadow-sm ${className}`}
            {...props}
        />
    )
}
