import { motion, AnimatePresence } from 'framer-motion'
import Button from './Button'

export default function ConfirmDialog({ open, title, description, onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-surface-900/50 backdrop-blur-sm"
            onClick={onCancel}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="relative bg-white rounded-2xl shadow-deep p-6 w-full max-w-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center mb-4 mx-auto">
              <svg width="22" height="22" fill="none" stroke="#f43f5e" strokeWidth="2" viewBox="0 0 24 24">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                <path d="M10 11v6"/><path d="M14 11v6"/>
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
              </svg>
            </div>
            <h3 className="font-display font-semibold text-surface-900 text-center mb-1">{title}</h3>
            <p className="text-sm text-surface-500 text-center mb-6">{description}</p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={onCancel}>Cancel</Button>
              <Button variant="danger" className="flex-1 !bg-rose-500 !text-white hover:!bg-rose-600" onClick={onConfirm}>Delete</Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}