import { useState } from 'react'
import { getLogoUrl } from '../../services/api'

export default function CompanyLogo({ domain, company, size = 'md' }) {
  const [error, setError] = useState(false)
  const logoUrl = getLogoUrl(domain)
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-base' }
  const initials = company ? company.slice(0, 2).toUpperCase() : '?'

  if (!domain || error) {
    return (
      <div className={`${sizes[size]} rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-display font-bold shrink-0`}>
        {initials}
      </div>
    )
  }

  return (
    <div className={`${sizes[size]} rounded-xl bg-white border border-surface-100 flex items-center justify-center overflow-hidden shrink-0 shadow-card`}>
      <img
        src={logoUrl}
        alt={company}
        className="w-full h-full object-contain p-1"
        onError={() => setError(true)}
      />
    </div>
  )
}