import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApplicationContext } from '../context/ApplicationContext'
import ApplicationForm from '../components/ApplicationForm'
import CompanyLogo from '../components/ui/CompanyLogo'
import StatusBadge from '../components/ui/StatusBadge'
import Button from '../components/ui/Button'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import { formatDate, formatSalary } from '../utils/formatters'

export default function ApplicationDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { applications, updateApplication, deleteApplication, toggleBookmark } = useApplicationContext()
  const app = applications.find(a => a.id === id)
  const [editing, setEditing] = useState(false)
  const [showDelete, setShowDelete] = useState(false)

  if (!app) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-64">
        <p className="text-surface-500 mb-4">Application not found.</p>
        <Button onClick={() => navigate('/applications')} variant="outline">← Back to Applications</Button>
      </div>
    )
  }

  const handleUpdate = (data) => {
    updateApplication({ ...data, id: app.id })
    setEditing(false)
  }

  const handleDelete = () => {
    deleteApplication(app.id)
    navigate('/applications')
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <button
        onClick={() => navigate('/applications')}
        className="flex items-center gap-1.5 text-sm text-surface-500 hover:text-surface-800 mb-5 transition-colors"
      >
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
        Back to Applications
      </button>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
        <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-6">
          <div className="flex items-start gap-4">
            <CompanyLogo domain={app.domain} company={app.company} size="lg" />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <h1 className="font-display font-bold text-xl text-surface-900 leading-tight">{app.role}</h1>
                  <p className="text-surface-500 mt-0.5">{app.company}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleBookmark(app.id)}
                    className={`p-2 rounded-xl border transition-all ${
                      app.bookmarked
                        ? 'bg-amber-50 border-amber-200 text-amber-500'
                        : 'bg-surface-50 border-surface-200 text-surface-400 hover:text-amber-400'
                    }`}
                  >
                    <svg width="15" height="15" fill={app.bookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                    </svg>
                  </button>
                  <Button variant="outline" size="sm" onClick={() => setEditing(!editing)}>
                    {editing ? 'Cancel' : 'Edit'}
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => setShowDelete(true)}>Delete</Button>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                <StatusBadge status={app.status} />
                <InfoChip icon="📍">{app.location}</InfoChip>
                {app.salary && <InfoChip icon="💰">{formatSalary(app.salary)} / yr</InfoChip>}
                <InfoChip icon="🔗">{app.platform}</InfoChip>
              </div>
            </div>
          </div>
        </div>

        {!editing && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InfoCard label="Applied Date" value={formatDate(app.appliedDate)} />
            <InfoCard label="Interview Date" value={app.interviewDate ? formatDate(app.interviewDate) : 'Not scheduled'} />
            {app.notes && (
              <div className="sm:col-span-2 bg-white rounded-2xl border border-surface-100 shadow-card p-5">
                <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2">Notes</p>
                <p className="text-sm text-surface-700 leading-relaxed">{app.notes}</p>
              </div>
            )}
          </div>
        )}

        {editing && (
          <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-6">
            <h2 className="font-display font-semibold text-surface-800 mb-5">Edit Application</h2>
            <ApplicationForm
              defaultValues={app}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(false)}
              isEdit
            />
          </div>
        )}
      </motion.div>

      <ConfirmDialog
        open={showDelete}
        title="Delete Application"
        description="This will permanently delete this application record."
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </div>
  )
}

function InfoChip({ icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-surface-600 bg-surface-50 border border-surface-100 px-2.5 py-1 rounded-full">
      <span>{icon}</span>{children}
    </span>
  )
}

function InfoCard({ label, value }) {
  return (
    <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5">
      <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-sm font-medium text-surface-900">{value}</p>
    </div>
  )
}