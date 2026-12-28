import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("title-bar", {
  description: "A window title bar with Mac OS 9 striped regions, close box, collapse, and zoom controls.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
