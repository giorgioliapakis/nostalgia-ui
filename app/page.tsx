import type { Metadata } from "next"

import { HomeDesktop } from "./_components/home-desktop"
import { TOTAL_COMPONENTS } from "./components/_components/nav-data"

export const metadata: Metadata = {
  title: {
    absolute: "Retro Mac OS 9 UI Components for React and shadcn | nostalgia-ui",
  },
  description:
    `${TOTAL_COMPONENTS} retro Mac OS 9 components for React, installable with the shadcn CLI. Built with Tailwind CSS v4 and UI SDK. Zero image assets.`,
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return <HomeDesktop />
}
