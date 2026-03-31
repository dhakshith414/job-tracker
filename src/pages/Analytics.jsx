import { useMemo } from 'react'
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from 'recharts'
import { motion } from 'framer-motion'
import { useApplications } from '../hooks/useApplications'
import PageHeader from '../components/ui/PageHeader'
import StatCard from '../components/ui/StatCard'
import { getMonthYear } from '../utils/formatters'
import { STATUS_HEX } from '../utils/constants'

export default function Analytics() {
  const { stats, allApplications } = useApplications()

  const pieData = useMemo(() => [
    { name: 'Applied', value: stats.applied },
    { name: 'Interviewing', value: stats.interviewing },
    { name: 'Offer', value: stats.offers },
    { name: 'Rejected', value: stats.rejected },
  ].filter(d => d.value > 0), [stats])

  const monthlyData = useMemo(() => {
    const map = {}
    allApplications.forEach(app => {
      const month = getMonthYear(app.appliedDate)
      if (!month) return
      if (!map[month]) map[month] = { month, Applied: 0, Interviewing: 0, Offer: 0, Rejected: 0, total: 0 }
      map[month][app.status] = (map[month][app.status] || 0) + 1
      map[month].total++
    })
    return Object.values(map).sort((a, b) => {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      const [aM, aY] = a.month.split(' ')
      const [bM, bY] = b.month.split(' ')
      if (aY !== bY) return Number(aY) - Number(bY)
      return months.indexOf(aM) - months.indexOf(bM)
    })
  }, [allApplications])

  const platformData = useMemo(() => {
    const map = {}
    allApplications.forEach(app => {
      map[app.platform] = (map[app.platform] || 0) + 1
    })
    return Object.entries(map).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value)
  }, [allApplications])

  const successRate = stats.total > 0 ? Math.round((stats.offers / stats.total) * 100) : 0
  const interviewRate = stats.total > 0 ? Math.round(((stats.interviewing + stats.offers) / stats.total) * 100) : 0

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <PageHeader title="Analytics" subtitle="Track your job search performance" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Applied" value={stats.total} color="blue" icon={<TotalIcon />} />
        <StatCard label="Interview Rate" value={`${interviewRate}%`} color="amber" icon={<RateIcon />} />
        <StatCard label="Offer Rate" value={`${successRate}%`} color="emerald" icon={<OfferIcon />} />
        <StatCard label="Active Leads" value={stats.applied + stats.interviewing} color="violet" icon={<ActiveIcon />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-surface-100 shadow-card p-6"
        >
          <h2 className="font-display font-semibold text-surface-800 mb-1">Status Breakdown</h2>
          <p className="text-xs text-surface-400 mb-5">Distribution of all applications</p>
          {pieData.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-surface-400 text-sm">No data yet</div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                    {pieData.map(entry => (
                      <Cell key={entry.name} fill={STATUS_HEX[entry.name]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '10px', color: '#f8fafc', fontSize: '12px' }}
                    itemStyle={{ color: '#94a3b8' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {pieData.map(d => (
                  <div key={d.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: STATUS_HEX[d.name] }} />
                      <span className="text-surface-600">{d.name}</span>
                    </div>
                    <span className="font-semibold text-surface-900">{d.value}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="lg:col-span-2 bg-white rounded-2xl border border-surface-100 shadow-card p-6"
        >
          <h2 className="font-display font-semibold text-surface-800 mb-1">Monthly Activity</h2>
          <p className="text-xs text-surface-400 mb-5">Applications per month by status</p>
          {monthlyData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-surface-400 text-sm">No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={monthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '10px', color: '#f8fafc', fontSize: '12px' }}
                  itemStyle={{ color: '#94a3b8' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '12px' }} />
                <Bar dataKey="Applied" fill={STATUS_HEX.Applied} radius={[3, 3, 0, 0]} maxBarSize={24} />
                <Bar dataKey="Interviewing" fill={STATUS_HEX.Interviewing} radius={[3, 3, 0, 0]} maxBarSize={24} />
                <Bar dataKey="Offer" fill={STATUS_HEX.Offer} radius={[3, 3, 0, 0]} maxBarSize={24} />
                <Bar dataKey="Rejected" fill={STATUS_HEX.Rejected} radius={[3, 3, 0, 0]} maxBarSize={24} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-surface-100 shadow-card p-6"
      >
        <h2 className="font-display font-semibold text-surface-800 mb-1">Applications by Platform</h2>
        <p className="text-xs text-surface-400 mb-5">Where you're finding opportunities</p>
        {platformData.length === 0 ? (
          <div className="h-32 flex items-center justify-center text-surface-400 text-sm">No data yet</div>
        ) : (
          <div className="space-y-3">
            {platformData.map(p => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="text-sm text-surface-600 w-32 shrink-0">{p.name}</span>
                <div className="flex-1 bg-surface-100 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(p.value / stats.total) * 100}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="h-full bg-brand-500 rounded-full"
                  />
                </div>
                <span className="text-sm font-semibold text-surface-900 w-6 text-right">{p.value}</span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}

function TotalIcon() {
  return <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
}
function RateIcon() {
  return <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
}
function OfferIcon() {
  return <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
}
function ActiveIcon() {
  return <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
}
