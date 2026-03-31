import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApplications } from '../hooks/useApplications'
import ApplicationForm from '../components/ApplicationForm'
import PageHeader from '../components/ui/PageHeader'

export default function NewApplication() {
  const navigate = useNavigate()
  const { addApplication } = useApplications()

  const handleSubmit = (data) => {
    addApplication(data)
    navigate('/applications')
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <PageHeader title="New Application" subtitle="Track a new job application" />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-surface-100 shadow-card p-6"
      >
        <ApplicationForm onSubmit={handleSubmit} onCancel={() => navigate('/applications')} />
      </motion.div>
    </div>
  )
}