import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import CompanyLogo from './ui/CompanyLogo'
import StatusBadge from './ui/StatusBadge'
import Button from './ui/Button'
import { formatDate, formatSalary } from '../utils/formatters'

export default function ApplicationTable({ applications, onDelete, onToggleBookmark }) {
  const navigate = useNavigate()

  return (
    <div className="bg-white rounded-2xl border border-surface-100 shadow-card overflow-hidden">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface-100 bg-surface-50">
              <th className="px-5 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">Company</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">Role</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider hidden md:table-cell">Location</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider hidden lg:table-cell">Salary</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider hidden md:table-cell">Applied</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">Status</th>
              <th className="px-5 py-3 text-right text-xs font-semibold text-surface-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-50">
            {applications.map((app, i) => (
              <motion.tr
                key={app.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="hover:bg-surface-50 transition-colors group"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <CompanyLogo domain={app.domain} company={app.company} size="sm" />
                    <span className="font-medium text-surface-900">{app.company}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-surface-700">{app.role}</td>
                <td className="px-5 py-4 text-surface-500 hidden md:table-cell">{app.location}</td>
                <td className="px-5 py-4 text-surface-500 hidden lg:table-cell">{formatSalary(app.salary)}</td>
                <td className="px-5 py-4 text-surface-500 hidden md:table-cell">{formatDate(app.appliedDate)}</td>
                <td className="px-5 py-4"><StatusBadge status={app.status} /></td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onToggleBookmark(app.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        app.bookmarked ? 'text-amber-500' : 'text-surface-300 hover:text-amber-400 opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <svg width="14" height="14" fill={app.bookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                      </svg>
                    </button>
                    <Button variant="ghost" size="sm" onClick={() => navigate(`/applications/${app.id}`)}>
                      <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                      </svg>
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => onDelete(app.id)}>
                      <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                      </svg>
                    </Button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}