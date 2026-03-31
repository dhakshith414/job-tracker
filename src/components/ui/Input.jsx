import { forwardRef } from 'react'

const Input = forwardRef(function Input({ label, error, icon, className = '', ...props }, ref) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-surface-700">{label}</label>}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">{icon}</div>
        )}
        <input
          ref={ref}
          className={`w-full bg-white border rounded-xl px-3.5 py-2.5 text-sm text-surface-900 placeholder-surface-400 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent ${
            error ? 'border-rose-400 bg-rose-50' : 'border-surface-200 hover:border-surface-300'
          } ${icon ? 'pl-9' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-rose-600">{error}</p>}
    </div>
  )
})

export default Input