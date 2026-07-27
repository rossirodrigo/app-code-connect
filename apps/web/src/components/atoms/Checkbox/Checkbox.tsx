import type { InputHTMLAttributes } from 'react'
import { useId } from 'react'

type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
}

export function Checkbox({ label, id, className, ...rest }: CheckboxProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={className ?? 'flex items-start gap-2'}>
      <span className="flex size-6 shrink-0 items-center justify-center rounded border-2 border-cinza-medio p-1">
        <input
          id={inputId}
          type="checkbox"
          className="size-4 accent-verde-destaque"
          {...rest}
        />
      </span>
      <label htmlFor={inputId} className="whitespace-nowrap text-[15px] text-cinza-medio">
        {label}
      </label>
    </div>
  )
}
