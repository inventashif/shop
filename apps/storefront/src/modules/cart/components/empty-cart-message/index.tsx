import InteractiveLink from "@modules/common/components/interactive-link"

const EmptyCartMessage = () => {
  return (
    <div className="flex min-h-[48vh] flex-col items-center justify-center rounded-lg border border-rule bg-white px-5 py-12 text-center" data-testid="empty-cart-message">
      <p className="eyebrow mb-3">Your cart</p>
      <h1 className="display-title">Your cart is empty.</h1>
      <p className="my-4 text-ui-fg-subtle">Find something for your everyday collection.</p>
      <InteractiveLink href="/store">Explore products</InteractiveLink>
    </div>
  )
}

export default EmptyCartMessage
