import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("model-picker", {
  description:
    "A Mac OS 9 pop-up menu for choosing an AI model, with an icon and a short description per model.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
