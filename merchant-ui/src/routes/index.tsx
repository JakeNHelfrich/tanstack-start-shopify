import { ClientOnly, createFileRoute } from '@tanstack/react-router'
import { createServerFn, useServerFn } from '@tanstack/react-start'

const serverFunc = createServerFn().handler(({ data }) => {
  console.log("This is a server function!", (data as any)!.context as string);
});

export const Route = createFileRoute('/')({
  component: App,
  loader: () => {
    serverFunc({ data: { context: "foo" } });
  }
})

function App() {
  const foo = useServerFn(serverFunc)({ data: "Foo" });

  return (
    <s-page heading="Testing!">
      <ClientOnly>
        <s-button variant="primary" slot="primary-action">
          Primary Action!
        </s-button>
      </ClientOnly>

      <s-section heading="About">
        <s-paragraph>This is a tanstack-start shopify app.</s-paragraph>
      </s-section>
    </s-page>
  )
}
