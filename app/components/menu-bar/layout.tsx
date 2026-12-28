import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("menu-bar", {
  description: "A horizontal menu bar with Mac OS 9 styling and pull-down menu panels.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
