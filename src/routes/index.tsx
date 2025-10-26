import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
  loader: () => {

  },
})

function App() {
  return (
    <s-box padding="base" background="subdued" border="base" borderRadius="base">
      <s-heading>Hello Shopify!</s-heading>
    </s-box>
  )
}
