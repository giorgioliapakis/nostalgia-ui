import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("toggle", {
  description: "A pressable toggle button with Mac OS 9 raised and pressed bevel states.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
