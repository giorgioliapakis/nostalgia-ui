import { blockMetadata } from "@/lib/docs-metadata"

import { BlockDocLayout } from "../_components/block-doc-layout"
import { GetInfoDemo } from "./demo"

const description =
  "The Finder Get Info window: icon and name, a Show pop-up for General Information, Sharing and Memory, label, comments and Locked / Stationery Pad checkboxes."

export const metadata = blockMetadata("get-info", {
  description,
})

export default function GetInfoPage() {
  return (
    <BlockDocLayout
      name="get-info"
      title="Mac OS 9 Get Info"
      description={description}
      exportName="GetInfoBlock"
    >
      <GetInfoDemo />
    </BlockDocLayout>
  )
}
