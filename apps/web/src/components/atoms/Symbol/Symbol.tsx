type SymbolProps = {
  className?: string
}

/**
 * Decorative corner "chain-link" symbol, composited from two overlapping
 * halves per the Figma design (`imgGroup`/`imgGroup1` insets).
 */
export function Symbol({ className }: SymbolProps) {
  return (
    <div
      className={
        className ?? 'pointer-events-none absolute size-40 overflow-clip opacity-30'
      }
      aria-hidden="true"
    >
      <div className="absolute inset-[25.85%_44.09%_0_0]">
        <img src="/images/symbol-top.svg" alt="" className="block size-full" />
      </div>
      <div className="absolute inset-[0_0.02%_25.85%_44.09%]">
        <img src="/images/symbol-bottom.svg" alt="" className="block size-full" />
      </div>
    </div>
  )
}
