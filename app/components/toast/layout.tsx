import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("toast", {
  description: "Toast notification popups with Mac OS 9 raised bevel styling and auto-dismiss.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
