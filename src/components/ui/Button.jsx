import { motion } from 'framer-motion'

export default function Button({ children, variant = 'primary', size = 'md', onClick, type = 'button', disabled, className = '' }) {
  const base = 'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-brand-600 hover:bg-brand-700 text-white focus:ring-brand-500 shadow-sm',
    secondary: 'bg-surface-100 hover:bg-surface-200 text-surface-700 focus:ring-surface-300',
    ghost: 'bg-transparent hover:bg-surface-100 text-surface-600 focus:ring-surface-300',
    danger: 'bg-rose-50 hover:bg-rose-100 text-rose-600 focus:ring-rose-400',
    outline: 'bg-white border border-surface-200 hover:bg-surface-50 text-surface-700 focus:ring-surface-300 shadow-card',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </motion.button>
  )
}