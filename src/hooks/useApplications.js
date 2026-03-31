import { useState, useMemo } from 'react'
import { useApplicationContext } from '../context/ApplicationContext'
import { useDebounce } from './useDebounce'

export function useApplications() {
  const { applications, addApplication, updateApplication, deleteApplication, toggleBookmark } = useApplicationContext()

  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState({ status: '', platform: '', location: '' })
  const [sort, setSort] = useState({ field: 'appliedDate', direction: 'desc' })

  const debouncedSearch = useDebounce(search, 300)

  const filtered = useMemo(() => {
    let result = [...applications]

    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase()
      result = result.filter(a =>
        a.company.toLowerCase().includes(q) || a.role.toLowerCase().includes(q)
      )
    }

    if (filters.status) result = result.filter(a => a.status === filters.status)
    if (filters.platform) result = result.filter(a => a.platform === filters.platform)
    if (filters.location) result = result.filter(a =>
      a.location.toLowerCase().includes(filters.location.toLowerCase())
    )

    result.sort((a, b) => {
      let valA = a[sort.field] ?? ''
      let valB = b[sort.field] ?? ''
      if (sort.field === 'salary') {
        valA = Number(valA) || 0
        valB = Number(valB) || 0
      }
      if (valA < valB) return sort.direction === 'asc' ? -1 : 1
      if (valA > valB) return sort.direction === 'asc' ? 1 : -1
      return 0
    })

    return result
  }, [applications, debouncedSearch, filters, sort])

  const byStatus = (status) => applications.filter(a => a.status === status)
  const bookmarked = applications.filter(a => a.bookmarked)

  const stats = useMemo(() => ({
    total: applications.length,
    applied: applications.filter(a => a.status === 'Applied').length,
    interviewing: applications.filter(a => a.status === 'Interviewing').length,
    offers: applications.filter(a => a.status === 'Offer').length,
    rejected: applications.filter(a => a.status === 'Rejected').length,
  }), [applications])

  return {
    applications: filtered,
    allApplications: applications,
    search, setSearch,
    filters, setFilters,
    sort, setSort,
    byStatus,
    bookmarked,
    stats,
    addApplication,
    updateApplication,
    deleteApplication,
    toggleBookmark,
  }
}