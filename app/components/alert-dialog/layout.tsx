import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("alert-dialog", {
  description:
    "A modal confirmation dialog with Mac OS 9 window chrome for destructive or important actions.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
