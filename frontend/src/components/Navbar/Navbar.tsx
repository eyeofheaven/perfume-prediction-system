import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, History, User, Sparkles, Menu, X, LayoutDashboard, Shield, Droplets } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const navLinks = [
  { path: '/discover', label: 'Discover' },
  { path: '/wizard', label: 'Recommend' },
  { path: '/india', label: '🇮🇳 India' },
  { path: '/compare', label: 'Compare' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const location = useLocation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'mx-4 mt-3 rounded-2xl glass'
            : 'bg-transparent border-b border-transparent'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-apple-blue flex items-center justify-center shadow-[0_0_10px_rgba(10,132,255,0.4)] group-hover:shadow-[0_0_20px_rgba(10,132,255,0.6)] transition-shadow duration-300">
                <Droplets className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">
                <span className="text-white">PRS</span>
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    location.pathname === path
                      ? 'text-apple-blue'
                      : 'text-silver-muted hover:text-silver'
                  }`}
                >
                  {location.pathname === path && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-xl"
                      style={{ background: 'rgba(10,132,255,0.1)', border: '1px solid rgba(10,132,255,0.2)' }}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2">
              {isAuthenticated ? (
                <>
                  <Link to="/favorites" className="p-2 rounded-xl text-silver-muted hover:text-apple-blue hover:bg-glass-light transition-all duration-200" title="Favorites">
                    <Heart className="w-5 h-5" />
                  </Link>
                  <Link to="/history" className="p-2 rounded-xl text-silver-muted hover:text-apple-blue hover:bg-glass-light transition-all duration-200" title="History">
                    <History className="w-5 h-5" />
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" className="p-2 rounded-xl text-silver-muted hover:text-apple-blue hover:bg-glass-light transition-all duration-200" title="Admin">
                      <Shield className="w-5 h-5" />
                    </Link>
                  )}
                  <div className="relative group">
                    <Link to="/profile" className="flex items-center gap-2 glass px-3 py-1.5 rounded-xl hover:border-glass-border-bright transition-all duration-200">
                      <div className="w-6 h-6 rounded-full bg-apple-blue flex items-center justify-center">
                        <span className="text-white text-xs font-bold">{user?.name?.[0]?.toUpperCase()}</span>
                      </div>
                      <span className="text-sm text-silver font-medium max-w-[80px] truncate">{user?.name}</span>
                    </Link>
                  </div>
                  <button onClick={logout} className="btn-glass text-sm px-4 py-2">
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-glass text-sm">Sign In</Link>
                  <Link to="/register" className="btn-primary text-sm">Get Started</Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-xl glass"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5 text-apple-blue" /> : <Menu className="w-5 h-5 text-silver" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={() => setMobileOpen(false)} />
            <motion.div
              className="absolute top-20 left-4 right-4 glass rounded-2xl p-6 flex flex-col gap-2"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: 'spring', bounce: 0.3 }}
            >
              {navLinks.map(({ path, label }) => (
                <Link key={path} to={path}
                  className={`px-4 py-3 rounded-xl font-medium text-center transition-all ${location.pathname === path ? 'bg-apple-blue/10 text-apple-blue border border-apple-blue/30' : 'text-silver-muted hover:text-silver hover:bg-glass-light'}`}
                >{label}</Link>
              ))}

              <div className="h-px bg-glass-border my-2" />

              {isAuthenticated ? (
                <>
                  <Link to="/favorites" className="flex items-center gap-3 px-4 py-3 rounded-xl text-silver-muted hover:text-silver hover:bg-glass-light"><Heart className="w-4 h-4" /> Favorites</Link>
                  <Link to="/history" className="flex items-center gap-3 px-4 py-3 rounded-xl text-silver-muted hover:text-silver hover:bg-glass-light"><History className="w-4 h-4" /> History</Link>
                  <Link to="/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl text-silver-muted hover:text-silver hover:bg-glass-light"><User className="w-4 h-4" /> Profile</Link>
                  {isAdmin && <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl text-apple-blue hover:bg-apple-blue/10"><Shield className="w-4 h-4" /> Admin Panel</Link>}
                  <button onClick={logout} className="mt-2 w-full py-3 rounded-xl text-center text-red-400 hover:bg-red-500/10 transition-colors">Sign Out</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-glass text-center">Sign In</Link>
                  <Link to="/register" className="btn-primary text-center">Get Started</Link>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
