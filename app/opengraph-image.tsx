import { OG_SIZE, ogCard } from "./_components/og-card"

export const alt = "nostalgia-ui: Mac OS 9 components for React"
export const size = OG_SIZE
export const contentType = "image/png"

export default function OpengraphImage() {
  return ogCard({
    title: "nostalgia-ui",
    subtitle: "Mac OS 9 components for React + shadcn",
  })
}
