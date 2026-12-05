interface QuantityStepperProps {
  quantity: number
  onDecrease: () => void
  onIncrease: () => void
}

/** Controle de quantidade (+/−) usado no carrinho e na página do produto. */
export default function QuantityStepper({ quantity, onDecrease, onIncrease }: QuantityStepperProps) {
  return (
    <div className="inline-flex items-center rounded-full border border-neutral-300">
      <button
        type="button"
        onClick={onDecrease}
        aria-label="Diminuir quantidade"
        className="px-3 py-1.5 text-neutral-600 transition-colors hover:text-neutral-900"
      >
        -
      </button>
      <span className="min-w-8 text-center text-sm font-medium" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        aria-label="Aumentar quantidade"
        className="px-3 py-1.5 text-neutral-600 transition-colors hover:text-neutral-900"
      >
        +
      </button>
    </div>
  )
}
