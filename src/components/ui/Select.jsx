import { forwardRef } from 'react'

const Select = forwardRef(function Select({ label, error, options = [], placeholder, className = '', ...props }, ref) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-surface-700">{label}</label>}
      <div className="relative">
        <select
          ref={ref}
          className={`w-full appearance-none bg-white border rounded-xl px-3.5 py-2.5 text-sm text-surface-900 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent pr-9 ${
            error ? 'border-rose-400 bg-rose-50' : 'border-surface-200 hover:border-surface-300'
          } ${className}`}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-surface-400">
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </div>
      {error && <p className="text-xs text-rose-600">{error}</p>}
    </div>
  )
})

export default Select