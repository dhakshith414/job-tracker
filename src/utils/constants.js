export const STATUS_OPTIONS = ['Applied', 'Interviewing', 'Offer', 'Rejected']

export const PLATFORM_OPTIONS = [
  'LinkedIn',
  'Indeed',
  'Company Website',
  'Referral',
  'AngelList',
  'Glassdoor',
  'Naukri',
  'Other',
]

export const STATUS_COLORS = {
  Applied:      { bg: 'bg-blue-50',    text: 'text-blue-700',    border: 'border-blue-200',    dot: 'bg-blue-500'    },
  Interviewing: { bg: 'bg-amber-50',   text: 'text-amber-700',   border: 'border-amber-200',   dot: 'bg-amber-500'   },
  Offer:        { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-500' },
  Rejected:     { bg: 'bg-rose-50',    text: 'text-rose-700',    border: 'border-rose-200',    dot: 'bg-rose-500'    },
}

export const STATUS_HEX = {
  Applied:      '#3b82f6',
  Interviewing: '#f59e0b',
  Offer:        '#10b981',
  Rejected:     '#f43f5e',
}