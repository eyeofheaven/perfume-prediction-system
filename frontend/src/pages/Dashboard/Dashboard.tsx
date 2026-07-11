import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { adminAPI } from '../../services/api'
import { Users, Star, Droplets, TrendingUp, BarChart2 } from 'lucide-react'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const COLORS = ['#D6B370', '#E4C78B', '#B8965A', '#F2DEB0', '#9A7340', '#C4A87A', '#6B5230', '#E8D4A0']

const StatCard = ({ icon: Icon, label, value, sub }: any) => (
  <motion.div className="glass-card p-6" whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300 }}>
    <div className="flex items-start justify-between mb-4">
      <div className="w-10 h-10 rounded-xl bg-apple-blue shadow-[0_0_10px_rgba(10,132,255,0.4)] flex items-center justify-center">
        <Icon className="w-5 h-5 text-white" />
      </div>
    </div>
    <div className="text-4xl font-black text-gold-gradient mb-1">{value}</div>
    <div className="text-silver font-semibold text-sm">{label}</div>
    {sub && <div className="text-silver-dim text-xs mt-0.5">{sub}</div>}
  </motion.div>
)

const Dashboard = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => adminAPI.getStats().then(r => r.data.data),
  })

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 page-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="skeleton h-36 rounded-2xl" />)}
        </div>
      </div>
    )
  }

  const familyChartData = data?.familyStats?.map((f: any) => ({ name: f._id, count: f.count })) || []

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="page-container">
        <motion.div className="mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-black text-silver mb-2">
            Analytics <span className="text-gold-gradient">Dashboard</span>
          </h1>
          <p className="text-silver-dim">Platform insights and performance metrics</p>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard icon={Star} label="Total Perfumes" value={data?.overview?.totalPerfumes?.toLocaleString()} sub="In the database" />
          <StatCard icon={Users} label="Total Users" value={data?.overview?.totalUsers?.toLocaleString()} sub="Registered accounts" />
          <StatCard icon={Droplets} label="Recommendations" value={data?.overview?.totalRecommendations?.toLocaleString()} sub="All time" />
          <StatCard icon={TrendingUp} label="This Week" value={data?.recentRecs?.toLocaleString()} sub="Recent recommendations" />
        </div>

        {/* Charts Row */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">

          {/* Family Distribution Bar Chart */}
          <div className="glass-card p-6">
            <h3 className="text-silver font-semibold mb-6">Fragrances by Family</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={familyChartData}>
                <XAxis dataKey="name" tick={{ fill: '#8A8A8A', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#8A8A8A', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#111113', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#F8F8F8' }}
                  cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                />
                <Bar dataKey="count" fill="#D6B370" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="glass-card p-6">
            <h3 className="text-silver font-semibold mb-6">Family Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={familyChartData} cx="50%" cy="50%" outerRadius={80} dataKey="count" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}>
                  {familyChartData.map((_: any, i: number) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#111113', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#F8F8F8' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Perfumes Table */}
        <div className="glass-card p-6 mb-6">
          <h3 className="text-silver font-semibold mb-4">Most Viewed Fragrances</h3>
          <div className="divide-y divide-glass-border">
            {data?.topPerfumes?.map((p: any, i: number) => (
              <div key={p._id} className="flex items-center gap-4 py-3">
                <span className="text-gold font-bold text-sm w-6">#{i + 1}</span>
                <div className="flex-1">
                  <div className="text-silver text-sm font-medium">{p.name}</div>
                  <div className="text-silver-dim text-xs">{p.brand}</div>
                </div>
                <div className="text-silver-dim text-sm">{p.viewCount?.toLocaleString()} views</div>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                  <span className="text-silver text-sm">{p.rating?.toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Users */}
        <div className="glass-card p-6">
          <h3 className="text-silver font-semibold mb-4">Recent Users</h3>
          <div className="divide-y divide-glass-border">
            {data?.recentUsers?.map((u: any) => (
              <div key={u._id} className="flex items-center gap-3 py-3">
                <div className="w-8 h-8 rounded-full bg-apple-blue shadow-[0_0_10px_rgba(10,132,255,0.4)] flex items-center justify-center text-white text-sm font-bold">
                  {u.name?.[0]}
                </div>
                <div className="flex-1">
                  <div className="text-silver text-sm font-medium">{u.name}</div>
                  <div className="text-silver-dim text-xs">{u.email}</div>
                </div>
                <span className="tag-glass text-xs">{u.role}</span>
                <span className="text-silver-dim text-xs">{new Date(u.createdAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
