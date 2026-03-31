import { motion } from 'framer-motion'
import { STATUS_COLORS } from '../utils/constants'

const TABS = [
  { label: 'Applied', status: 'Applied' },
  { label: 'Interviewing', status: 'Interviewing' },
  { label: 'Offer', status: 'Offer' },
  { label: 'Rejected', status: 'Rejected' },
]

export default function PipelineTabs({ active, onChange, counts }) {
  return (
    <div className="flex gap-1.5 bg-surface-100 p-1 rounded-xl overflow-x-auto scrollbar-thin">
      <button
        onClick={() => onChange('')}
        className={`relative px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
          active === '' ? 'bg-white text-surface-900 shadow-card' : 'text-surface-500 hover:text-surface-700'
        }`}
      >
        All
        <span className="ml-1.5 text-xs text-surface-400">{counts?.all ?? 0}</span>
      </button>
      {TABS.map(tab => {
        const colors = STATUS_COLORS[tab.status]
        const isActive = active === tab.status
        return (
          <button
            key={tab.status}
            onClick={() => onChange(tab.status)}
            className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              isActive ? 'bg-white text-surface-900 shadow-card' : 'text-surface-500 hover:text-surface-700'
            }`}
          >
            {isActive && (
              <motion.span layoutId="tab-dot" className={`w-2 h-2 rounded-full ${colors.dot}`} />
            )}
            {tab.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${isActive ? `${colors.bg} ${colors.text}` : 'text-surface-400'}`}>
              {counts?.[tab.status] ?? 0}
            </span>
          </button>
        )
      })}
    </div>
  )
}