import { STATUS_OPTIONS, PLATFORM_OPTIONS } from '../utils/constants'

export default function SearchAndFilter({ search, onSearch, filters, onFilter, sort, onSort }) {
  return (
    <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-4 space-y-3">
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search company or role..."
          value={search}
          onChange={e => onSearch(e.target.value)}
          className="w-full bg-surface-50 border border-surface-200 rounded-xl pl-9 pr-4 py-2.5 text-sm text-surface-900 placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
        />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <FilterSelect
          value={filters.status}
          onChange={v => onFilter({ ...filters, status: v })}
          placeholder="All Status"
          options={STATUS_OPTIONS}
        />
        <FilterSelect
          value={filters.platform}
          onChange={v => onFilter({ ...filters, platform: v })}
          placeholder="All Platforms"
          options={PLATFORM_OPTIONS}
        />
        <input
          type="text"
          placeholder="Filter by location"
          value={filters.location}
          onChange={e => onFilter({ ...filters, location: e.target.value })}
          className="bg-surface-50 border border-surface-200 rounded-xl px-3 py-2 text-xs text-surface-700 placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
        />
        <SortSelect value={`${sort.field}:${sort.direction}`} onChange={onSort} />
      </div>
    </div>
  )
}

function FilterSelect({ value, onChange, placeholder, options }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full appearance-none bg-surface-50 border border-surface-200 rounded-xl px-3 pr-7 py-2 text-xs text-surface-700 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
      >
        <option value="">{placeholder}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-surface-400">
        <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </div>
  )
}

function SortSelect({ value, onChange }) {
  const options = [
    { label: 'Date ↓', value: 'appliedDate:desc' },
    { label: 'Date ↑', value: 'appliedDate:asc' },
    { label: 'Salary ↓', value: 'salary:desc' },
    { label: 'Salary ↑', value: 'salary:asc' },
    { label: 'Company A–Z', value: 'company:asc' },
    { label: 'Company Z–A', value: 'company:desc' },
  ]
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => {
          const [field, direction] = e.target.value.split(':')
          onChange({ field, direction })
        }}
        className="w-full appearance-none bg-surface-50 border border-surface-200 rounded-xl px-3 pr-7 py-2 text-xs text-surface-700 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-surface-400">
        <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </div>
  )
}