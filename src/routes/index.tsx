import { ClientOnly, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <s-page heading="Testing!">
      <ClientOnly>
        <s-button variant="primary" slot="primary-action">
          Primary Action!
        </s-button>
      </ClientOnly>

      <s-section heading="About">
        <s-paragraph>This is a tanstack-start shopify app template.</s-paragraph>
      </s-section>
    </s-page>
  )
}
