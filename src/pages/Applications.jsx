import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import SearchAndFilter from '../components/SearchAndFilter'
import PipelineTabs from '../components/PipelineTabs'
import ApplicationCard from '../components/ApplicationCard'
import ApplicationTable from '../components/ApplicationTable'

export default function Applications() {
  const navigate = useNavigate()
  const {
    applications,
    allApplications,
    search, setSearch,
    filters, setFilters,
    sort, setSort,
    deleteApplication,
    toggleBookmark,
  } = useApplications()

  const [viewMode, setViewMode] = useState('grid')
  const [activeTab, setActiveTab] = useState('')
  const [deleteId, setDeleteId] = useState(null)

  const countByStatus = (status) => allApplications.filter(a => a.status === status).length
  const counts = {
    all: allApplications.length,
    Applied: countByStatus('Applied'),
    Interviewing: countByStatus('Interviewing'),
    Offer: countByStatus('Offer'),
    Rejected: countByStatus('Rejected'),
  }

  const tabFiltered = activeTab ? applications.filter(a => a.status === activeTab) : applications

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    if (tab) setFilters({ ...filters, status: '' })
  }

  const handleDelete = (id) => setDeleteId(id)
  const confirmDelete = () => {
    deleteApplication(deleteId)
    setDeleteId(null)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <PageHeader
        title="Applications"
        subtitle={`${tabFiltered.length} application${tabFiltered.length !== 1 ? 's' : ''} found`}
        action={
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-surface-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-card text-surface-800' : 'text-surface-400 hover:text-surface-600'}`}
              >
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'table' ? 'bg-white shadow-card text-surface-800' : 'text-surface-400 hover:text-surface-600'}`}
              >
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
              </button>
            </div>
            <Button onClick={() => navigate('/applications/new')}>
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Add
            </Button>
          </div>
        }
      />

      <div className="space-y-4">
        <SearchAndFilter
          search={search}
          onSearch={setSearch}
          filters={filters}
          onFilter={setFilters}
          sort={sort}
          onSort={setSort}
        />
        <PipelineTabs active={activeTab} onChange={handleTabChange} counts={counts} />

        {tabFiltered.length === 0 ? (
          <EmptyState
            title="No applications found"
            description="Try adjusting your search or filters, or add a new application."
          />
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {tabFiltered.map((app, i) => (
              <ApplicationCard
                key={app.id}
                app={app}
                index={i}
                onDelete={handleDelete}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        ) : (
          <ApplicationTable
            applications={tabFiltered}
            onDelete={handleDelete}
            onToggleBookmark={toggleBookmark}
          />
        )}
      </div>

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Application"
        description="Are you sure you want to delete this application? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
