import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("popover", {
  description:
    "A click-triggered popup panel with Mac OS 9 raised bevel for forms and information.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
