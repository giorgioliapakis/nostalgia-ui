import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("sheet", {
  description:
    "A slide-in panel from any screen edge with Mac OS 9 window chrome and bevel styling.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
