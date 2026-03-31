import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import CompanyLogo from './ui/CompanyLogo'
import StatusBadge from './ui/StatusBadge'
import Button from './ui/Button'
import { formatDate, formatSalary } from '../utils/formatters'

export default function ApplicationCard({ app, onDelete, onToggleBookmark, index = 0 }) {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="bg-white rounded-2xl border border-surface-100 p-5 shadow-card hover:shadow-elevated hover:border-surface-200 transition-all group"
    >
      <div className="flex items-start gap-3 mb-4">
        <CompanyLogo domain={app.domain} company={app.company} size="md" />
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-surface-900 text-sm leading-tight truncate">{app.role}</h3>
          <p className="text-sm text-surface-500 truncate">{app.company}</p>
        </div>
        <button
          onClick={() => onToggleBookmark(app.id)}
          className={`p-1.5 rounded-lg transition-colors shrink-0 ${
            app.bookmarked ? 'text-amber-500 bg-amber-50' : 'text-surface-300 hover:text-amber-400 hover:bg-amber-50'
          }`}
        >
          <svg width="15" height="15" fill={app.bookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-xs text-surface-500">
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          {app.location}
        </div>
        {app.salary && (
          <div className="flex items-center gap-2 text-xs text-surface-500">
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
            {formatSalary(app.salary)} / yr
          </div>
        )}
        <div className="flex items-center gap-2 text-xs text-surface-500">
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          Applied {formatDate(app.appliedDate)}
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-surface-50">
        <StatusBadge status={app.status} />
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button variant="ghost" size="sm" onClick={() => navigate(`/applications/${app.id}`)}>
            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Edit
          </Button>
          <Button variant="danger" size="sm" onClick={() => onDelete(app.id)}>
            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            </svg>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}