import { useState } from 'react'
import { motion } from 'framer-motion'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { userAPI, authAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import { User, Star, Heart, History, Sparkles, Edit3, Save } from 'lucide-react'
import toast from 'react-hot-toast'

const Profile = () => {
  const { user, updateUser } = useAuth()
  const queryClient = useQueryClient()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: user?.name || '', bio: '' })

  const mutation = useMutation({
    mutationFn: (data: any) => userAPI.updateProfile(data),
    onSuccess: ({ data }) => {
      updateUser(data.data)
      setEditing(false)
      toast.success('Profile updated!')
    },
    onError: () => toast.error('Update failed'),
  })

  const profileItems = [
    { icon: Heart, label: 'Favorite Notes', value: user?.favoriteNotes?.join(', ') || 'Not set' },
    { icon: Sparkles, label: 'Preferred Family', value: user?.favoriteFamilies?.join(', ') || 'Not set' },
    { icon: User, label: 'Gender Preference', value: user?.genderPreference || 'Any' },
    { icon: Star, label: 'Budget Preference', value: user?.budgetPreference?.replace(/_/g, ' ') || 'Any' },
  ]

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="page-container max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

          {/* Profile Header */}
          <div className="glass-card p-8 mb-6 text-center">
            <div className="w-24 h-24 rounded-full bg-apple-blue shadow-[0_0_10px_rgba(10,132,255,0.4)] flex items-center justify-center mx-auto mb-4 shadow-gold">
              <span className="text-white text-4xl font-black">{user?.name?.[0]?.toUpperCase()}</span>
            </div>

            {editing ? (
              <div className="space-y-4 mt-4">
                <input className="input-glass text-center" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Your name" />
                <div className="flex gap-3">
                  <button onClick={() => setEditing(false)} className="btn-glass flex-1">Cancel</button>
                  <button onClick={() => mutation.mutate(form)} disabled={mutation.isPending} className="btn-primary flex-1">
                    <Save className="w-4 h-4 inline mr-1.5" /> Save
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h1 className="text-2xl font-black text-silver mb-1">{user?.name}</h1>
                <p className="text-silver-dim text-sm mb-1">{user?.email}</p>
                <span className={`tag ${user?.role === 'admin' ? '!bg-gold/20 !text-gold' : ''}`}>{user?.role}</span>
                <div className="mt-4">
                  <button onClick={() => setEditing(true)} className="btn-glass text-sm flex items-center gap-2 mx-auto">
                    <Edit3 className="w-3.5 h-3.5" /> Edit Profile
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Preferences */}
          <div className="glass-card p-6 space-y-4">
            <h2 className="text-silver font-semibold text-lg mb-4">Scent Profile</h2>
            {profileItems.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 py-3 border-b border-glass-border last:border-0">
                <div className="w-8 h-8 rounded-lg bg-glass-medium flex items-center justify-center">
                  <Icon className="w-4 h-4 text-gold" />
                </div>
                <div className="flex-1">
                  <div className="text-silver-dim text-xs uppercase tracking-wider">{label}</div>
                  <div className="text-silver text-sm font-medium capitalize mt-0.5">{value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Nav */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            <a href="/favorites" className="glass-card p-5 flex items-center gap-3 hover:border-gold/30 transition-all">
              <Heart className="w-5 h-5 text-gold" />
              <div>
                <div className="text-silver font-semibold text-sm">Favorites</div>
                <div className="text-silver-dim text-xs">Saved fragrances</div>
              </div>
            </a>
            <a href="/history" className="glass-card p-5 flex items-center gap-3 hover:border-gold/30 transition-all">
              <History className="w-5 h-5 text-gold" />
              <div>
                <div className="text-silver font-semibold text-sm">History</div>
                <div className="text-silver-dim text-xs">Past recommendations</div>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Profile
