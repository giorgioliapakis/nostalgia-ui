import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("form", {
  description: "Form components with Mac OS 9 styled labels, descriptions, and validation error messages.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
