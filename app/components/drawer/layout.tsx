import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("drawer", {
  description:
    "A bottom drawer panel with Mac OS 9 styling that slides up from the screen edge.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
