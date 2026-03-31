import { format, parseISO, isValid } from 'date-fns'

export const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  try {
    const d = parseISO(dateStr)
    return isValid(d) ? format(d, 'MMM d, yyyy') : '—'
  } catch {
    return '—'
  }
}

export const formatSalary = (salary) => {
  if (!salary) return '—'
  const num = Number(salary)
  if (isNaN(num)) return '—'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(num)
}

export const getMonthYear = (dateStr) => {
  if (!dateStr) return null
  try {
    const d = parseISO(dateStr)
    return isValid(d) ? format(d, 'MMM yyyy') : null
  } catch {
    return null
  }
}