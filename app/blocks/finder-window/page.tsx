import { blockMetadata } from "@/lib/docs-metadata"

import { BlockDocLayout } from "../_components/block-doc-layout"
import { FinderWindowDemo } from "./demo"

const description =
  "A Finder window with a sortable list view (Name, Date Modified, Size, Kind), disclosure triangles, an icon view toggle, a status placard and a size box."

export const metadata = blockMetadata("finder-window", {
  description,
})

export default function FinderWindowPage() {
  return (
    <BlockDocLayout
      name="finder-window"
      title="Mac OS 9 Finder Window"
      description={description}
      exportName="FinderWindowBlock"
    >
      <FinderWindowDemo />
    </BlockDocLayout>
  )
}
