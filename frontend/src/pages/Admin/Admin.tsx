import { useState } from 'react'
import { motion } from 'framer-motion'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { adminAPI } from '../../services/api'
import { Shield, Plus, Trash2, Edit3, Users, Star, BarChart2, Search, ToggleLeft, ToggleRight } from 'lucide-react'
import toast from 'react-hot-toast'

const FAMILIES = ['Woody', 'Floral', 'Oriental', 'Fresh', 'Aromatic', 'Citrus', 'Fougère', 'Chypre', 'Gourmand', 'Aquatic']

const defaultPerfumeForm = {
  name: '', brand: '', description: '', olfactoryFamily: 'Woody', gender: 'unisex',
  topNotes: '', middleNotes: '', baseNotes: '', price: '', longevity: 'moderate',
  sillage: 'moderate', isFeatured: false, isTrending: false,
}

const Admin = () => {
  const [tab, setTab] = useState<'perfumes' | 'users' | 'stats'>('stats')
  const [showAddModal, setShowAddModal] = useState(false)
  const [form, setForm] = useState(defaultPerfumeForm)
  const [userSearch, setUserSearch] = useState('')
  const queryClient = useQueryClient()

  const { data: stats } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: () => adminAPI.getStats().then(r => r.data.data),
  })

  const { data: perfumesData } = useQuery({
    queryKey: ['admin-perfumes'],
    queryFn: () => fetch('/api/perfumes?limit=50').then(r => r.json()),
    enabled: tab === 'perfumes',
  })

  const { data: usersData } = useQuery({
    queryKey: ['admin-users', userSearch],
    queryFn: () => adminAPI.getUsers({ search: userSearch, limit: 30 }).then(r => r.data),
    enabled: tab === 'users',
  })

  const createMutation = useMutation({
    mutationFn: (data: any) => adminAPI.createPerfume(data),
    onSuccess: () => { toast.success('Perfume created!'); setShowAddModal(false); setForm(defaultPerfumeForm) },
    onError: () => toast.error('Failed to create perfume'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminAPI.deletePerfume(id),
    onSuccess: () => { toast.success('Perfume removed'); queryClient.invalidateQueries({ queryKey: ['admin-perfumes'] }) },
  })

  const toggleUserMutation = useMutation({
    mutationFn: (id: string) => adminAPI.toggleUser(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin-users'] }) },
  })

  const handleCreate = () => {
    const payload = {
      ...form,
      topNotes: form.topNotes.split(',').map(n => n.trim()).filter(Boolean),
      middleNotes: form.middleNotes.split(',').map(n => n.trim()).filter(Boolean),
      baseNotes: form.baseNotes.split(',').map(n => n.trim()).filter(Boolean),
      price: Number(form.price),
    }
    createMutation.mutate(payload)
  }

  const tabs = [
    { id: 'stats' as const, label: 'Overview', icon: BarChart2 },
    { id: 'perfumes' as const, label: 'Perfumes', icon: Star },
    { id: 'users' as const, label: 'Users', icon: Users },
  ]

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="page-container">
        {/* Header */}
        <motion.div className="mb-8 flex items-center justify-between" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-apple-blue shadow-[0_0_10px_rgba(10,132,255,0.4)] flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-silver">Admin Panel</h1>
              <p className="text-silver-dim text-xs">Full system control</p>
            </div>
          </div>
          {tab === 'perfumes' && (
            <button onClick={() => setShowAddModal(true)} className="btn-primary text-sm flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Perfume
            </button>
          )}
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 glass p-1.5 rounded-2xl max-w-sm">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${tab === id ? 'bg-apple-blue shadow-[0_0_10px_rgba(10,132,255,0.4)] text-white' : 'text-silver-muted hover:text-silver'}`}>
              <Icon className="w-3.5 h-3.5" /> {label}
            </button>
          ))}
        </div>

        {/* Stats Tab */}
        {tab === 'stats' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total Perfumes', value: stats?.overview?.totalPerfumes, icon: Star },
              { label: 'Total Users', value: stats?.overview?.totalUsers, icon: Users },
              { label: 'Recommendations', value: stats?.overview?.totalRecommendations, icon: BarChart2 },
              { label: 'Reviews', value: stats?.overview?.totalReviews, icon: Star },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="glass-card p-5">
                <div className="w-9 h-9 rounded-xl bg-apple-blue shadow-[0_0_10px_rgba(10,132,255,0.4)] flex items-center justify-center mb-3">
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="text-3xl font-black text-gold-gradient mb-1">{value?.toLocaleString() || '—'}</div>
                <div className="text-silver text-sm">{label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Perfumes Tab */}
        {tab === 'perfumes' && (
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-glass-border">
                  <tr>
                    {['Name', 'Brand', 'Family', 'Price', 'Rating', 'Actions'].map(h => (
                      <th key={h} className="text-left text-silver-dim text-xs uppercase tracking-wider px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-glass-border">
                  {perfumesData?.data?.map((p: any) => (
                    <tr key={p._id} className="hover:bg-glass-light transition-colors">
                      <td className="px-4 py-3 text-silver text-sm font-medium">{p.name}</td>
                      <td className="px-4 py-3 text-silver-dim text-sm">{p.brand}</td>
                      <td className="px-4 py-3"><span className="tag-glass text-xs">{p.olfactoryFamily}</span></td>
                      <td className="px-4 py-3 text-gold text-sm">₹{p.price?.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3 text-silver text-sm">⭐ {p.rating?.toFixed(1)}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => deleteMutation.mutate(p._id)} className="text-red-400 hover:text-red-300 transition-colors p-1">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {tab === 'users' && (
          <div>
            <div className="relative mb-4 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver-dim" />
              <input className="input-glass pl-10" placeholder="Search users..." value={userSearch} onChange={e => setUserSearch(e.target.value)} />
            </div>
            <div className="glass-card overflow-hidden">
              <div className="divide-y divide-glass-border">
                {usersData?.data?.map((u: any) => (
                  <div key={u._id} className="flex items-center gap-4 px-5 py-4">
                    <div className="w-9 h-9 rounded-full bg-apple-blue shadow-[0_0_10px_rgba(10,132,255,0.4)] flex items-center justify-center text-white font-bold text-sm">
                      {u.name?.[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-silver text-sm font-medium truncate">{u.name}</div>
                      <div className="text-silver-dim text-xs truncate">{u.email}</div>
                    </div>
                    <span className={`tag text-xs ${u.role === 'admin' ? '' : 'tag-glass'}`}>{u.role}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${u.isActive ? 'text-green-400 bg-green-900/20' : 'text-red-400 bg-red-900/20'}`}>
                      {u.isActive ? 'Active' : 'Inactive'}
                    </span>
                    <button onClick={() => toggleUserMutation.mutate(u._id)} className="text-silver-muted hover:text-gold transition-colors">
                      {u.isActive ? <ToggleRight className="w-5 h-5 text-green-400" /> : <ToggleLeft className="w-5 h-5" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Add Perfume Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={() => setShowAddModal(false)} />
            <motion.div className="relative glass rounded-3xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <h2 className="text-xl font-black text-silver mb-6">Add New Perfume</h2>
              <div className="space-y-4">
                {[
                  { key: 'name', label: 'Name', type: 'text' },
                  { key: 'brand', label: 'Brand', type: 'text' },
                  { key: 'price', label: 'Price (₹)', type: 'number' },
                  { key: 'description', label: 'Description', type: 'text' },
                  { key: 'topNotes', label: 'Top Notes (comma separated)', type: 'text' },
                  { key: 'middleNotes', label: 'Heart Notes (comma separated)', type: 'text' },
                  { key: 'baseNotes', label: 'Base Notes (comma separated)', type: 'text' },
                ].map(({ key, label, type }) => (
                  <div key={key}>
                    <label className="text-silver-dim text-xs uppercase tracking-wider mb-1 block">{label}</label>
                    <input type={type} className="input-glass" value={(form as any)[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
                  </div>
                ))}
                <div>
                  <label className="text-silver-dim text-xs uppercase tracking-wider mb-1 block">Family</label>
                  <select className="input-glass bg-transparent" value={form.olfactoryFamily} onChange={e => setForm(p => ({ ...p, olfactoryFamily: e.target.value }))}>
                    {FAMILIES.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setShowAddModal(false)} className="btn-glass flex-1">Cancel</button>
                  <button onClick={handleCreate} disabled={createMutation.isPending} className="btn-primary flex-1">
                    {createMutation.isPending ? 'Creating...' : 'Create Perfume'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Admin
