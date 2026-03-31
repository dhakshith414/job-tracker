import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApplications } from '../hooks/useApplications'
import StatCard from '../components/ui/StatCard'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'
import CompanyLogo from '../components/ui/CompanyLogo'
import StatusBadge from '../components/ui/StatusBadge'
import EmptyState from '../components/ui/EmptyState'
import { formatDate, formatSalary } from '../utils/formatters'

export default function Dashboard() {
  const navigate = useNavigate()
  const { stats, allApplications, bookmarked } = useApplications()
  const recent = [...allApplications].sort((a, b) => b.appliedDate > a.appliedDate ? 1 : -1).slice(0, 5)

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome back — you have ${stats.total} applications tracked`}
        action={
          <Button onClick={() => navigate('/applications/new')}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New Application
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Applied" value={stats.total} color="blue" icon={<TotalIcon />} />
        <StatCard label="Interviewing" value={stats.interviewing} color="amber" icon={<InterviewIcon />} />
        <StatCard label="Offers" value={stats.offers} color="emerald" icon={<OfferIcon />} />
        <StatCard label="Rejected" value={stats.rejected} color="rose" icon={<RejectIcon />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold text-surface-800">Recent Applications</h2>
            <button onClick={() => navigate('/applications')} className="text-xs text-brand-600 hover:text-brand-700 font-medium">View all →</button>
          </div>
          {recent.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="bg-white rounded-2xl border border-surface-100 shadow-card divide-y divide-surface-50">
              {recent.map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => navigate(`/applications/${app.id}`)}
                  className="flex items-center gap-3 px-4 py-3.5 hover:bg-surface-50 cursor-pointer transition-colors"
                >
                  <CompanyLogo domain={app.domain} company={app.company} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-surface-900 text-sm truncate">{app.role}</p>
                    <p className="text-xs text-surface-500 truncate">{app.company} · {app.location}</p>
                  </div>
                  <div className="hidden sm:flex flex-col items-end gap-1">
                    <StatusBadge status={app.status} />
                    <span className="text-xs text-surface-400">{formatDate(app.appliedDate)}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold text-surface-800">Bookmarked</h2>
            <span className="text-xs bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full font-medium">{bookmarked.length}</span>
          </div>
          {bookmarked.length === 0 ? (
            <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-8 text-center">
              <div className="text-surface-300 mb-2">
                <svg width="32" height="32" className="mx-auto" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              </div>
              <p className="text-sm text-surface-400">No bookmarks yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {bookmarked.map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => navigate(`/applications/${app.id}`)}
                  className="bg-white rounded-xl border border-amber-100 p-4 cursor-pointer hover:shadow-elevated hover:border-amber-200 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <CompanyLogo domain={app.domain} company={app.company} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-surface-900 text-sm truncate">{app.company}</p>
                      <p className="text-xs text-surface-500 truncate">{app.role}</p>
                    </div>
                    <svg width="13" height="13" fill="currentColor" className="text-amber-400 shrink-0" viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                  </div>
                  {app.salary && (
                    <p className="text-xs text-surface-400 mt-2 ml-1">{formatSalary(app.salary)} · {app.location}</p>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function TotalIcon() {
  return <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
}
function InterviewIcon() {
  return <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
}
function OfferIcon() {
  return <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
}
function RejectIcon() {
  return <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
}
