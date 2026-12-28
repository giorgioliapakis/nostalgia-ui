import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("streaming-text", {
  description:
    "Text that arrives behind a blinking Mac OS 9 insertion caret, for streamed AI replies.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
