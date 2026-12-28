import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("suggested-prompts", {
  description:
    "A row of Mac OS 9 bevel buttons offering starter prompts for an AI chat.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
