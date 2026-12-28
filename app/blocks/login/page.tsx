import { blockMetadata } from "@/lib/docs-metadata"

import { BlockDocLayout } from "../_components/block-doc-layout"
import { LoginDemo } from "./demo"

const description =
  "The Multiple Users welcome window: a keyboard-navigable user list, a password field for the selected user and a default Log In button."

export const metadata = blockMetadata("login", {
  title: "Mac OS 9 Login Screen for React and shadcn",
  description,
})

export default function LoginPage() {
  return (
    <BlockDocLayout
      name="login"
      title="Mac OS 9 Login"
      description={description}
      exportName="LoginBlock"
    >
      <LoginDemo />
    </BlockDocLayout>
  )
}
