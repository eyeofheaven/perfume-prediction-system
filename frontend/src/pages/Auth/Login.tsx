import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { Eye, EyeOff, Droplets } from 'lucide-react'
import toast from 'react-hot-toast'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) { toast.error('Please fill all fields'); return }
    setLoading(true)
    try {
      await login(email, password)
      toast.success('Welcome back!')
      navigate('/')
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Login failed')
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
          <h1 className="text-3xl font-black text-silver">Welcome back</h1>
          <p className="text-silver-dim mt-2">Sign in to your account</p>
        </div>

        <div className="glass-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-silver-dim text-xs uppercase tracking-wider mb-2 block">Email</label>
              <input id="email-input" type="email" className="input-glass" placeholder="you@example.com"
                value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
            </div>
            <div>
              <label className="text-silver-dim text-xs uppercase tracking-wider mb-2 block">Password</label>
              <div className="relative">
                <input id="password-input" type={showPassword ? 'text' : 'password'} className="input-glass pr-11"
                  placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-silver-dim hover:text-silver transition-colors">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} id="login-button" className="btn-primary w-full py-3.5 disabled:opacity-50">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-silver-dim text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="text-gold hover:text-gold-light transition-colors font-medium">Create one</Link>
            </p>
          </div>

          {/* Demo credentials */}
          <div className="mt-4 glass rounded-xl p-3 text-center">
            <p className="text-silver-dim text-xs">Demo: <span className="text-gold">admin@pps.com</span> / <span className="text-gold">admin123</span></p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Login
