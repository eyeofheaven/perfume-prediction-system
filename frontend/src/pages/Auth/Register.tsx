import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { Eye, EyeOff, Droplets } from 'lucide-react'
import toast from 'react-hot-toast'
import CustomSelect from '../../components/CustomSelect/CustomSelect'

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', genderPreference: 'any', budgetPreference: 'any' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.password) { toast.error('Please fill all required fields'); return }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return }
    setLoading(true)
    try {
      await register(form)
      toast.success('Welcome to PPS!')
      navigate('/')
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-10 page-container">
      <motion.div className="w-full max-w-md" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-apple-blue shadow-[0_0_20px_rgba(10,132,255,0.4)] flex items-center justify-center mx-auto mb-4 shadow-gold">
            <Droplets className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black text-silver">Create your account</h1>
          <p className="text-silver-dim mt-2">Start your fragrance journey</p>
        </div>

        <div className="glass-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-silver-dim text-xs uppercase tracking-wider mb-2 block">Full Name</label>
              <input id="name-input" type="text" className="input-glass" placeholder="Your name"
                value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
            </div>
            <div>
              <label className="text-silver-dim text-xs uppercase tracking-wider mb-2 block">Email</label>
              <input id="register-email" type="email" className="input-glass" placeholder="you@example.com"
                value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
            </div>
            <div>
              <label className="text-silver-dim text-xs uppercase tracking-wider mb-2 block">Password</label>
              <div className="relative">
                <input id="register-password" type={showPassword ? 'text' : 'password'} className="input-glass pr-11"
                  placeholder="Min. 6 characters" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-silver-dim hover:text-silver">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-silver-dim text-xs uppercase tracking-wider mb-2 block">Gender Pref.</label>
                <CustomSelect
                  id="gender-pref-select"
                  value={form.genderPreference}
                  onChange={v => setForm(p => ({ ...p, genderPreference: v }))}
                  options={[
                    { value: 'any', label: 'Any' },
                    { value: 'masculine', label: 'Masculine' },
                    { value: 'feminine', label: 'Feminine' },
                    { value: 'unisex', label: 'Unisex' },
                  ]}
                />
              </div>
              <div>
                <label className="text-silver-dim text-xs uppercase tracking-wider mb-2 block">Budget Pref.</label>
                <CustomSelect
                  id="budget-pref-select"
                  value={form.budgetPreference}
                  onChange={v => setForm(p => ({ ...p, budgetPreference: v }))}
                  options={[
                    { value: 'any', label: 'Any' },
                    { value: 'under_1000', label: 'Under ₹1K' },
                    { value: '1000_3000', label: '₹1K – ₹3K' },
                    { value: '3000_5000', label: '₹3K – ₹5K' },
                    { value: '5000_plus', label: '₹5K+' },
                  ]}
                />
              </div>
            </div>

            <button type="submit" disabled={loading} id="register-button" className="btn-primary w-full py-3.5 disabled:opacity-50">
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-silver-dim text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-gold hover:text-gold-light transition-colors font-medium">Sign in</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Register
