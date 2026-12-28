import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("date-picker", {
  description: "A full-featured date picker with typed input and calendar popover in Mac OS 9 styling.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
