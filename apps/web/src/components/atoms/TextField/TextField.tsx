import type { InputHTMLAttributes } from 'react'
import { useId } from 'react'

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
}

export function TextField({ label, id, className, ...rest }: TextFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={className ?? 'flex w-full flex-col items-start gap-2'}>
      <label htmlFor={inputId} className="text-lg text-offwhite">
        {label}
      </label>
      <div className="w-full rounded bg-cinza-medio px-4 py-2">
        <input
          id={inputId}
          className="w-full bg-transparent text-[15px] text-cinza-escuro outline-none placeholder:text-cinza-escuro/70"
          {...rest}
        />
      </div>
    </div>
  )
}
