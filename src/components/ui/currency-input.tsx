import { IMaskInput } from 'react-imask'

export function CurrencyInput({
  value,
  onChange,
  onBlur,
  id,
  name
}: {
  value: string
  onChange: (event: { target: { name: string; value: string } }) => void
  onBlur: () => void
  id: string
  name: string
}) {
  return (
    <IMaskInput
      unmask="typed"
      mask="R$ num"
      blocks={{
        num: {
          mask: Number,
          thousandsSeparator: '.',
          radix: ',',
          mapToRadix: ['.'],
          scale: 2
        }
      }}
      onBlur={onBlur}
      value={value}
      onAccept={(val) => onChange({ target: { name, value: val } })}
      id={id}
      name={name}
      className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
      placeholder="R$ 0,00"
    />
  )
}
