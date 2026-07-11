# Full Source Code

## frontend\src\components\CustomSelect\CustomSelect.tsx

```
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'

interface Option {
  value: string
  label: string
}

interface CustomSelectProps {
  value: string
  onChange: (value: string) => void
  options: Option[]
  placeholder?: string
  id?: string
  className?: string
}

const CustomSelect = ({ value, onChange, options, placeholder = 'Selectâ€¦', id, className = '' }: CustomSelectProps) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const selected = options.find(o => o.value === value)

  return (
    <div ref={ref} className={`relative ${className}`} id={id}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className={`
          w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl text-sm font-medium
          border transition-all duration-200 text-left
          ${open
            ? 'border-gold/50 bg-gold/5 shadow-[0_0_16px_rgba(214,179,112,0.1)]'
            : 'glass hover:border-white/20'}
        `}
      >
        <span className={selected ? 'text-silver' : 'text-silver-dim'}>
          {selected ? selected.label : placeholder}
        </span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="w-4 h-4 text-silver-dim shrink-0" />
        </motion.div>
      </button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 right-0 mt-2 z-[300]"
            style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.08)' }}
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: 'rgba(14,14,16,0.97)', backdropFilter: 'blur(32px)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              {options.map((opt, i) => (
                <button
                  key={opt.value}
                  type="button"
                  onMouseDown={() => { onChange(opt.value); setOpen(false) }}
                  className={`
                    w-full flex items-center justify-between px-4 py-3 text-sm text-left
                    transition-colors duration-150
                    ${i < options.length - 1 ? 'border-b border-white/[0.05]' : ''}
                    ${opt.value === value
                      ? 'text-gold bg-gold/8'
                      : 'text-silver-dim hover:text-silver hover:bg-white/[0.04]'}
                  `}
                >
                  {opt.label}
                  {opt.value === value && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                      <Check className="w-3.5 h-3.5 text-gold" />
                    </motion.div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default CustomSelect

```

## frontend\src\components\Footer\Footer.tsx

```
import { Link } from 'react-router-dom'
import { Droplets, Heart, Github, Twitter, Instagram } from 'lucide-react'

const Footer = () => (
  <footer className="border-t border-glass-border mt-20">
    <div className="page-container py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Brand */}
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-apple-blue flex items-center justify-center shadow-[0_0_10px_rgba(10,132,255,0.4)]">
              <Droplets className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">Perfume Prediction System</span>
          </Link>
          <p className="text-silver-dim text-sm leading-relaxed max-w-xs">
            AI-powered fragrance discovery platform. Find your signature scent using our intelligent hybrid recommendation engine.
          </p>
          <div className="flex items-center gap-3 mt-6">
            {[Twitter, Instagram, Github].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 glass rounded-xl flex items-center justify-center text-silver-muted hover:text-apple-blue hover:border-apple-blue/30 transition-all duration-200">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-silver font-semibold text-sm mb-4 tracking-wide">Explore</h4>
          <ul className="space-y-3">
            {[
              { label: 'Discover Perfumes', to: '/discover' },
              { label: 'Get Recommendations', to: '/wizard' },
              { label: 'Compare Fragrances', to: '/compare' },
              { label: 'My Favorites', to: '/favorites' },
              { label: 'History', to: '/history' },
            ].map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className="text-silver-dim text-sm hover:text-apple-blue transition-colors duration-200">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Families */}
        <div>
          <h4 className="text-silver font-semibold text-sm mb-4 tracking-wide">Fragrance Families</h4>
          <div className="flex flex-wrap gap-2">
            {['Woody', 'Floral', 'Oriental', 'Fresh', 'Aromatic', 'Citrus', 'Gourmand', 'Aquatic'].map((f) => (
              <span key={f} className="tag-glass">{f}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-glass-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-silver-dim text-xs">
          Â© 2024 Perfume Prediction System. Built for B.Tech Minor Project.
        </p>
        <div className="flex items-center gap-1 text-silver-dim text-xs">
          <span>Made with</span>
          <Heart className="w-3 h-3 text-apple-blue fill-apple-blue" />
          <span>using React + FastAPI + MongoDB</span>
        </div>
      </div>
    </div>
  </footer>
)

export default Footer

```

## frontend\src\components\Navbar\Navbar.tsx

```
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, History, User, Sparkles, Menu, X, LayoutDashboard, Shield, Droplets } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const navLinks = [
  { path: '/discover', label: 'Discover' },
  { path: '/wizard', label: 'Recommend' },
  { path: '/india', label: 'ðŸ‡®ðŸ‡³ India' },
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

```

## frontend\src\components\PerfumeCard\PerfumeCard.tsx

```
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, Heart, GitCompare, Eye, Droplets } from 'lucide-react'
import { useState, useEffect } from 'react'
import { userAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

interface PerfumeCardProps {
  perfume: any
  matchPercent?: number
  sharedNotes?: string[]
  reasoning?: string
  rank?: number
  onCompare?: (id: string) => void
  compareSelected?: boolean
  hideImages?: boolean
}

const familyColors: Record<string, string> = {
  Woody:    'bg-amber-900/30 text-amber-400 border-amber-700/30',
  Floral:   'bg-pink-900/30 text-pink-400 border-pink-700/30',
  Oriental: 'bg-orange-900/30 text-orange-400 border-orange-700/30',
  Fresh:    'bg-teal-900/30 text-teal-400 border-teal-700/30',
  Aromatic: 'bg-green-900/30 text-green-400 border-green-700/30',
  Citrus:   'bg-yellow-900/30 text-yellow-400 border-yellow-700/30',
  Gourmand: 'bg-red-900/30 text-red-400 border-red-700/30',
  Aquatic:  'bg-blue-900/30 text-blue-400 border-blue-700/30',
  Chypre:   'bg-emerald-900/30 text-emerald-400 border-emerald-700/30',
  'FougÃ¨re':'bg-lime-900/30 text-lime-400 border-lime-700/30',
}

const PerfumeCard = ({
  perfume, matchPercent, sharedNotes, reasoning, rank, onCompare, compareSelected, hideImages = true
}: PerfumeCardProps) => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [isFav, setIsFav] = useState(false)
  const [favLoading, setFavLoading] = useState(false)

  // Check real favorite status on mount â€” staggered to avoid rate limiting
  useEffect(() => {
    if (!isAuthenticated || !perfume?._id) return
    const delay = Math.floor(Math.random() * 800) // spread requests over 800ms
    const timer = setTimeout(() => {
      userAPI.checkFavorite(perfume._id)
        .then(({ data }) => setIsFav(data.isFavorite))
        .catch(() => {}) // silently fail â€” non-critical
    }, delay)
    return () => clearTimeout(timer)
  }, [isAuthenticated, perfume?._id])

  const handleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!isAuthenticated) { toast.error('Sign in to save favorites'); return }
    setFavLoading(true)
    try {
      const { data } = await userAPI.toggleFavorite(perfume._id)
      setIsFav(data.isFavorite)
      toast.success(data.isFavorite ? 'Added to favorites' : 'Removed from favorites')
    } catch {
      toast.error('Failed to update favorites')
    } finally {
      setFavLoading(false)
    }
  }

  const familyClass = familyColors[perfume.olfactoryFamily] || 'bg-glass-light text-silver border-glass-border'
  const allNotes = [...(perfume.topNotes || []), ...(perfume.middleNotes || [])].slice(0, 3)

  return (
    <motion.div
      className={`glass-card overflow-hidden group relative flex flex-col h-full cursor-pointer ${compareSelected ? 'border-apple-blue' : ''}`}
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      onClick={() => navigate(`/perfume/${perfume._id}`)}
    >
      {/* â”€â”€ Image  (fixed 200 px) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {!hideImages && (
        <div className="relative h-[200px] shrink-0 overflow-hidden bg-gradient-card">
          <img
            src={perfume.imageUrl || 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&h=500&fit=crop&q=80'}
            onError={e => { (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=500&fit=crop&q=80' }}
            alt={perfume.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          {/* Family badge */}
          <div className={`absolute bottom-3 left-3 text-xs px-2.5 py-0.5 rounded-full font-medium border ${familyClass}`}>
            {perfume.olfactoryFamily}
          </div>

          {/* Rank badge */}
          {rank && (
            <div className="absolute top-3 left-3 z-10 w-7 h-7 rounded-full bg-white flex items-center justify-center">
              <span className="text-black text-xs font-bold">#{rank}</span>
            </div>
          )}

          {/* Match / Fav button */}
          {matchPercent !== undefined ? (
            <div className="absolute top-3 right-3 z-10 glass px-2.5 py-1 rounded-full border border-apple-blue/30 bg-apple-blue/10">
              <span className="text-apple-blue text-xs font-semibold">{matchPercent}%</span>
            </div>
          ) : (
            <button
              onClick={(e) => { e.stopPropagation(); handleFavorite(e); }}
              disabled={favLoading}
              className={`absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center transition-all hover:scale-110 ${isFav ? 'text-apple-red' : 'text-silver-muted hover:text-apple-red'}`}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>
      )}

      {/* â”€â”€ Content (flex-1 so it fills remaining space) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="p-4 flex flex-col flex-1">

        {/* Brand + Name + Rating  (fixed 2-line block) */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <p className="text-silver-dim text-[10px] font-semibold uppercase tracking-wider truncate">{perfume.brand}</p>
            <h3 className="text-silver font-bold text-[15px] leading-snug mt-0.5 truncate">{perfume.name}</h3>
          </div>
          <div className="flex items-center gap-1 shrink-0 pt-0.5">
            <Star className="w-3.5 h-3.5 text-apple-yellow fill-apple-yellow" />
            <span className="text-silver text-sm font-medium">{perfume.rating?.toFixed(1) || 'â€”'}</span>
          </div>
        </div>

        {/* Notes (single line, never wrap) â€” fixed 28 px row */}
        <div className="flex items-center gap-1 h-7 overflow-hidden mb-2">
          <Droplets className="w-3 h-3 text-silver-dim shrink-0" />
          <div className="flex gap-1 overflow-hidden flex-nowrap">
            {allNotes.map((note: string) => (
              <span
                key={note}
                className={`text-[11px] px-2 py-0.5 rounded-full border shrink-0 whitespace-nowrap ${
                  sharedNotes?.includes(note)
                    ? 'bg-apple-blue/15 text-apple-blue border-apple-blue/30'
                    : 'bg-glass-light text-silver-dim border-glass-border'
                }`}
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        {/* Reasoning â€” fixed 2-line clamp, takes flex space */}
        <div className="h-8 mb-2 overflow-hidden">
          {reasoning ? (
            <p className="text-silver-dim text-[11px] leading-relaxed line-clamp-2">{reasoning}</p>
          ) : null}
        </div>

        {/* Spacer to push bottom content down */}
        <div className="flex-1" />

        {/* Price + tags â€” fixed row */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-white font-bold text-sm">â‚¹{perfume.price?.toLocaleString('en-IN')}</span>
          <div className="flex gap-1.5 overflow-hidden">
            {perfume.longevity && (
              <span className="tag-glass capitalize text-[10px] whitespace-nowrap">
                {perfume.longevity.replace(/_/g, ' ')}
              </span>
            )}
            {perfume.sillage && (
              <span className="tag-glass capitalize text-[10px] whitespace-nowrap">
                {perfume.sillage}
              </span>
            )}
            {hideImages && (
               <span className={`px-2 py-1 rounded border text-[10px] ${familyClass}`}>
                 {perfume.olfactoryFamily}
               </span>
            )}
          </div>
        </div>

        {/* Actions â€” always at bottom */}
        <div className="flex gap-2">
          <Link
            to={`/perfume/${perfume._id}`}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-medium transition-all glass hover:border-glass-border-bright hover:text-silver text-silver-muted"
          >
            <Eye className="w-3.5 h-3.5" /> View
          </Link>

          {onCompare && (
            <button
              onClick={(e) => { e.stopPropagation(); onCompare(perfume._id); }}
              className={`flex items-center justify-center px-3 py-2 rounded-xl text-sm transition-all ${
                compareSelected ? 'bg-apple-blue/20 text-apple-blue border border-apple-blue/40' : 'glass text-silver-muted hover:text-apple-blue'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={(e) => { e.stopPropagation(); handleFavorite(e); }}
            disabled={favLoading}
            className={`flex items-center justify-center px-3 py-2 rounded-xl text-sm transition-all ${
              isFav ? 'bg-apple-red/15 text-apple-red border border-apple-red/30' : 'glass text-silver-muted hover:text-apple-red'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default PerfumeCard

```

## frontend\src\components\PriceComparison\PriceComparison.tsx

```
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, TrendingDown, AlertCircle, ShoppingBag, Store } from 'lucide-react'

// Known store configurations for styling
const STORE_STYLES: Record<string, { color: string, bgColor: string, badge?: string }> = {
  'Amazon India': { color: '#FF9900', bgColor: 'rgba(255, 153, 0, 0.1)', badge: 'Best Price' },
  'Amazon': { color: '#FF9900', bgColor: 'rgba(255, 153, 0, 0.1)', badge: 'Best Price' },
  'Tata CLiQ Luxury': { color: '#8B3FEC', bgColor: 'rgba(139, 63, 236, 0.1)', badge: '100% Authentic' },
  'Tata CLiQ': { color: '#8B3FEC', bgColor: 'rgba(139, 63, 236, 0.1)', badge: '100% Authentic' },
  'Sephora India': { color: '#E31C5F', bgColor: 'rgba(227, 28, 95, 0.1)', badge: 'Official Store' },
  'Sephora': { color: '#E31C5F', bgColor: 'rgba(227, 28, 95, 0.1)', badge: 'Official Store' },
  'Flipkart': { color: '#2874F0', bgColor: 'rgba(40, 116, 240, 0.1)', badge: 'Fast Delivery' },
  'Myntra': { color: '#FF3F6C', bgColor: 'rgba(255, 63, 108, 0.1)' },
  'Ulta Beauty': { color: '#F16922', bgColor: 'rgba(241, 105, 34, 0.1)' },
  'Notino': { color: '#1B1B1C', bgColor: 'rgba(255, 255, 255, 0.1)' },
  'Official Site': { color: '#0A84FF', bgColor: 'rgba(10, 132, 255, 0.1)', badge: 'Direct from Brand' },
  'Search Web': { color: '#4285F4', bgColor: 'rgba(66, 133, 244, 0.1)', badge: 'Web Search' },
}

const DEFAULT_STYLE = { color: '#D6B370', bgColor: 'rgba(214, 179, 112, 0.1)' }

interface Props {
  perfume: any
}

const PriceComparison = ({ perfume }: Props) => {
  const [showAll, setShowAll] = useState(false)

  // Filter function â€” remove Nykaa by name OR url
  const isNykaa = (l: any) =>
    l.storeName?.toLowerCase().includes('nykaa') ||
    l.url?.toLowerCase().includes('nykaa')

  // Use real purchase links from the database or generate fallbacks
  const links = perfume.purchaseLinks?.length > 0
    ? perfume.purchaseLinks.filter((l: any) => !isNykaa(l))
    : [
        {
          storeName: 'Amazon India',
          price: perfume.price ? Math.round(perfume.price * 0.92) : 0,
          url: `https://www.amazon.in/s?k=${encodeURIComponent(perfume.brand + ' ' + perfume.name + ' perfume')}`
        },
        {
          storeName: 'Flipkart',
          price: perfume.price ? Math.round(perfume.price * 0.95) : 0,
          url: `https://www.flipkart.com/search?q=${encodeURIComponent(perfume.brand + ' ' + perfume.name + ' perfume')}`
        },
        {
          storeName: 'Tata CLiQ Luxury',
          price: perfume.price ? Math.round(perfume.price * 0.98) : 0,
          url: `https://luxury.tatacliq.com/search/?searchCategory=all&text=${encodeURIComponent(perfume.brand + ' ' + perfume.name)}`
        },
        {
          storeName: 'Search Web',
          price: perfume.price || 0,
          url: `https://www.google.com/search?q=${encodeURIComponent(perfume.brand + ' ' + perfume.name + ' perfume buy online India')}`
        },
      ].filter((l: any) => l.price > 0)

  if (links.length === 0) return null

  // Sort by lowest price
  const sortedLinks = [...links].sort((a, b) => a.price - b.price)
  
  const bestPrice = sortedLinks[0].price
  const mrp = perfume.price
  const maxDiscountPercent = mrp && bestPrice < mrp ? Math.round((1 - bestPrice / mrp) * 100) : 0
  
  const displayed = showAll ? sortedLinks : sortedLinks.slice(0, 4)

  return (
    <div className="glass rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-gold" />
          <h3 className="text-silver font-bold text-lg">Available At</h3>
        </div>
        {maxDiscountPercent > 0 && (
          <div className="glass-gold px-3 py-1 rounded-full flex items-center gap-1.5">
            <TrendingDown className="w-3.5 h-3.5 text-gold" />
            <span className="text-gold text-xs font-semibold">
              Up to {maxDiscountPercent}% off MRP
            </span>
          </div>
        )}
      </div>

      {/* MRP row */}
      {mrp > 0 && (
        <div className="flex items-center justify-between px-4 py-2.5 mb-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <span className="text-silver-dim text-sm">MRP / Brand Price</span>
          <span className="text-silver text-sm font-semibold line-through">
            â‚¹{mrp.toLocaleString('en-IN')}
          </span>
        </div>
      )}

      {/* Store rows */}
      <div className="space-y-2.5">
        <AnimatePresence>
          {displayed.map((link, i) => {
            const style = STORE_STYLES[link.storeName] || DEFAULT_STYLE
            const saving = mrp > link.price ? mrp - link.price : 0
            
            return (
              <motion.a
                key={link.storeName + i}
                href={link.url?.startsWith('http') ? link.url : `https://${link.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-xl border border-white/[0.06] hover:border-white/[0.15] transition-all duration-200 group block"
                style={{ background: style.bgColor }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ scale: 1.01 }}
              >
                {/* Rank / Icon */}
                <div className="w-5 shrink-0 text-center flex items-center justify-center">
                  {i === 0 && sortedLinks.length > 1 ? (
                    <span className="text-gold font-bold text-sm">ðŸ†</span>
                  ) : (
                    <Store className="w-4 h-4 text-silver-dim" />
                  )}
                </div>

                {/* Store name */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm text-silver">{link.storeName}</span>
                    {style.badge && (
                      <span
                        className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
                        style={{ background: style.bgColor, color: style.color, border: `1px solid ${style.color}40` }}
                      >
                        {style.badge}
                      </span>
                    )}
                    {i === 0 && sortedLinks.length > 1 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-gold/20 text-gold border border-gold/30">
                        BEST DEAL
                      </span>
                    )}
                  </div>
                  {saving > 0 && (
                    <div className="text-green-400 text-[11px] mt-0.5">
                      You save â‚¹{saving.toLocaleString('en-IN')}
                    </div>
                  )}
                </div>

                {/* Price */}
                <div className="text-right shrink-0">
                  <div className="font-black text-silver" style={{ color: i === 0 && sortedLinks.length > 1 ? style.color : undefined }}>
                    â‚¹{link.price.toLocaleString('en-IN')}
                  </div>
                </div>

                {/* Arrow */}
                <ExternalLink className="w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: style.color }} />
              </motion.a>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Show more */}
      {sortedLinks.length > 4 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full mt-3 py-2 text-xs text-silver-dim hover:text-silver transition-colors text-center"
        >
          {showAll ? 'âˆ’ Show less' : `+ ${sortedLinks.length - 4} more stores`}
        </button>
      )}

      {/* Disclaimer */}
      <div className="mt-4 flex items-start gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
        <AlertCircle className="w-3.5 h-3.5 text-silver-dim shrink-0 mt-0.5" />
        <p className="text-silver-dim text-[11px] leading-relaxed">
          Prices are indicative estimates. Actual prices vary by store, sale, and availability. 
          Always verify before purchasing. We only link to <strong className="text-silver">trusted, verified retailers</strong>.
        </p>
      </div>
    </div>
  )
}

export default PriceComparison

```

## frontend\src\components\LoadingScreen.tsx

```
import { motion } from 'framer-motion'

const LoadingScreen = () => (
  <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
    <div className="flex flex-col items-center gap-6">
      <motion.div
        className="relative"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Animated logo mark */}
        <div className="w-16 h-16 relative">
          <div className="absolute inset-0 rounded-full border border-apple-blue/30 animate-pulse" />
          <div className="absolute inset-2 rounded-full border border-apple-blue/50 animate-spin-slow" />
          <div className="absolute inset-4 rounded-full bg-apple-blue shadow-[0_0_10px_rgba(10,132,255,0.4)] opacity-80" />
        </div>
      </motion.div>

      <motion.div
        className="flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <span className="text-apple-blue font-semibold tracking-[0.3em] text-sm uppercase">
          Perfume Prediction System
        </span>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-apple-blue/60"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  </div>
)

export default LoadingScreen

```

## frontend\src\context\AuthContext.tsx

```
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authAPI } from '../services/api'

interface User {
  id: string
  name: string
  email: string
  role: 'user' | 'admin'
  avatar: string
  genderPreference: string
  budgetPreference: string
  favoriteNotes: string[]
  favoriteFamilies: string[]
}

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isAdmin: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => void
  updateUser: (user: User) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(localStorage.getItem('pps_token'))
  const [isLoading, setIsLoading] = useState(true)

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('pps_token')
    localStorage.removeItem('pps_user')
  }, [])

  // Verify token on mount
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('pps_token')
      const storedUser = localStorage.getItem('pps_user')

      if (storedToken && storedUser) {
        try {
          setUser(JSON.parse(storedUser))  // set immediately from cache
          const { data } = await authAPI.getMe()
          setUser(data.user)
          localStorage.setItem('pps_user', JSON.stringify(data.user))
        } catch {
          // If getMe fails (e.g. rate limited or network), keep cached user
          // Only logout on 401
        }
      }
      setIsLoading(false)
    }
    initAuth()

    // Listen for global logout events (401 from interceptor)
    window.addEventListener('auth:logout', logout)
    return () => window.removeEventListener('auth:logout', logout)
  }, [logout])

  const login = async (email: string, password: string) => {
    const { data } = await authAPI.login({ email, password })
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem('pps_token', data.token)
    localStorage.setItem('pps_user', JSON.stringify(data.user))
  }

  const register = async (formData: any) => {
    const { data } = await authAPI.register(formData)
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem('pps_token', data.token)
    localStorage.setItem('pps_user', JSON.stringify(data.user))
  }

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser)
    localStorage.setItem('pps_user', JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider value={{
      user, token, isAuthenticated: !!user, isAdmin: user?.role === 'admin',
      isLoading, login, register, logout, updateUser,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

```

## frontend\src\pages\Admin\Admin.tsx

```
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { adminAPI } from '../../services/api'
import { Shield, Plus, Trash2, Edit3, Users, Star, BarChart2, Search, ToggleLeft, ToggleRight } from 'lucide-react'
import toast from 'react-hot-toast'

const FAMILIES = ['Woody', 'Floral', 'Oriental', 'Fresh', 'Aromatic', 'Citrus', 'FougÃ¨re', 'Chypre', 'Gourmand', 'Aquatic']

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
                <div className="text-3xl font-black text-gold-gradient mb-1">{value?.toLocaleString() || 'â€”'}</div>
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
                      <td className="px-4 py-3 text-gold text-sm">â‚¹{p.price?.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3 text-silver text-sm">â­ {p.rating?.toFixed(1)}</td>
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
                  { key: 'price', label: 'Price (â‚¹)', type: 'number' },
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

```

## frontend\src\pages\Auth\Login.tsx

```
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
                  placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" />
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

```

## frontend\src\pages\Auth\Register.tsx

```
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
                    { value: 'under_1000', label: 'Under â‚¹1K' },
                    { value: '1000_3000', label: 'â‚¹1K â€“ â‚¹3K' },
                    { value: '3000_5000', label: 'â‚¹3K â€“ â‚¹5K' },
                    { value: '5000_plus', label: 'â‚¹5K+' },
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

```

## frontend\src\pages\ComparePerfumes\ComparePerfumes.tsx

```
import { useState, useEffect, useRef } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, GitCompare, Search, X, Loader2, ExternalLink } from 'lucide-react'
import { perfumeAPI } from '../../services/api'

// â”€â”€ Reusable search + dropdown slot â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const PerfumeSlot = ({
  slot,
  label,
  ids,
  onSelect,
  perfume,
  sharedNotes,
}: {
  slot: 0 | 1
  label: string
  ids: [string, string]
  onSelect: (slot: 0 | 1, id: string, name: string) => void
  perfume?: any
  sharedNotes: string[]
}) => {
  const [query, setQuery] = useState(perfume ? `${perfume.name} â€” ${perfume.brand}` : '')
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Sync label when perfume loads
  useEffect(() => {
    if (perfume) setQuery(`${perfume.name} â€” ${perfume.brand}`)
  }, [perfume])

  const { data: results, isLoading } = useQuery({
    queryKey: ['compare-search', slot, query],
    queryFn: () =>
      perfumeAPI
        .getAll({ search: query.split('â€”')[0].trim(), limit: 8 })
        .then(r => r.data.data),
    enabled: open && query.length >= 2 && !ids[slot],
  })

  const handleInput = (v: string) => {
    setQuery(v)
    if (ids[slot]) onSelect(slot, '', '')  // clear selection when user types
    setOpen(true)
  }

  const pick = (p: any) => {
    onSelect(slot, p._id, `${p.name} â€” ${p.brand}`)
    setQuery(`${p.name} â€” ${p.brand}`)
    setOpen(false)
  }

  const clear = () => {
    setQuery('')
    onSelect(slot, '', '')
    setOpen(false)
  }

  return (
    <div className="glass rounded-3xl overflow-visible">
      {/* Search bar */}
      <div className="p-4 border-b border-white/[0.06]">
        <div ref={ref} className="relative">
          <div className="flex items-center gap-2 glass rounded-xl px-3 py-2.5 focus-within:border-gold/40 transition-colors border border-white/[0.08]">
            <Search className="w-4 h-4 text-silver-dim shrink-0" />
            <input
              className="flex-1 bg-transparent text-silver placeholder:text-silver-dim text-sm outline-none"
              placeholder={`Search ${label}â€¦`}
              value={query}
              onChange={e => handleInput(e.target.value)}
              onFocus={() => { if (!ids[slot]) setOpen(true) }}
            />
            {query && (
              <button onClick={clear} className="shrink-0">
                <X className="w-3.5 h-3.5 text-silver-dim hover:text-silver transition-colors" />
              </button>
            )}
          </div>

          {/* â”€â”€ Dropdown â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
          <AnimatePresence>
            {open && !ids[slot] && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-0 right-0 mt-2 z-[200]"
                style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.8)' }}
              >
                <div className="glass rounded-2xl border border-white/[0.12] overflow-hidden max-h-72 overflow-y-auto">
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2 p-5 text-silver-dim text-sm">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Searchingâ€¦
                    </div>
                  ) : results && results.length > 0 ? (
                    results.map((p: any) => (
                      <button
                        key={p._id}
                        onMouseDown={() => pick(p)}
                        className="w-full px-4 py-3 text-left hover:bg-gold/5 flex items-center gap-3 border-b border-white/[0.06] last:border-0 transition-colors"
                      >
                        <img
                          src={p.imageUrl || 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=60&h=60&fit=crop'}
                          alt=""
                          className="w-10 h-10 object-cover rounded-lg shrink-0"
                          onError={e => { (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=60&h=60&fit=crop' }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-silver text-sm font-medium truncate">{p.name}</div>
                          <div className="text-silver-dim text-xs">{p.brand} Â· â‚¹{p.price?.toLocaleString('en-IN')}</div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <Star className="w-3 h-3 text-gold fill-gold" />
                          <span className="text-silver-dim text-xs">{p.rating?.toFixed(1)}</span>
                        </div>
                      </button>
                    ))
                  ) : query.length >= 2 ? (
                    <div className="p-6 text-center">
                      <div className="text-3xl mb-2">ðŸ”</div>
                      <p className="text-silver text-sm font-medium">No results for "{query}"</p>
                      <p className="text-silver-dim text-xs mt-1">Try a brand name â€” Dior, Chanel, Tom Fordâ€¦</p>
                    </div>
                  ) : (
                    <div className="p-5 text-center text-silver-dim text-sm">
                      Type at least 2 characters to search
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* â”€â”€ Perfume card â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {perfume ? (
        <div className="p-5">
          <img
            src={perfume.imageUrl || 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&h=300&fit=crop'}
            alt={perfume.name}
            className="w-full h-52 object-cover rounded-2xl mb-4"
            onError={e => { (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=300&fit=crop' }}
          />

          {/* Header */}
          <p className="text-silver-dim text-[11px] uppercase tracking-widest mb-0.5 font-medium">{perfume.brand}</p>
          <h3 className="text-xl font-black text-silver mb-1">{perfume.name}</h3>
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-3.5 h-3.5 text-gold fill-gold" />
            <span className="text-silver font-medium text-sm">{perfume.rating?.toFixed(1)}</span>
            <span className="tag">{perfume.olfactoryFamily}</span>
            <span className="tag-glass capitalize">{perfume.gender}</span>
          </div>

          {/* Specs */}
          <div className="space-y-2 mb-5">
            {[
              { label: 'Price', value: `â‚¹${perfume.price?.toLocaleString('en-IN')}` },
              { label: 'Concentration', value: perfume.concentration },
              { label: 'Longevity', value: perfume.longevity?.replace(/_/g, ' ') },
              { label: 'Sillage', value: perfume.sillage },
              { label: 'Season', value: perfume.season?.join(', ') },
              { label: 'Launch', value: perfume.launchYear || 'â€”' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-1.5 border-b border-white/[0.05] text-sm">
                <span className="text-silver-dim">{label}</span>
                <span className="text-silver font-medium capitalize">{value}</span>
              </div>
            ))}
          </div>

          {/* Notes */}
          {[
            { label: 'ðŸ‹ Top', notes: perfume.topNotes },
            { label: 'ðŸŒ¹ Heart', notes: perfume.middleNotes },
            { label: 'ðŸŒ¿ Base', notes: perfume.baseNotes },
          ].map(({ label, notes }) => (
            <div key={label} className="mb-3">
              <div className="text-silver-dim text-xs mb-1.5">{label}</div>
              <div className="flex flex-wrap gap-1.5">
                {notes?.map((n: string) => (
                  <span
                    key={n}
                    className={`text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${
                      sharedNotes.includes(n)
                        ? 'bg-gold/15 text-gold border-gold/30'
                        : 'tag-glass'
                    }`}
                  >
                    {sharedNotes.includes(n) ? 'âœ“ ' : ''}{n}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <Link
            to={`/perfume/${perfume._id}`}
            className="mt-4 w-full flex items-center justify-center gap-2 btn-primary text-sm py-2.5"
          >
            View Full Details <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <div className="p-14 text-center">
          <GitCompare className="w-12 h-12 text-silver-dim/40 mx-auto mb-4" />
          <p className="text-silver-dim text-sm">Search and select a perfume above</p>
        </div>
      )}
    </div>
  )
}

// â”€â”€ Main page â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const ComparePerfumes = () => {
  const [searchParams] = useSearchParams()
  const [ids, setIds] = useState<[string, string]>([
    searchParams.get('a') || '',
    searchParams.get('b') || '',
  ])

  // Sync state if URL changes directly
  useEffect(() => {
    const a = searchParams.get('a');
    if (a && a !== ids[0]) {
      setIds(prev => [a, prev[1]]);
    }
  }, [searchParams])

  // Load perfume A independently (so ?a=id pre-fills it without needing B)
  const { data: perfumeAData } = useQuery({
    queryKey: ['perfume-compare-a', ids[0]],
    queryFn: () => perfumeAPI.getOne(ids[0]).then(r => r.data.data),
    enabled: !!ids[0] && !ids[1],   // only when B is not yet selected
  })

  const { data: compareData } = useQuery({
    queryKey: ['compare', ids[0], ids[1]],
    queryFn: () => perfumeAPI.compare(ids[0], ids[1]).then(r => r.data.data),
    enabled: !!(ids[0] && ids[1]),
  })

  const handleSelect = (slot: 0 | 1, id: string, _name: string) => {
    setIds(prev => {
      const next: [string, string] = [...prev] as [string, string]
      next[slot] = id
      return next
    })
  }

  const sharedNotes: string[] = compareData?.sharedNotes ?? []

  return (
    <div className="min-h-screen pt-24 pb-16 overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div className="mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-black text-silver mb-2">
            Compare <span className="text-gold-gradient">Fragrances</span>
          </h1>
          <p className="text-silver-dim">Select two perfumes to compare side-by-side</p>
        </motion.div>

        {/* Similarity score banner */}
        <AnimatePresence>
          {compareData && (
            <motion.div
              className="glass-gold rounded-2xl p-6 mb-8 text-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-5xl font-black text-gold-gradient mb-1">
                {compareData.similarityScore}%
              </div>
              <div className="text-silver font-semibold mb-3">Note Similarity</div>
              <div className="flex flex-wrap gap-2 justify-center items-center">
                <span className="text-silver-dim text-sm">Shared notes:</span>
                {sharedNotes.length > 0
                  ? sharedNotes.map(n => <span key={n} className="tag">âœ“ {n}</span>)
                  : <span className="text-silver-dim text-sm">No shared notes</span>
                }
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Two-column comparison */}
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <PerfumeSlot
              slot={0}
              label="Perfume A"
              ids={ids}
              onSelect={handleSelect}
              perfume={compareData?.perfumeA ?? perfumeAData}
              sharedNotes={sharedNotes}
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
            <PerfumeSlot
              slot={1}
              label="Perfume B"
              ids={ids}
              onSelect={handleSelect}
              perfume={compareData?.perfumeB}
              sharedNotes={sharedNotes}
            />
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ComparePerfumes

```

## frontend\src\pages\Dashboard\Dashboard.tsx

```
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

```

## frontend\src\pages\Discover\Discover.tsx

```
import { useState, useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, X, ImageOff, Image as ImageIcon } from 'lucide-react'
import { perfumeAPI } from '../../services/api'
import PerfumeCard from '../../components/PerfumeCard/PerfumeCard'
import { useNavigate, useSearchParams } from 'react-router-dom'
import CustomSelect from '../../components/CustomSelect/CustomSelect'

const families = ['Woody', 'Floral', 'Oriental', 'Fresh', 'Aromatic', 'Citrus', 'FougÃ¨re', 'Chypre', 'Gourmand', 'Aquatic']
const genders = ['masculine', 'feminine', 'unisex']
const priceRanges = [
  { label: 'Under â‚¹1,000', value: 'under_1000' },
  { label: 'â‚¹1,000â€“3,000', value: '1000_3000' },
  { label: 'â‚¹3,000â€“5,000', value: '3000_5000' },
  { label: 'â‚¹5,000+', value: '5000_plus' },
]
const longevities = ['weak', 'moderate', 'long_lasting', 'eternal']
const sillages = ['intimate', 'moderate', 'strong', 'enormous']
const seasons = ['spring', 'summer', 'fall', 'winter']

const SkeletonCard = () => (
  <div className="glass-card p-0 overflow-hidden">
    <div className="skeleton h-52 w-full" />
    <div className="p-4 space-y-3">
      <div className="skeleton h-3 w-1/3" />
      <div className="skeleton h-5 w-2/3" />
      <div className="skeleton h-3 w-full" />
      <div className="skeleton h-9 w-full mt-4" />
    </div>
  </div>
)

const Discover = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const initialCountry = searchParams.get('country') || ''
  const [params, setParams] = useState({ search: '', family: '', gender: '', priceRange: '', longevity: '', sillage: '', season: '', country: initialCountry, sort: '-rating', page: 1 })
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [hideImages, setHideImages] = useState(true)
  const [compareIds, setCompareIds] = useState<string[]>([])

  const { data, isLoading } = useQuery<any>({
    queryKey: ['perfumes', params],
    queryFn: () => perfumeAPI.getAll(params).then(r => r.data),
    placeholderData: (prev: any) => prev,
  })

  const setParam = (key: string, value: string) => {
    setParams(p => ({ ...p, [key]: value, page: 1 }))
  }

  const clearFilters = () => {
    setParams({ search: '', family: '', gender: '', priceRange: '', longevity: '', sillage: '', season: '', country: '', sort: '-rating', page: 1 })
  }

  const hasFilters = params.family || params.gender || params.priceRange || params.longevity || params.sillage || params.season || params.country

  const handleCompare = useCallback((id: string) => {
    setCompareIds(prev => {
      if (prev.includes(id)) return prev.filter(i => i !== id)
      if (prev.length >= 2) return [...prev.slice(1), id]
      return [...prev, id]
    })
  }, [])

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="page-container">

        {/* Header */}
        <motion.div className="mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-black text-silver mb-2">Discover <span className="text-white">Fragrances</span></h1>
          <p className="text-silver-dim">{data?.total || '...'} fragrances in our collection</p>
        </motion.div>

        {/* Search + Filter Bar */}
        <div className="flex gap-3 mb-6 flex-col sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-silver-dim pointer-events-none" />
            <input
              id="search-input"
              className="input-glass pl-11"
              placeholder="Search perfumes, brands, notes..."
              value={params.search}
              onChange={e => setParam('search', e.target.value)}
            />
          </div>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all ${filtersOpen || hasFilters ? 'bg-apple-blue/15 border border-apple-blue/30 text-apple-blue' : 'glass text-silver-muted hover:text-silver'}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters {hasFilters && <span className="w-2 h-2 rounded-full bg-apple-blue" />}
          </button>
          
          <button
            onClick={() => setHideImages(!hideImages)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all ${hideImages ? 'bg-apple-blue/15 border border-apple-blue/30 text-apple-blue' : 'glass text-silver-muted hover:text-silver'}`}
          >
            {hideImages ? <ImageIcon className="w-4 h-4" /> : <ImageOff className="w-4 h-4" />}
            {hideImages ? 'Show Images' : 'Hide Images'}
          </button>

          <CustomSelect
            id="sort-select"
            value={params.sort}
            onChange={v => setParam('sort', v)}
            options={[
              { value: '-rating', label: 'â­ Top Rated' },
              { value: '-viewCount', label: 'ðŸ”¥ Most Viewed' },
              { value: 'price', label: 'ðŸ’° Price: Low â†’ High' },
              { value: '-price', label: 'ðŸ’Ž Price: High â†’ Low' },
              { value: '-createdAt', label: 'ðŸ†• Newest' },
            ]}
            className="w-44"
          />
        </div>

        {/* Expanded Filters */}
        {filtersOpen && (
          <motion.div
            className="glass rounded-2xl p-6 mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {/* Family */}
              <div>
                <label className="text-xs text-silver-dim uppercase tracking-wider mb-2 block">Family</label>
                <div className="flex flex-wrap gap-1.5">
                  {families.map(f => (
                    <button key={f} onClick={() => setParam('family', params.family === f ? '' : f)}
                      className={`text-xs px-2.5 py-1 rounded-full border transition-all ${params.family === f ? 'bg-apple-blue/15 text-apple-blue border-apple-blue/30' : 'border-glass-border text-silver-dim hover:text-silver'}`}>
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              {/* Gender */}
              <div>
                <label className="text-xs text-silver-dim uppercase tracking-wider mb-2 block">Gender</label>
                <div className="flex flex-wrap gap-1.5">
                  {genders.map(g => (
                    <button key={g} onClick={() => setParam('gender', params.gender === g ? '' : g)}
                      className={`text-xs px-2.5 py-1 rounded-full border capitalize transition-all ${params.gender === g ? 'bg-apple-blue/15 text-apple-blue border-apple-blue/30' : 'border-glass-border text-silver-dim hover:text-silver'}`}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              {/* Country */}
              <div>
                <label className="text-xs text-silver-dim uppercase tracking-wider mb-2 block">Origin</label>
                <div className="flex flex-wrap gap-1.5">
                  <button onClick={() => setParam('country', params.country === 'India' ? '' : 'India')}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-all ${params.country === 'India' ? 'bg-apple-blue/15 text-apple-blue border-apple-blue/30' : 'border-glass-border text-silver-dim hover:text-silver'}`}>
                    Indian Brands ðŸ‡®ðŸ‡³
                  </button>
                </div>
              </div>
              {/* Price */}
              <div>
                <label className="text-xs text-silver-dim uppercase tracking-wider mb-2 block">Budget</label>
                <div className="flex flex-col gap-1.5">
                  {priceRanges.map(({ label, value }) => (
                    <button key={value} onClick={() => setParam('priceRange', params.priceRange === value ? '' : value)}
                      className={`text-xs px-2.5 py-1 rounded-full border text-left transition-all ${params.priceRange === value ? 'bg-apple-blue/15 text-apple-blue border-apple-blue/30' : 'border-glass-border text-silver-dim hover:text-silver'}`}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              {/* Longevity */}
              <div>
                <label className="text-xs text-silver-dim uppercase tracking-wider mb-2 block">Longevity</label>
                <div className="flex flex-col gap-1.5">
                  {longevities.map(l => (
                    <button key={l} onClick={() => setParam('longevity', params.longevity === l ? '' : l)}
                      className={`text-xs px-2.5 py-1 rounded-full border capitalize transition-all ${params.longevity === l ? 'bg-apple-blue/15 text-apple-blue border-apple-blue/30' : 'border-glass-border text-silver-dim hover:text-silver'}`}>
                      {l.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
              {/* Season */}
              <div>
                <label className="text-xs text-silver-dim uppercase tracking-wider mb-2 block">Season</label>
                <div className="flex flex-wrap gap-1.5">
                  {seasons.map(s => (
                    <button key={s} onClick={() => setParam('season', params.season === s ? '' : s)}
                      className={`text-xs px-2.5 py-1 rounded-full border capitalize transition-all ${params.season === s ? 'bg-apple-blue/15 text-apple-blue border-apple-blue/30' : 'border-glass-border text-silver-dim hover:text-silver'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {hasFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 mt-4 transition-colors">
                <X className="w-3.5 h-3.5" /> Clear all filters
              </button>
            )}
          </motion.div>
        )}

        {/* Compare bar */}
        {compareIds.length > 0 && (
          <motion.div
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 glass px-6 py-3 rounded-2xl flex items-center gap-4 shadow-glass-hover"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <span className="text-white text-sm font-medium">{compareIds.length}/2 selected for comparison</span>
            {compareIds.length === 2 && (
              <button onClick={() => navigate(`/compare?a=${compareIds[0]}&b=${compareIds[1]}`)} className="btn-primary text-sm px-5 py-2">
                Compare Now
              </button>
            )}
            <button onClick={() => setCompareIds([])} className="text-silver-dim hover:text-silver">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {/* Results Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : data?.data?.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">ðŸŒ¸</div>
            <h3 className="text-xl font-semibold text-silver mb-2">No fragrances found</h3>
            <p className="text-silver-dim mb-6">Try adjusting your filters or search terms</p>
            <button onClick={clearFilters} className="btn-glass">Clear Filters</button>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
          >
            {data?.data?.map((p: any) => (
              <motion.div key={p._id} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <PerfumeCard 
                  key={p._id} 
                  perfume={p} 
                  onCompare={handleCompare} 
                  compareSelected={compareIds.includes(p._id)}
                  hideImages={hideImages}
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        {data && data.pages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button disabled={params.page === 1} onClick={() => setParams(p => ({ ...p, page: p.page - 1 }))}
              className="btn-glass disabled:opacity-40">â† Prev</button>
            <span className="text-silver-dim text-sm">Page {params.page} of {data.pages}</span>
            <button disabled={params.page === data.pages} onClick={() => setParams(p => ({ ...p, page: p.page + 1 }))}
              className="btn-glass disabled:opacity-40">Next â†’</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Discover

```

## frontend\src\pages\Favorites\Favorites.tsx

```
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Heart, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { userAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import PerfumeCard from '../../components/PerfumeCard/PerfumeCard'

const Favorites = () => {
  const { isAuthenticated, isLoading: authLoading } = useAuth()

  const { data, isLoading, error } = useQuery({
    queryKey: ['favorites'],
    queryFn: () => userAPI.getFavorites().then(r => r.data),
    enabled: isAuthenticated,   // only run when logged in
    retry: 1,
  })

  const favorites = data?.data || []

  // Still checking auth
  if (authLoading) return (
    <div className="min-h-screen pt-24 flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-apple-blue border-t-transparent animate-spin" />
    </div>
  )

  // Not logged in
  if (!isAuthenticated) return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
      <motion.div
        className="glass-card p-10 text-center max-w-sm mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="w-16 h-16 rounded-2xl bg-apple-blue/15 border border-apple-blue/30 flex items-center justify-center mx-auto mb-5">
          <Lock className="w-7 h-7 text-apple-blue" />
        </div>
        <h2 className="text-xl font-bold text-silver mb-2">Sign in to view favorites</h2>
        <p className="text-silver-dim text-sm mb-6">Save fragrances you love and access them anytime.</p>
        <Link to="/login" className="btn-primary block text-center">Sign In</Link>
        <Link to="/register" className="block text-center text-silver-dim text-sm mt-3 hover:text-silver transition-colors">
          Don't have an account? Register
        </Link>
      </motion.div>
    </div>
  )

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="page-container">
        <motion.div className="mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-black text-silver mb-2">
            My <span className="text-apple-blue">Favorites</span>
          </h1>
          <p className="text-silver-dim">{favorites.length} saved fragrances</p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="glass-card h-80 skeleton" />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-24">
            <p className="text-silver-dim">Failed to load favorites. Please try again.</p>
          </div>
        ) : favorites.length === 0 ? (
          <motion.div
            className="text-center py-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-5">
              <Heart className="w-9 h-9 text-silver-dim" />
            </div>
            <h3 className="text-xl font-semibold text-silver mb-2">No favorites yet</h3>
            <p className="text-silver-dim mb-6">Start exploring and tap the â¤ï¸ on any fragrance to save it here.</p>
            <Link to="/discover" className="btn-primary">Explore Fragrances</Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {favorites.map((fav: any, i: number) => (
              <motion.div
                key={fav._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <PerfumeCard perfume={fav.perfume} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Favorites

```

## frontend\src\pages\History\History.tsx

```
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { History as HistoryIcon, Clock, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { recommendationAPI } from '../../services/api'

const History = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['history'],
    queryFn: () => recommendationAPI.getHistory().then(r => r.data),
  })

  const history = data?.data || []

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="page-container max-w-4xl mx-auto">
        <motion.div className="mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-black text-silver mb-2">
            Recommendation <span className="text-gold-gradient">History</span>
          </h1>
          <p className="text-silver-dim">{history.length} past recommendation sessions</p>
        </motion.div>

        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton h-32 rounded-2xl" />)}
          </div>
        ) : history.length === 0 ? (
          <div className="text-center py-24">
            <HistoryIcon className="w-16 h-16 text-silver-dim mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-silver mb-2">No history yet</h3>
            <p className="text-silver-dim mb-6">Use the recommendation wizard to get started</p>
            <Link to="/wizard" className="btn-primary">Try the Wizard</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((session: any, i: number) => (
              <motion.div key={session._id} className="glass-card p-6"
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-gold" />
                    <span className="text-silver font-semibold">Recommendation Session</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-silver-dim text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(session.createdAt).toLocaleString()}
                  </div>
                </div>

                {/* Query Summary */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {session.query?.family && <span className="tag">{session.query.family}</span>}
                  {[...(session.query?.topNotes || []), ...(session.query?.middleNotes || []), ...(session.query?.baseNotes || [])]
                    .slice(0, 4).map((note: string) => <span key={note} className="tag-glass">{note}</span>)}
                  {session.query?.budget && <span className="tag-glass">{session.query.budget.replace(/_/g, ' ')}</span>}
                </div>

                {/* Top results preview */}
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {session.results?.slice(0, 5).map((result: any) => (
                    result.perfume && (
                      <Link key={result.perfume._id} to={`/perfume/${result.perfume._id}`}
                        className="shrink-0 flex items-center gap-2 glass rounded-xl px-3 py-2 hover:border-glass-border-bright transition-all">
                        <img src={result.perfume.imageUrl} alt="" className="w-8 h-8 object-cover rounded-lg" />
                        <div>
                          <div className="text-silver text-xs font-medium">{result.perfume.name}</div>
                          <div className="text-gold text-xs">{Math.round(result.hybridScore * 100)}% match</div>
                        </div>
                      </Link>
                    )
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default History

```

## frontend\src\pages\Home\Home.tsx

```
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowDown, Sparkles, Zap, Shield, TrendingUp } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { perfumeAPI } from '../../services/api'
import PerfumeCard from '../../components/PerfumeCard/PerfumeCard'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

const features = [
  { icon: Zap, title: 'Hybrid AI Engine', desc: 'CountVectorizer + Cosine & Jaccard similarity for precise fragrance matching' },
  { icon: Sparkles, title: '500+ Fragrances', desc: 'Curated database of luxury, niche, and everyday fragrances across all families' },
  { icon: Shield, title: 'Smart Filtering', desc: 'Filter by budget, gender, season, longevity, and sillage for perfect results' },
  { icon: TrendingUp, title: 'Personalized', desc: 'Builds your scent profile over time and refines recommendations' },
]

const Home = () => {
  const { scrollY } = useScroll()
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const heroY = useTransform(scrollY, [0, 400], [0, -60])

  const { data: featuredData } = useQuery({
    queryKey: ['featured'],
    queryFn: () => perfumeAPI.getFeatured().then(r => r.data.data),
  })

  const { data: trendingData } = useQuery({
    queryKey: ['trending'],
    queryFn: () => perfumeAPI.getTrending().then(r => r.data.data),
  })

  return (
    <div className="min-h-screen">
      {/* â”€â”€ Hero Section â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background handled by global aurora-bg class if needed */}

        <motion.div
          className="page-container text-center relative z-10 pt-20"
          style={{ opacity: heroOpacity, y: heroY }}
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="flex justify-center mb-8">
              <div className="glass px-4 py-2 rounded-full flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-apple-blue" />
                <span className="text-white text-xs font-semibold tracking-wider uppercase">AI-Powered Fragrance Discovery</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-[clamp(48px,8vw,96px)] font-black leading-[0.95] tracking-tight mb-6 text-balance"
            >
              Find Your
              <br />
              <span className="text-white">Signature</span>
              <br />
              Scent.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-silver-dim text-lg md:text-xl max-w-lg mx-auto leading-relaxed mb-10"
            >
              AI-powered fragrance recommendations tailored to your personality, preferences, and lifestyle.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/wizard" className="btn-primary text-base px-10 py-4">
                Get Recommendations
              </Link>
              <Link to="/discover" className="btn-glass text-base px-10 py-4">
                Explore Fragrances
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center gap-8 mt-16 flex-wrap"
            >
              {[
                { value: '500+', label: 'Fragrances' },
                { value: '50+', label: 'Brands' },
                { value: '10', label: 'Fragrance Families' },
                { value: 'AI', label: 'Powered Engine' },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <div className="text-white text-3xl font-black">{value}</div>
                  <div className="text-silver-dim text-xs mt-1 uppercase tracking-wider">{label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 scroll-indicator flex flex-col items-center gap-2">
          <span className="text-silver-dim text-xs tracking-wider uppercase">Scroll</span>
          <ArrowDown className="w-4 h-4 text-silver-dim" />
        </div>
      </section>

      {/* â”€â”€ Features Section â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="section page-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {features.map(({ icon: Icon, title, desc }) => (
            <motion.div key={title} variants={itemVariants} className="glass-card p-6">
              <div className="w-10 h-10 rounded-xl bg-apple-blue flex items-center justify-center mb-4 shadow-glass">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-silver font-semibold mb-2">{title}</h3>
              <p className="text-silver-dim text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* â”€â”€ Recommendation CTA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="section page-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-[clamp(32px,4vw,52px)] font-black text-balance leading-tight mb-4">
              Tell us your <span className="text-white">scent preferences</span>
              <br />and we'll find your match.
            </h2>
            <p className="text-silver-dim text-lg max-w-md mx-auto mb-8">
              Our 6-step wizard uses AI to analyze your note preferences and recommend the perfect fragrances.
            </p>
            <Link to="/wizard" className="btn-primary text-base px-12 py-4 inline-block">
              Start the Wizard
            </Link>
          </div>
        </motion.div>
      </section>

      {/* â”€â”€ Featured Perfumes â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {featuredData && featuredData.length > 0 && (
        <section className="section page-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-black text-silver">Featured Fragrances</h2>
                <p className="text-silver-dim mt-1">Handpicked luxury selections</p>
              </div>
              <Link to="/discover" className="btn-gold-outline text-sm">View All â†’</Link>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredData.slice(0, 8).map((perfume: any, i: number) => (
                <motion.div key={perfume._id} variants={itemVariants} style={{ transitionDelay: `${i * 50}ms` }}>
                  <PerfumeCard perfume={perfume} hideImages />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* â”€â”€ Trending â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {trendingData && trendingData.length > 0 && (
        <section className="section page-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-black text-silver">Trending Now</h2>
                <p className="text-silver-dim mt-1">Most explored this week</p>
              </div>
              <Link to="/discover?sort=trending" className="btn-gold-outline text-sm">See More â†’</Link>
            </div>

            {/* Horizontal scroll row */}
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
              {trendingData.map((perfume: any) => (
                <div key={perfume._id} className="shrink-0 w-64 snap-start">
                  <PerfumeCard perfume={perfume} hideImages />
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      )}
    </div>
  )
}

export default Home

```

## frontend\src\pages\IndianAdvisor\IndianAdvisor.tsx

```
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useMutation } from '@tanstack/react-query'
import {
  MapPin, Sparkles, Calendar, Wallet, User, Star,
  ArrowRight, ArrowLeft, Wind, Flame, Droplets, Leaf,
  Check, ChevronRight, Globe, FlaskConical
} from 'lucide-react'
import { recommendationAPI } from '../../services/api'
import PerfumeCard from '../../components/PerfumeCard/PerfumeCard'

// â”€â”€ Data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const CITIES = [
  { name: 'Mumbai', emoji: 'ðŸŒŠ', climate: 'Hot & Humid', season: 'summer/monsoon' },
  { name: 'Delhi', emoji: 'ðŸ›ï¸', climate: 'Hot summers, Cold winters', season: 'all' },
  { name: 'Bangalore', emoji: 'ðŸŒ¿', climate: 'Mild & Pleasant', season: 'spring/fall' },
  { name: 'Hyderabad', emoji: 'ðŸ•Œ', climate: 'Hot & Dry', season: 'summer/fall' },
  { name: 'Chennai', emoji: 'ðŸŒ´', climate: 'Hot & Humid', season: 'summer/monsoon' },
  { name: 'Kolkata', emoji: 'ðŸŽ¨', climate: 'Hot & Humid', season: 'summer/monsoon' },
  { name: 'Pune', emoji: 'ðŸŽ“', climate: 'Mild & Pleasant', season: 'spring/fall' },
  { name: 'Jaipur', emoji: 'ðŸ¯', climate: 'Hot & Dry', season: 'summer/winter' },
  { name: 'Lucknow', emoji: 'ðŸŒ¸', climate: 'Hot summers, Cold winters', season: 'all' },
  { name: 'Ahmedabad', emoji: 'ðŸ¦', climate: 'Hot & Dry', season: 'summer' },
  { name: 'Bhopal', emoji: 'ðŸ’§', climate: 'Hot summers, Mild winters', season: 'summer/winter' },
  { name: 'Chandigarh', emoji: 'ðŸŒ²', climate: 'Continental', season: 'winter/fall' },
]

const OCCASIONS = [
  { key: 'wedding', label: 'Wedding', emoji: 'ðŸ’', desc: 'Shadi, Baraat' },
  { key: 'haldi', label: 'Haldi', emoji: 'ðŸ’›', desc: 'Turmeric ceremony' },
  { key: 'mehendi', label: 'Mehendi', emoji: 'ðŸŒ¿', desc: 'Henna night' },
  { key: 'reception', label: 'Reception', emoji: 'âœ¨', desc: 'Wedding reception' },
  { key: 'diwali', label: 'Diwali', emoji: 'ðŸª”', desc: 'Festival of Lights' },
  { key: 'holi', label: 'Holi', emoji: 'ðŸŽ¨', desc: 'Festival of Colors' },
  { key: 'eid', label: 'Eid', emoji: 'ðŸŒ™', desc: 'Eid ul-Fitr / Adha' },
  { key: 'navratri', label: 'Navratri', emoji: 'ðŸ’ƒ', desc: 'Garba & Dandiya' },
  { key: 'office', label: 'Office', emoji: 'ðŸ’¼', desc: 'Work & Meetings' },
  { key: 'college', label: 'College', emoji: 'ðŸŽ’', desc: 'Campus & Classes' },
  { key: 'daily_wear', label: 'Daily Wear', emoji: 'â˜€ï¸', desc: 'Everyday fragrance' },
  { key: 'temple', label: 'Temple', emoji: 'ðŸ›•', desc: 'Puja & Darshan' },
]

const BUDGETS = [
  { key: '500', label: 'Under â‚¹500', desc: 'Budget champion', color: '#22c55e', emoji: 'ðŸ’š' },
  { key: '1000', label: 'â‚¹500 â€“ â‚¹1,000', desc: 'Great value', color: '#84cc16', emoji: 'ðŸ’›' },
  { key: '2000', label: 'â‚¹1,000 â€“ â‚¹2,000', desc: 'Mid-range', color: '#eab308', emoji: 'ðŸŸ¡' },
  { key: '5000', label: 'â‚¹2,000 â€“ â‚¹5,000', desc: 'Premium', color: '#f97316', emoji: 'ðŸŸ ' },
  { key: '10000', label: 'â‚¹5,000 â€“ â‚¹10,000', desc: 'Luxury', color: '#0A84FF', emoji: 'â­' },
  { key: '50000', label: 'â‚¹10,000+', desc: 'Ultra premium', color: '#a855f7', emoji: 'ðŸ’Ž' },
]

const PREFERENCES = [
  { key: 'fresh', label: 'Fresh & Light', emoji: 'ðŸŒ¬ï¸', family: 'Fresh' },
  { key: 'floral', label: 'Floral & Sweet', emoji: 'ðŸŒ¸', family: 'Floral' },
  { key: 'woody', label: 'Woody & Earthy', emoji: 'ðŸŒ³', family: 'Woody' },
  { key: 'oriental', label: 'Spicy & Oriental', emoji: 'ðŸŒ¶ï¸', family: 'Oriental' },
  { key: 'aromatic', label: 'Aromatic & Herbal', emoji: 'ðŸŒ¿', family: 'Aromatic' },
  { key: 'attar', label: 'Traditional Attar', emoji: 'ðŸº', family: 'Oriental', isAttar: true },
]

const GENDERS = [
  { key: 'masculine', label: 'For Him', emoji: 'ðŸ‘¨' },
  { key: 'feminine', label: 'For Her', emoji: 'ðŸ‘©' },
  { key: 'unisex', label: 'Unisex', emoji: 'ðŸ§‘' },
]

// Climate â†’ recommended notes
const CITY_NOTES: Record<string, string[]> = {
  Mumbai: ['Aquatic', 'Bergamot', 'Citrus', 'Mint', 'Lemon'],
  Chennai: ['Aquatic', 'Bergamot', 'Green Tea', 'Citrus'],
  Kolkata: ['Jasmine', 'Mogra', 'Rose', 'Bergamot', 'Citrus'],
  Delhi: ['Amber', 'Sandalwood', 'Vetiver', 'Oud', 'Cardamom'],
  Jaipur: ['Rose', 'Oud', 'Sandalwood', 'Amber', 'Saffron'],
  Lucknow: ['Hina', 'Mitti', 'Oud', 'Rose', 'Jasmine'],
  Bangalore: ['Jasmine', 'Bergamot', 'Cedar', 'Vetiver'],
  Hyderabad: ['Rose', 'Oud', 'Sandalwood', 'Jasmine'],
  Pune: ['Bergamot', 'Cedar', 'Jasmine', 'Musk'],
  Ahmedabad: ['Vetiver', 'Bergamot', 'Citrus', 'Cedar'],
  Bhopal: ['Khus', 'Mitti', 'Vetiver', 'Bergamot'],
  Chandigarh: ['Oud', 'Amber', 'Cedar', 'Sandalwood'],
}

// â”€â”€ Theme Background Generator â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const getThemeGradient = (family?: string) => {
  switch (family?.toLowerCase()) {
    case 'floral': return 'radial-gradient(circle at 50% 0%, rgba(255,105,180,0.15) 0%, rgba(0,0,0,0) 70%)'
    case 'woody': return 'radial-gradient(circle at 50% 0%, rgba(139,69,19,0.15) 0%, rgba(0,0,0,0) 70%)'
    case 'oriental': return 'radial-gradient(circle at 50% 0%, rgba(218,165,32,0.15) 0%, rgba(0,0,0,0) 70%)'
    case 'fresh':
    case 'citrus':
    case 'aquatic': return 'radial-gradient(circle at 50% 0%, rgba(0,191,255,0.15) 0%, rgba(0,0,0,0) 70%)'
    case 'aromatic':
    case 'chypre':
    case 'fougÃ¨re': return 'radial-gradient(circle at 50% 0%, rgba(34,139,34,0.15) 0%, rgba(0,0,0,0) 70%)'
    case 'gourmand': return 'radial-gradient(circle at 50% 0%, rgba(210,105,30,0.15) 0%, rgba(0,0,0,0) 70%)'
    default: return 'radial-gradient(circle at 50% 0%, rgba(10,132,255,0.15) 0%, rgba(0,0,0,0) 70%)'
  }
}

// â”€â”€ Step chip â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const StepDot = ({ active, done, n }: { active: boolean; done: boolean; n: number }) => (
  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
    done ? 'bg-emerald-500 text-white' : active ? 'bg-white text-black' : 'bg-white/10 text-silver-dim'
  }`}>
    {done ? <Check className="w-4 h-4" /> : n}
  </div>
)

// â”€â”€ Card chip â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const ChoiceChip = ({
  selected, onClick, children, className = ''
}: { selected: boolean; onClick: () => void; children: React.ReactNode; className?: string }) => (
  <motion.button
    onClick={onClick}
    whileTap={{ scale: 0.97 }}
    className={`relative p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
      selected
        ? 'border-apple-blue bg-apple-blue/10 text-apple-blue'
        : 'border-white/10 bg-white/5 text-silver hover:border-white/25 hover:bg-white/10'
    } ${className}`}
  >
    {selected && (
      <div className="absolute top-2 right-2 w-4 h-4 bg-apple-blue rounded-full flex items-center justify-center">
        <Check className="w-2.5 h-2.5 text-white" />
      </div>
    )}
    {children}
  </motion.button>
)

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function IndianAdvisor() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const TOTAL = 5

  // Profile state
  const [city, setCity] = useState('')
  const [occasion, setOccasion] = useState('')
  const [budget, setBudget] = useState('')
  const [pref, setPref] = useState('')
  const [gender, setGender] = useState('')

  const [results, setResults] = useState<any[]>([])

  const mutation = useMutation({
    mutationFn: async () => {
      const selectedPref = PREFERENCES.find(p => p.key === pref)
      const cityNotes = CITY_NOTES[city] || []
      const body: any = {
        topNotes: cityNotes.slice(0, 3),
        middleNotes: cityNotes.slice(3),
        baseNotes: [],
        family: selectedPref?.family || '',
        budget,
        gender,
        city,
        occasion,
        preferIndian: true,
        preferAttar: selectedPref?.isAttar || false,
        limit: 16,
      }
      const res = await recommendationAPI.get(body)
      return res.data.data
    },
    onSuccess: (data) => {
      setResults(data)
      setStep(TOTAL + 1)
    },
  })

  const canNext = [
    !!city,
    !!occasion,
    !!budget,
    !!pref,
    !!gender,
  ]

  const stepLabels = ['City', 'Occasion', 'Budget', 'Scent Style', 'For whom']

  const handleNext = () => {
    if (step < TOTAL - 1) setStep(s => s + 1)
    else mutation.mutate()
  }

  // â”€â”€ Results â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  if (step === TOTAL + 1) {
    return (
      <div className="min-h-screen pt-20 pb-16 transition-all duration-1000" style={{ backgroundImage: getThemeGradient(results[0]?.olfactoryFamily) }}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-apple-blue/30 bg-apple-blue/10 mb-4">
              <Sparkles className="w-4 h-4 text-apple-blue" />
              <span className="text-white text-sm font-semibold">Personalised for {city}</span>
            </div>
            <h1 className="text-4xl font-black text-silver mb-3">
              Your Indian Fragrance Profile
            </h1>
            <p className="text-silver-dim max-w-xl mx-auto">
              Matched to <strong className="text-silver">{city}'s climate</strong>, your{' '}
              <strong className="text-silver">{OCCASIONS.find(o => o.key === occasion)?.label}</strong> occasion,
              and a <strong className="text-silver">â‚¹{parseInt(budget).toLocaleString('en-IN')}</strong> budget.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-5">
              {[
                { icon: 'ðŸ™ï¸', text: city },
                { icon: OCCASIONS.find(o => o.key === occasion)?.emoji || 'ðŸŽ‰', text: OCCASIONS.find(o => o.key === occasion)?.label || '' },
                { icon: 'ðŸ’°', text: `â‚¹${parseInt(budget).toLocaleString('en-IN')}` },
                { icon: PREFERENCES.find(p => p.key === pref)?.emoji || 'ðŸŒ¸', text: PREFERENCES.find(p => p.key === pref)?.label || '' },
              ].map(tag => (
                <span key={tag.text} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-silver text-sm">
                  <span>{tag.icon}</span> {tag.text}
                </span>
              ))}
            </div>
          </motion.div>

          {results.length === 0 ? (
            <div className="text-center py-20 text-silver-dim">No results found â€” try adjusting your preferences.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {results.map((perfume: any, i: number) => (
                <motion.div
                  key={perfume._id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <PerfumeCard perfume={perfume} hideImages />
                </motion.div>
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <button
              onClick={() => { setStep(0); setResults([]); setCity(''); setOccasion(''); setBudget(''); setPref(''); setGender('') }}
              className="px-6 py-3 rounded-xl border border-white/20 text-silver hover:bg-white/5 transition mr-4"
            >
              Start Over
            </button>
            <button
              onClick={() => navigate('/discover?country=India')}
              className="px-6 py-3 rounded-xl bg-white text-black font-bold hover:bg-white/90 transition"
            >
              Browse All Indian Perfumes
            </button>
          </div>
        </div>
      </div>
    )
  }

  // â”€â”€ Wizard â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-apple-blue/10 border border-apple-blue/30 mb-4">
            <span className="text-xl">ðŸ‡®ðŸ‡³</span>
            <span className="text-apple-blue font-semibold text-sm">India's #1 Fragrance Advisor</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-silver mb-3">
            Find Your Perfect<br />
            <span className="text-white">
              Indian Fragrance
            </span>
          </h1>
          <p className="text-silver-dim max-w-md mx-auto">
            AI-powered recommendations tailored to your city's climate, Indian occasions, culture, and budget.
          </p>
        </motion.div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {Array.from({ length: TOTAL }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <StepDot active={step === i} done={step > i} n={i + 1} />
              {i < TOTAL - 1 && (
                <div className={`h-0.5 w-10 md:w-16 rounded-full transition-all duration-500 ${step > i ? 'bg-apple-blue' : 'bg-white/10'}`} />
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-silver-dim text-sm mb-8 -mt-6">
          Step {step + 1} of {TOTAL}: <span className="text-silver font-semibold">{stepLabels[step]}</span>
        </p>

        {/* Step content */}
        <div className="glass rounded-2xl p-6 md:p-8 mb-6 min-h-[320px]">
          <AnimatePresence mode="wait">
            {/* Step 0: City */}
            {step === 0 && (
              <motion.div key="city" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <div className="flex items-center gap-2 mb-6">
                  <MapPin className="w-5 h-5 text-apple-blue" />
                  <h2 className="text-xl font-bold text-silver">Which city are you in?</h2>
                </div>
                <p className="text-silver-dim text-sm mb-5">We'll tailor recommendations for your local climate and weather.</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {CITIES.map(c => (
                    <ChoiceChip key={c.name} selected={city === c.name} onClick={() => setCity(c.name)}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">{c.emoji}</span>
                        <span className="font-bold text-sm">{c.name}</span>
                      </div>
                      <p className="text-[11px] text-silver-dim leading-tight">{c.climate}</p>
                    </ChoiceChip>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 1: Occasion */}
            {step === 1 && (
              <motion.div key="occasion" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <div className="flex items-center gap-2 mb-6">
                  <Calendar className="w-5 h-5 text-apple-blue" />
                  <h2 className="text-xl font-bold text-silver">What's the occasion?</h2>
                </div>
                <p className="text-silver-dim text-sm mb-5">Choose the primary occasion you're shopping for.</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {OCCASIONS.map(o => (
                    <ChoiceChip key={o.key} selected={occasion === o.key} onClick={() => setOccasion(o.key)}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">{o.emoji}</span>
                        <span className="font-bold text-sm">{o.label}</span>
                      </div>
                      <p className="text-[11px] text-silver-dim">{o.desc}</p>
                    </ChoiceChip>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Budget */}
            {step === 2 && (
              <motion.div key="budget" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <div className="flex items-center gap-2 mb-6">
                  <Wallet className="w-5 h-5 text-apple-blue" />
                  <h2 className="text-xl font-bold text-silver">What's your budget?</h2>
                </div>
                <p className="text-silver-dim text-sm mb-5">We have great options at every price point.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BUDGETS.map(b => (
                    <ChoiceChip key={b.key} selected={budget === b.key} onClick={() => setBudget(b.key)}>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{b.emoji}</span>
                        <div>
                          <p className="font-bold text-sm">{b.label}</p>
                          <p className="text-[11px] text-silver-dim">{b.desc}</p>
                        </div>
                      </div>
                    </ChoiceChip>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3: Scent preference */}
            {step === 3 && (
              <motion.div key="pref" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <div className="flex items-center gap-2 mb-6">
                  <FlaskConical className="w-5 h-5 text-apple-blue" />
                  <h2 className="text-xl font-bold text-silver">What scent style do you love?</h2>
                </div>
                <p className="text-silver-dim text-sm mb-5">Pick the fragrance style that resonates most with you.</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {PREFERENCES.map(p => (
                    <ChoiceChip key={p.key} selected={pref === p.key} onClick={() => setPref(p.key)}>
                      <div className="text-center py-2">
                        <div className="text-3xl mb-2">{p.emoji}</div>
                        <p className="font-bold text-sm">{p.label}</p>
                        <p className="text-[11px] text-silver-dim mt-0.5">{p.family}</p>
                      </div>
                    </ChoiceChip>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 4: Gender */}
            {step === 4 && (
              <motion.div key="gender" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <div className="flex items-center gap-2 mb-6">
                  <User className="w-5 h-5 text-apple-blue" />
                  <h2 className="text-xl font-bold text-silver">Who is this fragrance for?</h2>
                </div>
                <p className="text-silver-dim text-sm mb-5">This helps us narrow down the best matches.</p>
                <div className="grid grid-cols-3 gap-4">
                  {GENDERS.map(g => (
                    <ChoiceChip key={g.key} selected={gender === g.key} onClick={() => setGender(g.key)} className="text-center">
                      <div className="text-center py-4">
                        <div className="text-4xl mb-3">{g.emoji}</div>
                        <p className="font-bold">{g.label}</p>
                      </div>
                    </ChoiceChip>
                  ))}
                </div>

                {/* City climate hint */}
                {city && (
                  <div className="mt-5 p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-silver-dim text-sm mb-2">
                      <span className="text-apple-blue font-semibold">ðŸ™ï¸ {city} Climate Tip:</span>
                    </p>
                    <p className="text-silver text-sm">
                      For {city}'s weather, we'll emphasize{' '}
                      <span className="text-apple-blue">{(CITY_NOTES[city] || []).slice(0, 3).join(', ')}</span> notes in your recommendations.
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setStep(s => Math.max(0, s - 1))}
            disabled={step === 0}
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 text-silver disabled:opacity-30 hover:bg-white/5 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <button
            onClick={handleNext}
            disabled={!canNext[step] || mutation.isPending}
            className="flex items-center gap-2 px-8 py-3 rounded-xl bg-white text-black font-bold disabled:opacity-40 hover:bg-white/90 transition-all"
          >
            {mutation.isPending ? (
              <><div className="w-4 h-4 border-2 border-black/40 border-t-black rounded-full animate-spin" /> Finding...</>
            ) : step === TOTAL - 1 ? (
              <><Sparkles className="w-4 h-4" /> Get My Recommendations</>
            ) : (
              <>Next <ArrowRight className="w-4 h-4" /></>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

```

## frontend\src\pages\PerfumeDetails\PerfumeDetails.tsx

```
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useQuery, useMutation } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Clock, Wind, Sun, Calendar, ChevronLeft, Sparkles, GitCompare, X, Loader2, Heart } from 'lucide-react'
import { useRef, useState, useEffect } from 'react'
import { perfumeAPI, recommendationAPI, userAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import PerfumeCard from '../../components/PerfumeCard/PerfumeCard'
import PriceComparison from '../../components/PriceComparison/PriceComparison'
import toast from 'react-hot-toast'

const InfoBadge = ({ icon: Icon, label, value }: any) => (
  <div className="glass rounded-xl p-4 flex items-center gap-3">
    <div className="w-9 h-9 rounded-lg bg-apple-blue shadow-[0_0_10px_rgba(10,132,255,0.4)] flex items-center justify-center shrink-0">
      <Icon className="w-4 h-4 text-white" />
    </div>
    <div>
      <div className="text-silver-dim text-xs uppercase tracking-wider">{label}</div>
      <div className="text-silver font-semibold capitalize text-sm">{value}</div>
    </div>
  </div>
)

const PerfumeDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const similarRef = useRef<HTMLDivElement>(null)
  const { isAuthenticated } = useAuth()
  const [isFav, setIsFav] = useState(false)
  const [favLoading, setFavLoading] = useState(false)

  const { data, isLoading } = useQuery({
    queryKey: ['perfume', id],
    queryFn: () => perfumeAPI.getOne(id!).then(r => r.data),
  })

  // Check favorite status
  useEffect(() => {
    if (isAuthenticated && id) {
      userAPI.checkFavorite(id)
        .then(({ data }) => setIsFav(data.isFavorite))
        .catch(() => {})
    }
  }, [isAuthenticated, id])

  const handleFavorite = async () => {
    if (!isAuthenticated) { toast.error('Sign in to save favorites'); return }
    setFavLoading(true)
    try {
      const { data } = await userAPI.toggleFavorite(id!)
      setIsFav(data.isFavorite)
      toast.success(data.isFavorite ? 'â¤ï¸ Added to favorites' : 'Removed from favorites')
    } catch {
      toast.error('Failed to update favorites')
    } finally {
      setFavLoading(false)
    }
  }

  // â”€â”€ Find Similar: calls ML engine with this perfume's exact profile â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const similarMutation = useMutation({
    mutationFn: (perfume: any) =>
      recommendationAPI.get({
        topNotes: perfume.topNotes || [],
        middleNotes: perfume.middleNotes || [],
        baseNotes: perfume.baseNotes || [],
        family: perfume.olfactoryFamily,
        budget: (() => {
          const p = perfume.price
          if (p < 1000) return 'under_1000'
          if (p < 3000) return '1000_3000'
          if (p < 5000) return '3000_5000'
          return '5000_plus'
        })(),
        longevity: perfume.longevity,
        sillage: perfume.sillage,
        excludeId: perfume._id,   // so it won't recommend itself
      }),
    onSuccess: () => {
      setTimeout(() => {
        similarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 200)
    },
    onError: () => toast.error('Could not fetch similar perfumes. Try again.'),
  })

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 page-container">
        <div className="animate-pulse grid md:grid-cols-2 gap-12">
          <div className="skeleton h-[500px] rounded-3xl" />
          <div className="space-y-4">
            <div className="skeleton h-4 w-1/4" />
            <div className="skeleton h-12 w-2/3" />
            <div className="skeleton h-20 w-full" />
          </div>
        </div>
      </div>
    )
  }

  const perfume = data?.data
  if (!perfume) {
    return (
      <div className="min-h-screen pt-24 text-center">
        <p className="text-silver-dim">Perfume not found.</p>
        <Link to="/discover" className="btn-primary mt-4 inline-block">Back to Discover</Link>
      </div>
    )
  }

  const similarResults: any[] = (similarMutation.data as any)?.data?.data ?? (similarMutation.data as any)?.data ?? []

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="page-container">

        {/* Back */}
        <Link to="/discover" className="inline-flex items-center gap-2 text-silver-dim hover:text-silver text-sm mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Discover
        </Link>

        {/* â”€â”€ Main Info â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="max-w-4xl mx-auto mb-12">

          {/* Details */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex justify-between items-start mb-3">
              {/* Family + badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="tag">{perfume.olfactoryFamily}</span>
                <span className="tag-glass capitalize">{perfume.gender}</span>
                {perfume.isTrending && <span className="tag">ðŸ”¥ Trending</span>}
                {perfume.isFeatured && <span className="tag">â­ Featured</span>}
              </div>
              <div className="glass px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                <span className="text-silver font-semibold text-sm">{perfume.rating?.toFixed(1)}</span>
                <span className="text-silver-dim text-xs">({perfume.reviewCount})</span>
              </div>
            </div>

            <p className="text-silver-dim text-xs uppercase tracking-widest mb-1">{perfume.brand}</p>
            <h1 className="text-4xl md:text-5xl font-black text-silver mb-1 leading-tight">{perfume.name}</h1>
            {perfume.perfumer && perfume.perfumer !== 'Unknown' && (
              <p className="text-silver-dim text-sm mb-4">by {perfume.perfumer}</p>
            )}

            <p className="text-silver-dim leading-relaxed mb-6">{perfume.description}</p>

            {/* Price */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-4xl font-black text-gold-gradient">
                â‚¹{perfume.price?.toLocaleString('en-IN')}
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-silver-dim text-sm">{perfume.concentration}</span>
                {perfume.volume && <span className="text-silver-dim text-sm">{perfume.volume}ml</span>}
              </div>
            </div>

            {/* Characteristics */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              <InfoBadge icon={Clock} label="Longevity" value={perfume.longevity?.replace(/_/g, ' ')} />
              <InfoBadge icon={Wind} label="Sillage" value={perfume.sillage} />
              <InfoBadge icon={Sun} label="Season" value={perfume.season?.join(', ')} />
              <InfoBadge icon={Calendar} label="Launched" value={perfume.launchYear || 'N/A'} />
            </div>

            {/* Notes Pyramid */}
            <div className="glass rounded-2xl p-5 space-y-4 mb-6">
              <h3 className="text-silver font-semibold">Notes Pyramid</h3>
              {[
                { label: 'ðŸ‹ Top Notes', notes: perfume.topNotes },
                { label: 'ðŸŒ¹ Heart Notes', notes: perfume.middleNotes },
                { label: 'ðŸŒ¿ Base Notes', notes: perfume.baseNotes },
              ].map(({ label, notes }) => (
                <div key={label}>
                  <div className="text-silver-dim text-xs mb-2">{label}</div>
                  <div className="flex flex-wrap gap-2">
                    {notes?.map((note: string) => (
                      <span key={note} className="tag-glass">{note}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
                {/* Favorite */}
                <button
                  onClick={handleFavorite}
                  disabled={favLoading}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
                    isFav
                      ? 'bg-red-500/15 border-red-500/40 text-red-400'
                      : 'glass text-silver-muted hover:border-red-500/30 hover:text-red-400'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                  {isFav ? 'Saved' : 'Save'}
                </button>

              <Link
                to={`/compare?a=${perfume._id}`}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium glass hover:border-glass-border-bright hover:text-silver text-silver-muted transition-all"
              >
                <GitCompare className="w-4 h-4" /> Compare
              </Link>

              {/* â”€â”€ FIND SIMILAR â€” calls ML engine directly â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
              <button
                onClick={() => {
                  if (similarMutation.isPending) return
                  if (similarResults.length > 0) {
                    // already loaded â€” just scroll
                    similarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    return
                  }
                  similarMutation.mutate(perfume)
                }}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium btn-primary"
              >
                {similarMutation.isPending ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Finding...</>
                ) : similarResults.length > 0 ? (
                  <><Sparkles className="w-4 h-4" /> View Similar â†“</>
                ) : (
                  <><Sparkles className="w-4 h-4" /> Find Similar</>
                )}
              </button>
            </div>
          </motion.div>
        </div>

        {/* â”€â”€ Price Comparison â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <PriceComparison perfume={perfume} />
        </motion.div>

        {/* â”€â”€ Similar Perfumes (AI Results) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <AnimatePresence>
          {(similarMutation.isPending || similarResults.length > 0) && (
            <motion.div
              ref={similarRef}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.5 }}
              className="mb-12"
            >
              {/* Section Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles className="w-5 h-5 text-gold" />
                    <h2 className="text-2xl font-black text-silver">
                      Similar to <span className="text-gold-gradient">{perfume.name}</span>
                    </h2>
                  </div>
                  <p className="text-silver-dim text-sm">
                    AI-matched by notes, family, longevity &amp; sillage profile
                  </p>
                </div>
                {similarResults.length > 0 && (
                  <button
                    onClick={() => similarMutation.reset()}
                    className="flex items-center gap-1.5 text-xs text-silver-dim hover:text-silver transition-colors glass px-3 py-2 rounded-xl"
                  >
                    <X className="w-3.5 h-3.5" /> Dismiss
                  </button>
                )}
              </div>

              {/* Loading skeletons */}
              {similarMutation.isPending && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="glass-card overflow-hidden">
                      <div className="skeleton h-48 w-full" />
                      <div className="p-4 space-y-3">
                        <div className="skeleton h-3 w-1/3" />
                        <div className="skeleton h-5 w-2/3" />
                        <div className="skeleton h-3 w-full" />
                        <div className="skeleton h-9 w-full mt-2" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Results */}
              {!similarMutation.isPending && similarResults.length > 0 && (
                <>
                  {/* Top match hero card */}
                  {similarResults[0] && (
                    <div className="glass-gold rounded-3xl p-6 mb-6 flex flex-col sm:flex-row gap-6 relative overflow-hidden">
                      <div className="orb orb-gold w-48 h-48 -top-10 -right-10 absolute opacity-50" />
                      <img
                        src={similarResults[0].imageUrl || `https://images.unsplash.com/photo-1541643600914-78b084683702?w=200&h=200&fit=crop`}
                        alt={similarResults[0].name}
                        className="w-full sm:w-36 h-36 object-cover rounded-2xl shrink-0"
                      />
                      <div className="flex-1 relative z-10">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="tag">#1 Closest Match</span>
                          <span className="text-gold font-bold text-xl">
                            {similarResults[0].matchPercent}% match
                          </span>
                        </div>
                        <p className="text-silver-dim text-xs uppercase tracking-widest mb-0.5">
                          {similarResults[0].brand}
                        </p>
                        <h3 className="text-2xl font-black text-silver mb-2">
                          {similarResults[0].name}
                        </h3>
                        {similarResults[0].sharedNotes?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            <span className="text-silver-dim text-xs">Shared notes:</span>
                            {similarResults[0].sharedNotes.map((note: string) => (
                              <span key={note} className="tag">âœ“ {note}</span>
                            ))}
                          </div>
                        )}
                        <div className="flex items-center gap-4">
                          <span className="text-gold font-bold text-lg">
                            â‚¹{similarResults[0].price?.toLocaleString('en-IN')}
                          </span>
                          <Link to={`/perfume/${similarResults[0]._id}`} className="btn-primary text-sm px-5 py-2">
                            View Details â†’
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Remaining results grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {similarResults.slice(1).map((p: any, i: number) => (
                      <motion.div
                        key={p._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <PerfumeCard
                          perfume={p}
                          matchPercent={p.matchPercent}
                          sharedNotes={p.sharedNotes}
                          reasoning={p.reasoning}
                          rank={i + 2}
                        />
                      </motion.div>
                    ))}
                  </div>
                </>
              )}

              {/* No results */}
              {!similarMutation.isPending && similarResults.length === 0 && similarMutation.isSuccess && (
                <div className="text-center py-12 glass rounded-2xl">
                  <div className="text-4xl mb-3">ðŸŒ¸</div>
                  <p className="text-silver font-semibold">No similar fragrances found</p>
                  <p className="text-silver-dim text-sm mt-1">
                    This fragrance has a very unique profile!
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* â”€â”€ Community Reviews â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        {data?.reviews?.length > 0 && (
          <div>
            <h2 className="text-2xl font-black text-silver mb-6">Community Reviews</h2>
            <div className="grid gap-4">
              {data.reviews.map((review: any) => (
                <div key={review._id} className="glass-card p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-apple-blue shadow-[0_0_10px_rgba(10,132,255,0.4)] flex items-center justify-center text-white text-sm font-bold">
                        {review.user?.name?.[0] || '?'}
                      </div>
                      <div>
                        <div className="text-silver text-sm font-medium">{review.user?.name}</div>
                        <div className="text-silver-dim text-xs">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i < review.rating ? 'text-gold fill-gold' : 'text-silver-dim'}`}
                        />
                      ))}
                    </div>
                  </div>
                  {review.title && (
                    <h4 className="text-silver font-medium mb-1">{review.title}</h4>
                  )}
                  <p className="text-silver-dim text-sm leading-relaxed">{review.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PerfumeDetails

```

## frontend\src\pages\Profile\Profile.tsx

```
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

```

## frontend\src\pages\RecommendationWizard\RecommendationWizard.tsx

```
import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMutation } from '@tanstack/react-query'
import { recommendationAPI } from '../../services/api'
import { Link } from 'react-router-dom'
import { Star, ChevronRight, ChevronLeft, Sparkles, Check, Loader2, ExternalLink, RotateCcw } from 'lucide-react'
import PerfumeCard from '../../components/PerfumeCard/PerfumeCard'
import toast from 'react-hot-toast'

// â”€â”€ Types â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
interface WizardForm {
  persona: string
  vibe: string
  style: string
  occasion: string
  climate: string
  budget: number
  notes: string[]
}

// â”€â”€ Step Data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const STEPS = [
  {
    id: 1, title: 'Who are you?', subtitle: 'Your role shapes your fragrance journey',
    field: 'persona',
    options: [
      { id: 'student', emoji: 'ðŸŽ“', label: 'Student', desc: 'Fresh, casual, affordable picks' },
      { id: 'professional', emoji: 'ðŸ’¼', label: 'Professional', desc: 'Polished, office-ready fragrances' },
      { id: 'creative', emoji: 'ðŸŽ¨', label: 'Creative', desc: 'Bold, artistic, unconventional' },
      { id: 'explorer', emoji: 'âœˆï¸', label: 'Explorer', desc: 'Fresh, versatile, travel-ready' },
      { id: 'entrepreneur', emoji: 'ðŸ‘‘', label: 'Entrepreneur', desc: 'Confident, luxury, power scents' },
      { id: 'homemaker', emoji: 'ðŸ¡', label: 'Homemaker', desc: 'Warm, comforting, elegant' },
    ],
  },
  {
    id: 2, title: 'Your Vibe', subtitle: 'How do you carry yourself?',
    field: 'vibe',
    options: [
      { id: 'bold', emoji: 'âš¡', label: 'Bold & Magnetic', desc: 'Strong presence, impossible to ignore' },
      { id: 'romantic', emoji: 'ðŸŒ¸', label: 'Soft & Romantic', desc: 'Gentle, floral, delicate energy' },
      { id: 'fresh', emoji: 'ðŸŒŠ', label: 'Fresh & Clean', desc: 'Light, airy, always approachable' },
      { id: 'mysterious', emoji: 'ðŸ”®', label: 'Dark & Mysterious', desc: 'Deep, complex, intriguing' },
      { id: 'warm', emoji: 'â˜€ï¸', label: 'Warm & Comforting', desc: 'Cozy, sweet, like a warm hug' },
      { id: 'sophisticated', emoji: 'ðŸŽ­', label: 'Cool & Sophisticated', desc: 'Refined, understated elegance' },
    ],
  },
  {
    id: 3, title: 'Your Style', subtitle: 'How would you describe your fashion sense?',
    field: 'style',
    options: [
      { id: 'minimalist', emoji: 'â¬œ', label: 'Minimalist / Clean', desc: 'Less is more, clean lines' },
      { id: 'luxury', emoji: 'ðŸ’Ž', label: 'Luxury / High Fashion', desc: 'Designer labels, premium taste' },
      { id: 'streetwear', emoji: 'ðŸ§¢', label: 'Streetwear / Casual', desc: 'Relaxed, urban, effortless' },
      { id: 'formal', emoji: 'ðŸ‘”', label: 'Formal / Classic', desc: 'Tailored, traditional, timeless' },
      { id: 'bohemian', emoji: 'ðŸª¬', label: 'Bohemian / Artistic', desc: 'Free spirit, earthy, eclectic' },
      { id: 'sporty', emoji: 'ðŸƒ', label: 'Sporty / Active', desc: 'Performance, freshness, movement' },
    ],
  },
  {
    id: 4, title: 'Primary Occasion', subtitle: 'When will you wear this most?',
    field: 'occasion',
    options: [
      { id: 'everyday', emoji: 'â˜•', label: 'Everyday Wear', desc: 'Morning routine to evening' },
      { id: 'office', emoji: 'ðŸ¢', label: 'Office / Work', desc: 'Professional, moderate projection' },
      { id: 'date', emoji: 'ðŸŒ¹', label: 'Date Night', desc: 'Romantic, seductive, memorable' },
      { id: 'events', emoji: 'ðŸŽ‰', label: 'Events & Parties', desc: 'Crowd-pleasing, bold sillage' },
      { id: 'outdoor', emoji: 'ðŸ”ï¸', label: 'Outdoor / Travel', desc: 'Fresh, resilient, versatile' },
      { id: 'gym', emoji: 'ðŸ’ª', label: 'Gym / Sport', desc: 'Clean, light, energetic' },
    ],
  },
  {
    id: 5, title: 'Your Climate', subtitle: "What's the weather usually like where you are?",
    field: 'climate',
    options: [
      { id: 'hot_humid', emoji: 'ðŸŒ´', label: 'Hot & Humid', desc: 'Tropical, monsoon, South Asia' },
      { id: 'hot_dry', emoji: 'ðŸŒµ', label: 'Hot & Dry', desc: 'Desert, Middle East, arid zones' },
      { id: 'mild', emoji: 'ðŸŒ¤ï¸', label: 'Mild & Temperate', desc: 'Pleasant all year round' },
      { id: 'cold', emoji: 'â„ï¸', label: 'Cold & Crisp', desc: 'Winter, mountains, northern regions' },
    ],
  },
]

// â”€â”€ Notes palette â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const POPULAR_NOTES = [
  'Rose', 'Oud', 'Sandalwood', 'Jasmine', 'Vanilla', 'Musk',
  'Bergamot', 'Cedar', 'Amber', 'Patchouli', 'Lavender', 'Vetiver',
  'Citrus', 'Sea Salt', 'Iris', 'Tobacco', 'Leather', 'Coconut',
  'Cherry', 'Coffee', 'Cardamom', 'Ylang Ylang', 'Saffron', 'Peach',
]

const TOTAL_STEPS = 7

// â”€â”€ Theme Background Generator â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const getThemeGradient = (family?: string) => {
  switch (family?.toLowerCase()) {
    case 'floral': return 'radial-gradient(circle at 50% 0%, rgba(255,105,180,0.15) 0%, rgba(0,0,0,0) 70%)'
    case 'woody': return 'radial-gradient(circle at 50% 0%, rgba(139,69,19,0.15) 0%, rgba(0,0,0,0) 70%)'
    case 'oriental': return 'radial-gradient(circle at 50% 0%, rgba(218,165,32,0.15) 0%, rgba(0,0,0,0) 70%)'
    case 'fresh':
    case 'citrus':
    case 'aquatic': return 'radial-gradient(circle at 50% 0%, rgba(0,191,255,0.15) 0%, rgba(0,0,0,0) 70%)'
    case 'aromatic':
    case 'chypre':
    case 'fougÃ¨re': return 'radial-gradient(circle at 50% 0%, rgba(34,139,34,0.15) 0%, rgba(0,0,0,0) 70%)'
    case 'gourmand': return 'radial-gradient(circle at 50% 0%, rgba(210,105,30,0.15) 0%, rgba(0,0,0,0) 70%)'
    default: return 'radial-gradient(circle at 50% 0%, rgba(10,132,255,0.15) 0%, rgba(0,0,0,0) 70%)'
  }
}

// â”€â”€ Reasoning generator â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const buildReasoningPoints = (form: WizardForm) => {
  const points: string[] = []
  const climateLabels: Record<string, string> = { hot_humid: 'tropical/humid', hot_dry: 'hot & dry', mild: 'mild', cold: 'cold' }
  const occasionLabels: Record<string, string> = { everyday: 'daily wear', office: 'office', date: 'date nights', events: 'events', outdoor: 'outdoor', gym: 'gym' }
  const vibeLabels: Record<string, string> = { bold: 'bold personality', romantic: 'romantic nature', fresh: 'fresh energy', mysterious: 'mysterious aura', warm: 'warm character', sophisticated: 'sophisticated taste' }
  if (form.climate) points.push(`Great for ${climateLabels[form.climate] || form.climate} weather`)
  if (form.occasion) points.push(`Perfect for ${occasionLabels[form.occasion] || form.occasion}`)
  if (form.vibe) points.push(`Matches your ${vibeLabels[form.vibe] || form.vibe}`)
  if (form.budget) points.push(`Within your â‚¹${form.budget.toLocaleString('en-IN')} budget`)
  if (form.notes.length > 0) points.push(`Contains your preferred notes (${form.notes.slice(0, 2).join(', ')})`)
  return points
}

// â”€â”€ Profile â†’ ML query mapping â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const buildQuery = (form: WizardForm) => {
  // Family map: vibe Ã— occasion â†’ family
  const familyMap: Record<string, Record<string, string>> = {
    bold:          { everyday: 'Woody', office: 'Aromatic', date: 'Oriental', events: 'Oriental', outdoor: 'Aromatic', gym: 'Fresh' },
    romantic:      { everyday: 'Floral', office: 'Floral', date: 'Floral', events: 'Floral', outdoor: 'Floral', gym: 'Fresh' },
    fresh:         { everyday: 'Fresh', office: 'Citrus', date: 'Aquatic', events: 'Fresh', outdoor: 'Citrus', gym: 'Citrus' },
    mysterious:    { everyday: 'Chypre', office: 'Chypre', date: 'Oriental', events: 'Oriental', outdoor: 'Woody', gym: 'Aromatic' },
    warm:          { everyday: 'Gourmand', office: 'Woody', date: 'Gourmand', events: 'Oriental', outdoor: 'Aromatic', gym: 'Fresh' },
    sophisticated: { everyday: 'Chypre', office: 'Woody', date: 'Chypre', events: 'Floral', outdoor: 'FougÃ¨re', gym: 'Aquatic' },
  }
  const family = familyMap[form.vibe]?.[form.occasion] || 'Fresh'

  // Sillage: bold/mysterious = strong/enormous; others = moderate
  const sillage = ['bold', 'mysterious'].includes(form.vibe)
    ? (form.occasion === 'date' || form.occasion === 'events' ? 'enormous' : 'strong')
    : (form.occasion === 'gym' ? 'intimate' : 'moderate')

  // Longevity
  const longevity = ['everyday', 'gym', 'outdoor'].includes(form.occasion) ? 'moderate' : 'long_lasting'

  // Climate top notes
  const climateNotes: Record<string, string[]> = {
    hot_humid: ['Bergamot', 'Citrus', 'Sea Salt', 'Green Notes', 'Neroli'],
    hot_dry:   ['Oud', 'Rose', 'Amber', 'Sandalwood', 'Saffron'],
    mild:      ['Lavender', 'Cedar', 'Jasmine', 'Vetiver', 'Iris'],
    cold:      ['Vanilla', 'Amber', 'Tonka Bean', 'Musk', 'Tobacco'],
  }
  const topNotes = [...(climateNotes[form.climate] || []).slice(0, 2), ...form.notes.slice(0, 2)]
  const middleNotes = form.notes.slice(2, 4)

  // Gender inference from persona
  const genderMap: Record<string, string> = {
    student: 'unisex', professional: 'unisex', creative: 'unisex',
    explorer: 'unisex', entrepreneur: 'unisex', homemaker: 'unisex',
  }
  const gender = genderMap[form.persona] || 'unisex'

  // Season from climate
  const seasonMap: Record<string, string> = {
    hot_humid: 'summer',
    hot_dry: 'summer',
    mild: 'spring',
    cold: 'winter',
  }
  const season = seasonMap[form.climate] || ''

  return {
    family,
    sillage,
    longevity,
    topNotes,
    middleNotes,
    baseNotes: [] as string[],
    budget: String(form.budget),  // always send as string
    gender,
    season,
  }
}

// â”€â”€ Progress bar â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const StepProgress = ({ current, total }: { current: number; total: number }) => (
  <div className="flex items-center gap-1.5 mb-8">
    {Array.from({ length: total }).map((_, i) => (
      <motion.div
        key={i}
        className={`h-1 rounded-full transition-all duration-500 ${i < current ? 'bg-apple-blue' : i === current ? 'bg-apple-blue/50' : 'bg-white/10'}`}
        style={{ flex: i < current ? 2 : 1 }}
      />
    ))}
  </div>
)

// â”€â”€ Option Card â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const OptionCard = ({ option, selected, onSelect }: { option: any; selected: boolean; onSelect: () => void }) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onSelect}
    className={`relative p-5 rounded-2xl border text-left transition-all duration-200 ${
      selected
        ? 'border-apple-blue bg-apple-blue/10 shadow-[0_0_20px_rgba(10,132,255,0.15)]'
        : 'glass hover:border-white/20'
    }`}
  >
    {selected && (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="absolute top-3 right-3 w-5 h-5 rounded-full bg-apple-blue flex items-center justify-center"
      >
        <Check className="w-3 h-3 text-white" />
      </motion.div>
    )}
    <div className="text-3xl mb-3">{option.emoji}</div>
    <div className="text-silver font-semibold text-sm mb-1">{option.label}</div>
    <div className="text-silver-dim text-xs leading-relaxed">{option.desc}</div>
  </motion.button>
)

// â”€â”€ Results â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const ResultCard = ({ perfume, rank, reasoning }: { perfume: any; rank: number; reasoning: string[] }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: rank * 0.06 }}
    className="glass-card overflow-hidden group"
  >
    <div className="relative p-4 pb-0 flex justify-between items-start">
      {rank === 1 ? (
        <div className="glass px-2.5 py-1 rounded-full text-white text-xs font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> Best Match
        </div>
      ) : <div />}
      <div className="glass px-2.5 py-1 rounded-full border border-apple-blue/30 bg-apple-blue/10">
        <span className="text-apple-blue text-xs font-semibold">{perfume.matchPercent}% match</span>
      </div>
    </div>
    <div className="p-4">
      <p className="text-silver-dim text-[10px] uppercase tracking-widest mb-0.5">{perfume.brand}</p>
      <h3 className="text-silver font-bold text-base mb-1 truncate">{perfume.name}</h3>
      <div className="flex items-center gap-1 mb-3">
        <Star className="w-3 h-3 text-apple-yellow fill-apple-yellow" />
        <span className="text-silver text-xs font-medium">{perfume.rating?.toFixed(1)}</span>
        <span className="text-silver-dim text-xs ml-auto font-semibold text-white">â‚¹{perfume.price?.toLocaleString('en-IN')}</span>
      </div>
      {/* Reasoning bullets */}
      {reasoning.length > 0 && (
        <div className="space-y-1 mb-3 border-t border-white/[0.06] pt-3">
          {reasoning.slice(0, 3).map((r, i) => (
            <div key={i} className="flex items-start gap-1.5 text-[11px] text-silver-dim">
              <Check className="w-3 h-3 text-apple-blue shrink-0 mt-0.5" />
              {r}
            </div>
          ))}
        </div>
      )}
      <Link
        to={`/perfume/${perfume._id}`}
        className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-medium btn-primary"
      >
        View Details <ExternalLink className="w-3.5 h-3.5" />
      </Link>
    </div>
  </motion.div>
)

// â”€â”€ Main Component â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const RecommendationWizard = () => {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<WizardForm>({
    persona: '', vibe: '', style: '', occasion: '', climate: '',
    budget: 5000, notes: [],
  })
  const [results, setResults] = useState<any[]>([])

  const mutation = useMutation({
    mutationFn: () => recommendationAPI.get(buildQuery(form)),
    onSuccess: (res) => {
      const data = (res as any)?.data?.data ?? (res as any)?.data ?? []
      setResults(Array.isArray(data) ? data : [])
      setStep(7)
    },
    onError: () => toast.error('Could not fetch recommendations. Please try again.'),
  })

  const currentStep = STEPS[step]
  const reasoningPoints = useMemo(() => buildReasoningPoints(form), [form])

  const canProceed = () => {
    if (step === 0) return !!form.persona
    if (step === 1) return !!form.vibe
    if (step === 2) return !!form.style
    if (step === 3) return !!form.occasion
    if (step === 4) return !!form.climate
    if (step === 5) return form.budget >= 500
    if (step === 6) return true  // notes are optional
    return false
  }

  const next = () => {
    if (step < 6) setStep(s => s + 1)
    else mutation.mutate()
  }
  const back = () => setStep(s => Math.max(0, s - 1))

  const reset = () => {
    setStep(0)
    setResults([])
    setForm({ persona: '', vibe: '', style: '', occasion: '', climate: '', budget: 5000, notes: [] })
  }

  // â”€â”€ Results view â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  if (step === 7) {
    return (
      <div className="min-h-screen pt-24 pb-16 transition-all duration-1000" style={{ backgroundImage: getThemeGradient(results[0]?.olfactoryFamily) }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-apple-blue" />
                  <h1 className="text-3xl font-black text-silver">Your Fragrance Profile</h1>
                </div>
                <p className="text-silver-dim">
                  AI matched {results.length} fragrances to your {form.vibe} Â· {form.occasion} Â· {form.climate.replace('_', ' ')} profile
                </p>
              </div>
              <button onClick={reset} className="btn-glass flex items-center gap-2 text-sm">
                <RotateCcw className="w-4 h-4" /> Start Over
              </button>
            </div>

            {/* Profile summary */}
            <div className="flex flex-wrap gap-2 mt-4">
              {[
                STEPS[0].options.find(o => o.id === form.persona),
                STEPS[1].options.find(o => o.id === form.vibe),
                STEPS[3].options.find(o => o.id === form.occasion),
                STEPS[4].options.find(o => o.id === form.climate),
              ].filter(Boolean).map((opt, i) => opt && (
                <span key={i} className="tag">{opt.emoji} {opt.label}</span>
              ))}
              <span className="tag">â‚¹{form.budget.toLocaleString('en-IN')} budget</span>
            </div>
          </motion.div>

          {results.length === 0 ? (
            <div className="text-center py-20 glass rounded-3xl">
              <div className="text-5xl mb-4">ðŸŒ¸</div>
              <h2 className="text-silver text-xl font-bold mb-2">No matches found</h2>
              <p className="text-silver-dim mb-6">Try adjusting your budget or preferences</p>
              <button onClick={reset} className="btn-primary">Try Again</button>
            </div>
          ) : (
            <>
              {/* Hero top match */}
              {results[0] && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass rounded-3xl p-6 mb-8 flex flex-col sm:flex-row gap-6 relative overflow-hidden"
                >

                  <div className="flex-1 relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="tag">ðŸ¥‡ #1 Best Match</span>
                      <span className="text-2xl font-black text-apple-blue">{results[0].matchPercent}%</span>
                    </div>
                    <p className="text-silver-dim text-xs uppercase tracking-widest mb-0.5">{results[0].brand}</p>
                    <h2 className="text-3xl font-black text-silver mb-1">{results[0].name}</h2>
                    <p className="text-silver-dim text-sm mb-4 max-w-lg leading-relaxed">{results[0].description}</p>
                    {/* Why this match */}
                    <div className="flex flex-wrap gap-y-1 gap-x-4 mb-4">
                      {reasoningPoints.map((r, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-silver-dim">
                          <Check className="w-3.5 h-3.5 text-apple-blue" /> {r}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 flex-wrap">
                      <span className="text-2xl font-black text-white">â‚¹{results[0].price?.toLocaleString('en-IN')}</span>
                      <Link to={`/perfume/${results[0]._id}`} className="btn-primary text-sm px-6 py-2.5 flex items-center gap-1.5">
                        View Details <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Results grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {results.slice(1).map((p: any, i: number) => (
                  <ResultCard key={p._id} perfume={p} rank={i + 2} reasoning={reasoningPoints} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    )
  }

  // â”€â”€ Wizard steps â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  return (
    <div className="min-h-screen pt-20 pb-16 flex flex-col">
      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 flex-1 flex flex-col justify-center py-8">

        <StepProgress current={step} total={TOTAL_STEPS} />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Step 0â€“4: Persona/option steps */}
            {step < 5 && currentStep && (
              <div>
                <p className="text-silver-dim text-sm mb-1 font-medium">Step {step + 1} of {TOTAL_STEPS}</p>
                <h1 className="text-4xl font-black text-silver mb-1">{currentStep.title}</h1>
                <p className="text-silver-dim mb-8">{currentStep.subtitle}</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {currentStep.options.map(option => (
                    <OptionCard
                      key={option.id}
                      option={option}
                      selected={(form as any)[currentStep.field] === option.id}
                      onSelect={() => setForm(f => ({ ...f, [currentStep.field]: option.id }))}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: Budget slider */}
            {step === 5 && (
              <div>
                <p className="text-silver-dim text-sm mb-1 font-medium">Step 6 of {TOTAL_STEPS}</p>
                <h1 className="text-4xl font-black text-silver mb-1">Your Budget</h1>
                <p className="text-silver-dim mb-10">Set your maximum spend for the perfect fragrance</p>

                {/* Budget display */}
                <div className="glass rounded-2xl p-6 mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-silver-dim text-xs uppercase tracking-wider mb-1">Max Budget</p>
                    <motion.div
                      key={form.budget}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-4xl font-black text-white"
                    >
                      â‚¹{form.budget.toLocaleString('en-IN')}
                    </motion.div>
                  </div>
                  <div className="text-right">
                    <p className="text-silver-dim text-xs mb-1">Category</p>
                    <p className="text-apple-blue font-semibold text-sm">
                      {form.budget < 2000 ? 'Budget' : form.budget < 7000 ? 'Mid-Range' : form.budget < 20000 ? 'Premium' : 'Luxury'}
                    </p>
                  </div>
                </div>

                {/* Slider */}
                <div className="px-1 mb-6">
                  <input
                    type="range" min="500" max="50000" step="500"
                    value={form.budget}
                    onChange={e => setForm(f => ({ ...f, budget: Number(e.target.value) }))}
                    className="w-full cursor-pointer"
                    style={{ accentColor: '#0A84FF' }}
                  />
                  <div className="flex justify-between text-silver-dim text-[11px] mt-2 font-medium">
                    <span>â‚¹500</span>
                    <span>â‚¹25,000</span>
                    <span>â‚¹50,000+</span>
                  </div>
                </div>

                {/* Presets */}
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { label: 'Budget', sub: 'Under â‚¹2k', value: 1500 },
                    { label: 'Mid', sub: 'â‚¹2kâ€“7k', value: 5000 },
                    { label: 'Premium', sub: 'â‚¹7kâ€“20k', value: 15000 },
                    { label: 'Luxury', sub: 'â‚¹20k+', value: 35000 },
                  ].map(({ label, sub, value }) => (
                    <button
                      key={label}
                      onClick={() => setForm(f => ({ ...f, budget: value }))}
                      className={`py-3 px-2 rounded-xl text-center transition-all border ${
                        form.budget === value
                          ? 'border-apple-blue/50 bg-apple-blue/10 text-apple-blue'
                          : 'glass text-silver-dim hover:text-silver hover:border-white/20'
                      }`}
                    >
                      <p className="text-xs font-semibold">{label}</p>
                      <p className="text-[10px] opacity-60 mt-0.5">{sub}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 6: Favourite notes (optional) */}
            {step === 6 && (
              <div>
                <p className="text-silver-dim text-sm mb-1 font-medium">Step 7 of {TOTAL_STEPS}</p>
                <h1 className="text-4xl font-black text-silver mb-1">Favourite Notes</h1>
                <p className="text-silver-dim mb-2">Optional â€” pick notes you love</p>
                <p className="text-silver-dim text-sm mb-6">{form.notes.length} selected</p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_NOTES.map(note => (
                    <motion.button
                      key={note}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setForm(f => ({
                        ...f,
                        notes: f.notes.includes(note) ? f.notes.filter(n => n !== note) : [...f.notes, note],
                      }))}
                      className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${form.notes.includes(note) ? 'border-apple-blue/50 bg-apple-blue/10 text-apple-blue' : 'glass text-silver-dim hover:text-silver hover:border-white/20'}`}
                    >
                      {form.notes.includes(note) && <span className="mr-1">âœ“</span>}{note}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/[0.06]">
          <button
            onClick={back}
            className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full transition-all ${
              step === 0 ? 'invisible' : 'text-silver-dim hover:text-silver hover:bg-white/5'
            }`}
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>

          <div className="text-silver-dim text-xs font-medium">
            <span className="text-apple-blue font-bold">{step + 1}</span> / {TOTAL_STEPS}
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={next}
            disabled={!canProceed() || mutation.isPending}
            className="btn-primary flex items-center gap-2 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {mutation.isPending ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Analysing...</>
            ) : step === 6 ? (
              <><Sparkles className="w-4 h-4" /> Find My Matches</>
            ) : (
              <>Continue <ChevronRight className="w-4 h-4" /></>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export default RecommendationWizard

```

## frontend\src\routes\ProtectedRoute.tsx

```
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingScreen from '../components/LoadingScreen'

interface Props {
  children: React.ReactNode
  adminOnly?: boolean
}

const ProtectedRoute = ({ children, adminOnly = false }: Props) => {
  const { isAuthenticated, isAdmin, isLoading } = useAuth()

  if (isLoading) return <LoadingScreen />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (adminOnly && !isAdmin) return <Navigate to="/" replace />

  return <>{children}</>
}

export default ProtectedRoute

```

## frontend\src\services\api.ts

```
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('pps_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// Handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('pps_token')
      localStorage.removeItem('pps_user')
      window.dispatchEvent(new Event('auth:logout'))
    }
    return Promise.reject(error)
  }
)

// â”€â”€ Auth â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updatePassword: (data: any) => api.put('/auth/update-password', data),
}

// â”€â”€ Perfumes â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const perfumeAPI = {
  getAll: (params?: any) => api.get('/perfumes', { params }),
  getOne: (id: string) => api.get(`/perfumes/${id}`),
  getTrending: () => api.get('/perfumes/trending'),
  getFeatured: () => api.get('/perfumes/featured'),
  getNotes: () => api.get('/perfumes/notes'),
  getBrands: () => api.get('/perfumes/brands'),
  compare: (a: string, b: string) => api.get('/perfumes/compare', { params: { a, b } }),
  addReview: (id: string, data: any) => api.post(`/perfumes/${id}/reviews`, data),
  indianCollections: () => api.get('/perfumes/indian-collections'),
}

// â”€â”€ Recommendations â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const recommendationAPI = {
  get: (data: any) => api.post('/recommendations', data),
  getHistory: (params?: any) => api.get('/recommendations/history', { params }),
}

// â”€â”€ Users â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data: any) => api.put('/users/profile', data),
  getFavorites: (params?: any) => api.get('/users/favorites', { params }),
  toggleFavorite: (perfumeId: string) => api.post(`/users/favorites/${perfumeId}`),
  checkFavorite: (perfumeId: string) => api.get(`/users/favorites/${perfumeId}/check`),
}

// â”€â”€ Admin â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  createPerfume: (data: any) => api.post('/admin/perfumes', data),
  updatePerfume: (id: string, data: any) => api.put(`/admin/perfumes/${id}`, data),
  deletePerfume: (id: string) => api.delete(`/admin/perfumes/${id}`),
  getUsers: (params?: any) => api.get('/admin/users', { params }),
  toggleUser: (id: string) => api.patch(`/admin/users/${id}/toggle`),
}

```

## frontend\src\App.tsx

```
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { AnimatePresence } from 'framer-motion'
import { Suspense, lazy } from 'react'

import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import ProtectedRoute from './routes/ProtectedRoute'
import LoadingScreen from './components/LoadingScreen'

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home/Home'))
const Discover = lazy(() => import('./pages/Discover/Discover'))
const RecommendationWizard = lazy(() => import('./pages/RecommendationWizard/RecommendationWizard'))
const PerfumeDetails = lazy(() => import('./pages/PerfumeDetails/PerfumeDetails'))
const ComparePerfumes = lazy(() => import('./pages/ComparePerfumes/ComparePerfumes'))
const Favorites = lazy(() => import('./pages/Favorites/Favorites'))
const History = lazy(() => import('./pages/History/History'))
const Profile = lazy(() => import('./pages/Profile/Profile'))
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'))
const Admin = lazy(() => import('./pages/Admin/Admin'))
const Login = lazy(() => import('./pages/Auth/Login'))
const Register = lazy(() => import('./pages/Auth/Register'))
const IndianAdvisor = lazy(() => import('./pages/IndianAdvisor/IndianAdvisor'))

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        {/* Aurora background effect */}
        <div className="aurora-bg" aria-hidden="true" />
        

        <div className="relative z-10 min-h-screen flex flex-col">
          <Navbar />

          <main className="flex-1">
            <Suspense fallback={<LoadingScreen />}>
              <AnimatePresence mode="wait">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/discover" element={<Discover />} />
                  <Route path="/wizard" element={<RecommendationWizard />} />
                  <Route path="/perfume/:id" element={<PerfumeDetails />} />
                  <Route path="/compare" element={<ComparePerfumes />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/india" element={<IndianAdvisor />} />

                  {/* Protected Routes */}
                  <Route path="/favorites" element={<ProtectedRoute><Favorites /></ProtectedRoute>} />
                  <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
                  <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                  <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

                  {/* Admin Routes */}
                  <Route path="/admin" element={<ProtectedRoute adminOnly><Admin /></ProtectedRoute>} />
                </Routes>
              </AnimatePresence>
            </Suspense>
          </main>

          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App

```

## frontend\src\index.css

```
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

/* â”€â”€ Base Reset â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
@layer base {
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    @apply text-silver font-sans;
    background-image: 
      url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' opacity='0.15' filter='url(%23noiseFilter)'/%3E%3C/svg%3E"),
      linear-gradient(
        -45deg,
        #151B33, /* Soft Navy */
        #352045, /* Soft Plum */
        #1A3535, /* Soft Teal */
        #3D202B, /* Soft Maroon */
        #151B33  /* Loop back */
      );
    background-size: 200px 200px, 400% 400%;
    animation: ambientMix 20s ease-in-out infinite;
    min-height: 100vh;
    overflow-x: hidden;
  }

  @keyframes ambientMix {
    0% { background-position: 0px 0px, 0% 50%; }
    50% { background-position: 0px 0px, 100% 50%; }
    100% { background-position: 0px 0px, 0% 50%; }
  }

  ::selection {
    background: rgba(10, 132, 255, 0.3); /* Apple Blue */
    color: #FFFFFF;
  }

  ::-webkit-scrollbar {
    width: 6px;
  }

  ::-webkit-scrollbar-track {
    background: #000000;
  }

  ::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.4);
    border-radius: 3px;
  }

  /* â”€â”€ Force all native <select> to match dark theme â”€â”€ */
  select {
    background: rgba(255, 255, 255, 0.08) !important;
    color: #FFFFFF !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    border-radius: 12px !important;
    padding: 10px 16px !important;
    appearance: none !important;
    -webkit-appearance: none !important;
    font-size: 14px !important;
    outline: none !important;
    cursor: pointer !important;
    backdrop-filter: blur(40px) !important;
    -webkit-backdrop-filter: blur(40px) !important;
  }

  select option {
    background: #1C1C1E !important;
    color: #FFFFFF !important;
  }

  select:focus {
    border-color: rgba(10, 132, 255, 0.8) !important;
    box-shadow: 0 0 0 3px rgba(10, 132, 255, 0.2) !important;
  }

  /* â”€â”€ Range input styling â”€â”€ */
  input[type='range'] {
    -webkit-appearance: none;
    appearance: none;
    background: transparent;
    cursor: pointer;
    width: 100%;
  }

  input[type='range']::-webkit-slider-track {
    height: 6px;
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.1);
  }

  input[type='range']::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #FFFFFF;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    border: none;
    cursor: grab;
    transition: transform 0.1s;
  }

  input[type='range']::-webkit-slider-thumb:active {
    cursor: grabbing;
    transform: scale(1.1);
  }

  input[type='range']::-moz-range-track {
    height: 6px;
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.1);
  }

  input[type='range']::-moz-range-thumb {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #FFFFFF;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    border: none;
    cursor: pointer;
  }

}

/* â”€â”€ Component Classes â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
@layer components {

  /* Glass Panel */
  .glass {
    background: rgba(255, 255, 255, 0.04);
    backdrop-filter: blur(40px);
    -webkit-backdrop-filter: blur(40px);
    border: 1px solid rgba(255, 255, 255, 0.10);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05);
  }

  .glass-card {
    background: rgba(28, 28, 30, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 20px;
    transition: all 0.3s ease;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
  }

  .glass-card:hover {
    background: rgba(44, 44, 46, 0.9);
    border-color: rgba(255, 255, 255, 0.12);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
    transform: translateY(-4px);
  }

  .glass-gold {
    @apply bg-[#1C1C1E] border border-white/10 shadow-glass rounded-3xl transition-all duration-300;
  }

  .glass-gold:hover {
    @apply bg-[#2C2C2E] border-white/20 shadow-card-hover;
  }

  /* Buttons */
  .btn-primary {
    @apply relative overflow-hidden px-7 py-3 rounded-full font-semibold text-white;
    background: #0A84FF;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 4px 16px rgba(10, 132, 255, 0.35);
  }

  .btn-primary:hover {
    background: #1A8FFF;
    transform: translateY(-1px);
    box-shadow: 0 8px 28px rgba(10, 132, 255, 0.5);
  }

  .btn-primary:active {
    transform: scale(0.97);
    background: #0070E0;
  }

  .btn-glass {
    @apply px-5 py-2.5 rounded-full font-medium text-sm text-silver-muted;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.10);
    backdrop-filter: blur(20px);
    transition: all 0.2s ease;
  }

  .btn-glass:hover {
    background: rgba(255, 255, 255, 0.10);
    border-color: rgba(255, 255, 255, 0.20);
    color: #F8F8F8;
  }

  .btn-gold-outline {
    @apply px-6 py-3 rounded-full font-medium bg-[#1C1C1E] text-white;
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .btn-gold-outline:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.25);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }

  /* Input */
  .input-glass {
    @apply bg-[#1C1C1E] rounded-xl px-4 py-3 text-silver w-full;
    border: 1px solid rgba(255, 255, 255, 0.1);
    outline: none;
    transition: all 0.3s ease;
    color: #FFFFFF;
  }

  .input-glass::placeholder {
    color: #98989D;
  }

  .input-glass:focus {
    border-color: rgba(10, 132, 255, 0.8);
    box-shadow: 0 0 0 3px rgba(10, 132, 255, 0.2);
  }

  /* Gold text gradient (deprecated) */
  .text-gold-gradient {
    @apply text-white font-semibold;
  }

  /* Aurora background */
  .aurora-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
  }

  .aurora-bg::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -20%;
    width: 60%;
    height: 80%;
    background: radial-gradient(ellipse, rgba(10, 132, 255, 0.05) 0%, transparent 70%);
    animation: aurora 20s ease infinite;
    filter: blur(80px);
  }

  .aurora-bg::after {
    content: '';
    position: absolute;
    bottom: -30%;
    right: -20%;
    width: 50%;
    height: 70%;
    background: radial-gradient(ellipse, rgba(255, 255, 255, 0.03) 0%, transparent 70%);
    animation: aurora 25s ease infinite reverse;
    filter: blur(100px);
  }

  /* Skeleton loader */
  .skeleton {
    background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.8s infinite;
    border-radius: 8px;
  }

  /* Score ring */
  .score-ring {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Tag pill */
  .tag {
    @apply text-xs px-3 py-1 rounded-full font-medium;
    background: rgba(10, 132, 255, 0.12);
    border: 1px solid rgba(10, 132, 255, 0.25);
    color: rgba(100, 180, 255, 0.9);
  }

  .tag-glass {
    @apply text-xs px-3 py-1 rounded-full font-medium;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: rgba(248, 248, 248, 0.7);
  }

  /* Page wrapper */
  .page-container {
    @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
  }

  /* Section spacing */
  .section {
    @apply py-16 md:py-24;
  }

  /* Noise texture overlay */
  .noise-overlay {
    position: fixed;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    opacity: 0.025;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
  }

  /* Gradient orbs */
  .orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    pointer-events: none;
    animation: float 8s ease-in-out infinite;
  }

  .orb-gold {
    background: radial-gradient(circle, rgba(214, 179, 112, 0.15) 0%, transparent 70%);
  }

  .orb-purple {
    background: radial-gradient(circle, rgba(130, 90, 200, 0.08) 0%, transparent 70%);
  }

  /* Scroll indicator */
  @keyframes scrollBounce {
    0%, 100% { transform: translateY(0); opacity: 1; }
    50% { transform: translateY(8px); opacity: 0.5; }
  }

  .scroll-indicator {
    animation: scrollBounce 2s ease-in-out infinite;
  }
}

/* â”€â”€ Utilities â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
@layer utilities {
  .text-balance {
    text-wrap: balance;
  }

  .blur-reveal {
    animation: blurIn 0.8s ease forwards;
  }

  .delay-100 { animation-delay: 100ms; }
  .delay-200 { animation-delay: 200ms; }
  .delay-300 { animation-delay: 300ms; }
  .delay-400 { animation-delay: 400ms; }
  .delay-500 { animation-delay: 500ms; }
  .delay-600 { animation-delay: 600ms; }
  .delay-700 { animation-delay: 700ms; }
  .delay-800 { animation-delay: 800ms; }
}

```

## frontend\src\main.tsx

```
import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 2,
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'rgba(17,17,19,0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: '#F8F8F8',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#D6B370', secondary: '#090909' },
          },
          error: {
            iconTheme: { primary: '#ff6b6b', secondary: '#090909' },
          },
        }}
      />
    </QueryClientProvider>
  </React.StrictMode>,
)

```

## frontend\src\vite-env.d.ts

```
/// <reference types="vite/client" />

```

## backend\src\config\db.js

```
const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    logger.info(`âœ… MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    logger.error(`âŒ MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

mongoose.connection.on('disconnected', () => {
  logger.warn('âš ï¸  MongoDB disconnected');
});

mongoose.connection.on('error', (err) => {
  logger.error(`MongoDB error: ${err.message}`);
});

module.exports = connectDB;

```

## backend\src\controllers\adminController.js

```
const Perfume = require('../models/Perfume');
const User = require('../models/User');
const RecommendationHistory = require('../models/RecommendationHistory');
const Review = require('../models/Review');

// @desc    Admin dashboard stats
// @route   GET /api/admin/stats
// @access  Admin
const getStats = async (req, res, next) => {
  try {
    const [totalPerfumes, totalUsers, totalRecommendations, totalReviews] = await Promise.all([
      Perfume.countDocuments({ isActive: true }),
      User.countDocuments({ isActive: true }),
      RecommendationHistory.countDocuments(),
      Review.countDocuments(),
    ]);

    // Top families
    const familyStats = await Perfume.aggregate([
      { $group: { _id: '$olfactoryFamily', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Most viewed perfumes
    const topPerfumes = await Perfume.find().sort('-viewCount').limit(10).select('name brand viewCount rating');

    // Recent users
    const recentUsers = await User.find().sort('-createdAt').limit(5).select('name email createdAt role');

    // Recommendation trends (last 7 days)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentRecs = await RecommendationHistory.countDocuments({ createdAt: { $gte: sevenDaysAgo } });

    res.status(200).json({
      success: true,
      data: {
        overview: { totalPerfumes, totalUsers, totalRecommendations, totalReviews },
        familyStats,
        topPerfumes,
        recentUsers,
        recentRecs,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create perfume (admin)
// @route   POST /api/admin/perfumes
// @access  Admin
const createPerfume = async (req, res, next) => {
  try {
    const perfume = await Perfume.create(req.body);
    res.status(201).json({ success: true, data: perfume });
  } catch (error) {
    next(error);
  }
};

// @desc    Update perfume (admin)
// @route   PUT /api/admin/perfumes/:id
// @access  Admin
const updatePerfume = async (req, res, next) => {
  try {
    const perfume = await Perfume.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!perfume) return res.status(404).json({ success: false, message: 'Perfume not found' });
    res.status(200).json({ success: true, data: perfume });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete perfume (soft delete)
// @route   DELETE /api/admin/perfumes/:id
// @access  Admin
const deletePerfume = async (req, res, next) => {
  try {
    const perfume = await Perfume.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!perfume) return res.status(404).json({ success: false, message: 'Perfume not found' });
    res.status(200).json({ success: true, message: 'Perfume deactivated successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users (admin)
// @route   GET /api/admin/users
// @access  Admin
const getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const query = {};
    if (search) query.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];

    const users = await User.find(query)
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await User.countDocuments(query);

    res.status(200).json({ success: true, count: users.length, total, data: users });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle user active status
// @route   PATCH /api/admin/users/:id/toggle
// @access  Admin
const toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save({ validateBeforeSave: false });
    res.status(200).json({ success: true, isActive: user.isActive });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats, createPerfume, updatePerfume, deletePerfume, getUsers, toggleUserStatus };

```

## backend\src\controllers\authController.js

```
const User = require('../models/User');
const { validationResult } = require('express-validator');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, email, password, genderPreference, budgetPreference } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const user = await User.create({ name, email, password, genderPreference, budgetPreference });
    const token = user.generateToken();

    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        genderPreference: user.genderPreference,
        budgetPreference: user.budgetPreference,
        favoriteNotes: user.favoriteNotes,
        favoriteFamilies: user.favoriteFamilies,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    if (!user.isActive) {
      return res.status(403).json({ success: false, message: 'Account has been deactivated' });
    }

    const token = user.generateToken();
    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        genderPreference: user.genderPreference,
        budgetPreference: user.budgetPreference,
        favoriteNotes: user.favoriteNotes,
        favoriteFamilies: user.favoriteFamilies,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
};

// @desc    Update password
// @route   PUT /api/auth/update-password
// @access  Private
const updatePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');

    if (!(await user.matchPassword(currentPassword))) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }

    user.password = newPassword;
    await user.save();

    const token = user.generateToken();
    res.status(200).json({ success: true, message: 'Password updated successfully', token });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getMe, updatePassword };

```

## backend\src\controllers\perfumeController.js

```
const Perfume = require('../models/Perfume');
const Review = require('../models/Review');

// @desc    Get all perfumes (with filtering, search, pagination)
// @route   GET /api/perfumes
// @access  Public
const getPerfumes = async (req, res, next) => {
  try {
    const {
      page = 1, limit = 20, search, family, gender, priceRange,
      longevity, sillage, season, country, sort = '-rating', featured, trending,
    } = req.query;

    const query = { isActive: { $ne: false } };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }
    if (family) query.olfactoryFamily = family;
    if (gender) query.gender = gender;
    if (country) query.country = country;
    if (priceRange) {
      if (priceRange === 'under_1000') query.price = { $lt: 1000 };
      else if (priceRange === '1000_3000') query.price = { $gte: 1000, $lt: 3000 };
      else if (priceRange === '3000_5000') query.price = { $gte: 3000, $lt: 5000 };
      else if (priceRange === '5000_plus') query.price = { $gte: 5000 };
    }
    if (longevity) query.longevity = longevity;
    if (sillage) query.sillage = sillage;
    if (season) query.season = { $in: [season] };
    if (featured === 'true') query.isFeatured = true;
    if (trending === 'true') query.isTrending = true;

    const total = await Perfume.countDocuments(query);
    const perfumes = await Perfume.find(query)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select('-metadataSoup');

    res.status(200).json({
      success: true,
      count: perfumes.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: perfumes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single perfume
// @route   GET /api/perfumes/:id
// @access  Public
const getPerfume = async (req, res, next) => {
  try {
    const perfume = await Perfume.findById(req.params.id).select('-metadataSoup');
    if (!perfume) {
      return res.status(404).json({ success: false, message: 'Perfume not found' });
    }
    // Increment view count
    await Perfume.findByIdAndUpdate(req.params.id, { $inc: { viewCount: 1 } });

    const reviews = await Review.find({ perfume: perfume._id })
      .populate('user', 'name avatar')
      .sort('-createdAt')
      .limit(10);

    res.status(200).json({ success: true, data: perfume, reviews });
  } catch (error) {
    next(error);
  }
};

// @desc    Get trending perfumes
// @route   GET /api/perfumes/trending
// @access  Public
const getTrending = async (req, res, next) => {
  try {
    const perfumes = await Perfume.find({ isTrending: true })
      .sort('-viewCount -rating')
      .limit(12)
      .select('-metadataSoup');
    res.status(200).json({ success: true, data: perfumes });
  } catch (error) {
    next(error);
  }
};

// @desc    Get featured perfumes
// @route   GET /api/perfumes/featured
// @access  Public
const getFeatured = async (req, res, next) => {
  try {
    const perfumes = await Perfume.find({ isFeatured: true })
      .sort('-rating')
      .limit(8)
      .select('-metadataSoup');
    res.status(200).json({ success: true, data: perfumes });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all unique notes
// @route   GET /api/perfumes/notes
// @access  Public
const getAllNotes = async (req, res, next) => {
  try {
    const topNotes = await Perfume.distinct('topNotes');
    const middleNotes = await Perfume.distinct('middleNotes');
    const baseNotes = await Perfume.distinct('baseNotes');
    const allNotes = [...new Set([...topNotes, ...middleNotes, ...baseNotes])].sort();
    res.status(200).json({ success: true, data: { topNotes, middleNotes, baseNotes, allNotes } });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all unique brands
// @route   GET /api/perfumes/brands
// @access  Public
const getBrands = async (req, res, next) => {
  try {
    const brands = await Perfume.distinct('brand');
    res.status(200).json({ success: true, data: brands.sort() });
  } catch (error) {
    next(error);
  }
};

// @desc    Compare two perfumes
// @route   GET /api/perfumes/compare?a=id&b=id
// @access  Public
const comparePerfumes = async (req, res, next) => {
  try {
    const { a, b } = req.query;
    if (!a || !b) {
      return res.status(400).json({ success: false, message: 'Two perfume IDs required' });
    }
    const [perfumeA, perfumeB] = await Promise.all([
      Perfume.findById(a).select('-metadataSoup'),
      Perfume.findById(b).select('-metadataSoup'),
    ]);
    if (!perfumeA || !perfumeB) {
      return res.status(404).json({ success: false, message: 'One or both perfumes not found' });
    }
    // Shared notes analysis
    const allNotesA = new Set([...perfumeA.topNotes, ...perfumeA.middleNotes, ...perfumeA.baseNotes]);
    const allNotesB = new Set([...perfumeB.topNotes, ...perfumeB.middleNotes, ...perfumeB.baseNotes]);
    const sharedNotes = [...allNotesA].filter((n) => allNotesB.has(n));

    res.status(200).json({
      success: true,
      data: { perfumeA, perfumeB, sharedNotes, similarityScore: Math.round((sharedNotes.length / Math.max(allNotesA.size, allNotesB.size)) * 100) },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add review
// @route   POST /api/perfumes/:id/reviews
// @access  Private
const addReview = async (req, res, next) => {
  try {
    const perfume = await Perfume.findById(req.params.id);
    if (!perfume) return res.status(404).json({ success: false, message: 'Perfume not found' });

    const review = await Review.create({ ...req.body, perfume: perfume._id, user: req.user._id });
    res.status(201).json({ success: true, data: review });
  } catch (error) {
    next(error);
  }
};


// @desc    Get Indian fragrance collections
// @route   GET /api/perfumes/indian-collections
// @access  Public
const getIndianCollections = async (req, res, next) => {
  try {
    const base = { isActive: { $ne: false }, country: 'India' };
    const [bestIndian, attars, budget, wedding, trending] = await Promise.all([
      Perfume.find({ ...base, isFeatured: true }).sort('-rating').limit(10).select('-metadataSoup'),
      Perfume.find({ ...base, isAttar: true }).sort('-rating').limit(10).select('-metadataSoup'),
      Perfume.find({ ...base, price: { $lte: 1000 } }).sort('-rating').limit(10).select('-metadataSoup'),
      Perfume.find({ ...base, occasion: { $in: ['wedding', 'diwali', 'eid', 'navratri'] } }).sort('-rating').limit(10).select('-metadataSoup'),
      Perfume.find({ ...base, isTrending: true }).sort('-popularityScore').limit(10).select('-metadataSoup'),
    ]);
    res.status(200).json({
      success: true,
      data: { bestIndian, attars, budget, wedding, trending },
    });
  } catch (error) { next(error); }
};

module.exports = { getPerfumes, getPerfume, getTrending, getFeatured, getAllNotes, getBrands, comparePerfumes, addReview, getIndianCollections };

```

## backend\src\controllers\recommendationController.js

```
const axios = require('axios');
const Perfume = require('../models/Perfume');
const RecommendationHistory = require('../models/RecommendationHistory');
const logger = require('../utils/logger');

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

// @desc    Get recommendations from ML service
// @route   POST /api/recommendations
// @access  Public (saves history if authenticated)
const getRecommendations = async (req, res, next) => {
  try {
    const {
      topNotes = [], middleNotes = [], baseNotes = [],
      family = '', budget = '', longevity = '', sillage = '',
      gender = '', season = '', excludeId = null,
      // India Edition
      city = '', occasion = '', preferIndian = false, preferAttar = false,
    } = req.body;

    if (topNotes.length === 0 && middleNotes.length === 0 && baseNotes.length === 0 && !family) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one note or fragrance family',
      });
    }

    // Call ML microservice
    let mlResponse;
    try {
      mlResponse = await axios.post(`${ML_SERVICE_URL}/recommend`, {
        top_notes: topNotes,
        middle_notes: middleNotes,
        base_notes: baseNotes,
        family,
        budget: budget !== undefined && budget !== '' ? String(budget) : '',
        longevity,
        sillage,
        gender,
        season,
        exclude_id: excludeId || null,
        limit: 20,
        // India Edition
        city: city || '',
        occasion: occasion || '',
        prefer_indian: preferIndian || false,
        prefer_attar: preferAttar || false,
      }, { timeout: 15000 });
    } catch (mlError) {
      logger.error(`ML Service error: ${mlError.message}`);
      // Graceful fallback: simple MongoDB query with progressive relaxation
      return fallbackRecommendations(req, res, { topNotes, middleNotes, baseNotes, family, budget, longevity, sillage, gender });
    }

    const recommendations = mlResponse.data.recommendations;

    // Enrich with full Perfume documents
    const perfumeIds = recommendations
      .map((r) => r.perfume_id)
      .filter((pid) => !excludeId || pid !== excludeId);
    const perfumes = await Perfume.find({ _id: { $in: perfumeIds }, isActive: { $ne: false } }).select('-metadataSoup');

    const enriched = recommendations.map((rec) => {
      const perfume = perfumes.find((p) => p._id.toString() === rec.perfume_id);
      if (!perfume) return null;
      return {
        ...perfume.toJSON(),
        hybridScore: rec.hybrid_score,
        cosineScore: rec.cosine_score,
        jaccardScore: rec.jaccard_score,
        sharedNotes: rec.shared_notes,
        matchPercent: rec.match_percent || Math.round(rec.hybrid_score * 100),
        rank: rec.rank,
        reasoning: rec.reasoning,
        purchaseLinks: perfume.purchaseLinks || [],
      };
    }).filter(Boolean);

    // Save to history if user is authenticated
    if (req.user) {
      await RecommendationHistory.create({
        user: req.user._id,
        query: { topNotes, middleNotes, baseNotes, family, budget, longevity, sillage, gender, season },
        results: enriched.map((r) => ({
          perfume: r._id,
          hybridScore: r.hybridScore,
          cosineScore: r.cosineScore,
          jaccardScore: r.jaccardScore,
          sharedNotes: r.sharedNotes,
          rank: r.rank,
        })),
      });
    }

    res.status(200).json({
      success: true,
      count: enriched.length,
      data: enriched,
      query: { topNotes, middleNotes, baseNotes, family, budget, longevity, sillage, gender, season },
    });
  } catch (error) {
    next(error);
  }
};

// Fallback when ML service is unavailable
const fallbackRecommendations = async (req, res, params) => {
  const { topNotes, middleNotes, baseNotes, family, gender } = params;
  let query = { isActive: { $ne: false } };

  // Progressive relaxation in pure Mongo
  if (family) query.olfactoryFamily = family;
  if (gender && gender !== 'any') query.gender = { $in: [gender, 'unisex'] };

  let perfumes = await Perfume.find(query).sort('-rating -popularityScore').limit(20).select('-metadataSoup');

  // If too restrictive, widen
  if (perfumes.length < 5) {
    perfumes = await Perfume.find({ isActive: { $ne: false } }).sort('-rating').limit(20).select('-metadataSoup');
  }

  const topNotesArr = topNotes || [];
  const middleNotesArr = middleNotes || [];
  const baseNotesArr = baseNotes || [];

  const enriched = perfumes.map((p, i) => ({
    ...p.toJSON(),
    hybridScore: Math.max(0.3, 0.9 - i * 0.03),
    matchPercent: Math.max(30, 90 - i * 3),
    sharedNotes: [...p.topNotes, ...p.middleNotes, ...p.baseNotes].filter((n) =>
      [...topNotesArr, ...middleNotesArr, ...baseNotesArr].includes(n)
    ),
    rank: i + 1,
    reasoning: `Recommended based on overall ratings and fragrance profile`,
    purchaseLinks: p.purchaseLinks || [],
  }));

  return res.status(200).json({
    success: true,
    fallback: true,
    count: enriched.length,
    data: enriched,
  });
};

// @desc    Get recommendation history
// @route   GET /api/recommendations/history
// @access  Private
const getHistory = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const history = await RecommendationHistory.find({ user: req.user._id })
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('results.perfume', 'name brand imageUrl rating price');

    const total = await RecommendationHistory.countDocuments({ user: req.user._id });

    res.status(200).json({
      success: true,
      count: history.length,
      total,
      page: Number(page),
      data: history,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getRecommendations, getHistory };

```

## backend\src\controllers\userController.js

```
const User = require('../models/User');
const Favorite = require('../models/Favorites');
const Perfume = require('../models/Perfume');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getProfile = async (req, res) => {
  res.status(200).json({ success: true, data: req.user });
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res, next) => {
  try {
    const allowedFields = ['name', 'bio', 'avatar', 'favoriteNotes', 'favoriteFamilies', 'genderPreference', 'budgetPreference', 'seasonPreference'];
    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user favorites
// @route   GET /api/users/favorites
// @access  Private
const getFavorites = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const favorites = await Favorite.find({ user: req.user._id })
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('perfume', '-metadataSoup');

    const total = await Favorite.countDocuments({ user: req.user._id });
    res.status(200).json({ success: true, count: favorites.length, total, data: favorites });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle favorite
// @route   POST /api/users/favorites/:perfumeId
// @access  Private
const toggleFavorite = async (req, res, next) => {
  try {
    const { perfumeId } = req.params;
    const perfume = await Perfume.findById(perfumeId);
    if (!perfume) return res.status(404).json({ success: false, message: 'Perfume not found' });

    const existing = await Favorite.findOne({ user: req.user._id, perfume: perfumeId });
    if (existing) {
      await existing.deleteOne();
      return res.status(200).json({ success: true, isFavorite: false, message: 'Removed from favorites' });
    }

    await Favorite.create({ user: req.user._id, perfume: perfumeId });
    res.status(201).json({ success: true, isFavorite: true, message: 'Added to favorites' });
  } catch (error) {
    next(error);
  }
};

// @desc    Check if perfume is favorited
// @route   GET /api/users/favorites/:perfumeId/check
// @access  Private
const checkFavorite = async (req, res, next) => {
  try {
    const favorite = await Favorite.findOne({ user: req.user._id, perfume: req.params.perfumeId });
    res.status(200).json({ success: true, isFavorite: !!favorite });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, updateProfile, getFavorites, toggleFavorite, checkFavorite };

```

## backend\src\middleware\auth.js

```
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized to access this route' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Role '${req.user.role}' is not authorized to access this route`,
      });
    }
    next();
  };
};

const optionalAuth = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
    } catch (_) {
      req.user = null;
    }
  }
  next();
};

module.exports = { protect, authorize, optionalAuth };

```

## backend\src\middleware\errorHandler.js

```
const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue)[0];
    message = `Duplicate value for field: ${field}. Please use another value.`;
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token. Please log in again.';
  }

  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Your token has expired. Please log in again.';
  }

  logger.error(`${statusCode} â€” ${message} | ${req.method} ${req.originalUrl}`);

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;

```

## backend\src\middleware\rateLimiter.js

```
const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 2000,                 // raised from 200 â€” cards + favorites checks add up
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.ip === '::1' || req.ip === '127.0.0.1', // skip localhost entirely
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes.',
  },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again after 15 minutes.',
  },
  skipSuccessfulRequests: true,
});

const recommendationLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60,
  skip: (req) => req.ip === '::1' || req.ip === '127.0.0.1', // skip localhost
  message: {
    success: false,
    message: 'Too many recommendation requests, please slow down.',
  },
});

module.exports = { apiLimiter, authLimiter, recommendationLimiter };

```

## backend\src\models\Favorites.js

```
const mongoose = require('mongoose');

const FavoriteSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    perfume: { type: mongoose.Schema.Types.ObjectId, ref: 'Perfume', required: true },
  },
  { timestamps: true }
);

FavoriteSchema.index({ user: 1, perfume: 1 }, { unique: true });
FavoriteSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Favorite', FavoriteSchema);

```

## backend\src\models\Perfume.js

```
const mongoose = require('mongoose');

const PerfumeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Perfume name is required'],
      trim: true,
      index: true,
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true,
      index: true,
    },
    perfumer: { type: String, default: 'Unknown' },
    description: { type: String, default: '' },
    // Olfactory Classification
    olfactoryFamily: {
      type: String,
      required: true,
      enum: ['Woody', 'Floral', 'Oriental', 'Fresh', 'Aromatic', 'Citrus', 'FougÃ¨re', 'Chypre', 'Gourmand', 'Aquatic', 'Spicy', 'Powdery'],
      index: true,
    },
    subFamily: { type: String, default: '' },
    // Notes Pyramid
    topNotes: [{ type: String, index: true }],
    middleNotes: [{ type: String, index: true }],
    baseNotes: [{ type: String, index: true }],
    accords: [{ type: String }],
    // Characteristics
    gender: {
      type: String,
      enum: ['masculine', 'feminine', 'unisex', 'any'],
      default: 'unisex',
      index: true,
    },
    season: [{
      type: String,
      enum: ['spring', 'summer', 'fall', 'winter'],
    }],
    occasion: [{ type: String }],
    longevity: {
      type: String,
      enum: ['weak', 'moderate', 'long_lasting', 'eternal', ''],
      default: 'moderate',
    },
    sillage: {
      type: String,
      enum: ['intimate', 'moderate', 'strong', 'enormous', ''],
      default: 'moderate',
    },
    // Commercial Info
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    priceRange: {
      type: String,
      enum: ['under_1000', '1000_3000', '3000_5000', '5000_plus'],
    },
    concentration: {
      type: String,
      enum: ['EdP', 'EdT', 'EdC', 'Parfum', 'Extrait', 'Cologne', 'EDP', 'EDT'],
      default: 'EDP',
    },
    volume: { type: Number, default: 100 }, // ml
    launchYear: { type: Number },
    // Ratings
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    popularityScore: { type: Number, default: 0 },
    // Media
    imageUrl: { type: String, default: '' },
    // Purchase Links
    purchaseLinks: [
      {
        storeName: String,
        price: Number,
        url: String,
      }
    ],
    // Metadata soup for ML (auto-generated)
    metadataSoup: { type: String, index: 'text' },
    // Admin flags
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: false },
    viewCount: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Pre-save: auto-generate priceRange and metadataSoup
PerfumeSchema.pre('save', function (next) {
  // Price range
  if (this.price < 1000) this.priceRange = 'under_1000';
  else if (this.price < 3000) this.priceRange = '1000_3000';
  else if (this.price < 5000) this.priceRange = '3000_5000';
  else this.priceRange = '5000_plus';

  // Metadata soup for ML vectorizer
  const parts = [
    this.name,
    this.brand,
    ...this.topNotes,
    ...this.middleNotes,
    ...this.baseNotes,
    this.olfactoryFamily,
    this.subFamily || '',
    ...(this.accords || []),
    this.gender,
    ...(this.season || []),
    ...(this.occasion || []),
  ];
  this.metadataSoup = parts.join(' ').toLowerCase().replace(/[^a-z0-9 ]/g, '');

  next();
});

// Indexes
PerfumeSchema.index({ name: 'text', brand: 'text', description: 'text', metadataSoup: 'text' });
PerfumeSchema.index({ olfactoryFamily: 1, gender: 1, priceRange: 1 });
PerfumeSchema.index({ rating: -1, popularityScore: -1 });
PerfumeSchema.index({ isFeatured: 1, isTrending: 1 });

module.exports = mongoose.model('Perfume', PerfumeSchema);

```

## backend\src\models\RecommendationHistory.js

```
const mongoose = require('mongoose');

const RecommendationHistorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    query: {
      topNotes: [String],
      middleNotes: [String],
      baseNotes: [String],
      family: String,
      budget: String,
      longevity: String,
      sillage: String,
      gender: String,
      season: String,
    },
    results: [
      {
        perfume: { type: mongoose.Schema.Types.ObjectId, ref: 'Perfume' },
        hybridScore: Number,
        cosineScore: Number,
        jaccardScore: Number,
        sharedNotes: [String],
        rank: Number,
      },
    ],
    sessionId: { type: String },
  },
  { timestamps: true }
);

RecommendationHistorySchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('RecommendationHistory', RecommendationHistorySchema);

```

## backend\src\models\Review.js

```
const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema(
  {
    perfume: { type: mongoose.Schema.Types.ObjectId, ref: 'Perfume', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, maxlength: 200 },
    body: { type: String, maxlength: 2000 },
    longevity: { type: String, enum: ['weak', 'moderate', 'long_lasting', 'eternal'] },
    sillage: { type: String, enum: ['intimate', 'moderate', 'strong', 'enormous'] },
    season: [{ type: String }],
    occasion: [{ type: String }],
    helpful: { type: Number, default: 0 },
    isVerifiedPurchase: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// One review per user per perfume
ReviewSchema.index({ perfume: 1, user: 1 }, { unique: true });

// Update perfume rating on save
ReviewSchema.post('save', async function () {
  const Perfume = mongoose.model('Perfume');
  const stats = await mongoose.model('Review').aggregate([
    { $match: { perfume: this.perfume } },
    { $group: { _id: '$perfume', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  if (stats.length > 0) {
    await Perfume.findByIdAndUpdate(this.perfume, {
      rating: Math.round(stats[0].avgRating * 10) / 10,
      reviewCount: stats[0].count,
    });
  }
});

module.exports = mongoose.model('Review', ReviewSchema);

```

## backend\src\models\User.js

```
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    avatar: {
      type: String,
      default: '',
    },
    bio: {
      type: String,
      maxlength: [500, 'Bio cannot exceed 500 characters'],
      default: '',
    },
    // Preference Profile
    favoriteNotes: [{ type: String }],
    favoriteFamilies: [{ type: String }],
    genderPreference: {
      type: String,
      enum: ['masculine', 'feminine', 'unisex', 'any'],
      default: 'any',
    },
    budgetPreference: {
      type: String,
      enum: ['under_1000', '1000_3000', '3000_5000', '5000_plus', 'any'],
      default: 'any',
    },
    seasonPreference: [{ type: String }],
    // Account management
    isActive: { type: Boolean, default: true },
    lastLogin: { type: Date },
    resetPasswordToken: { type: String },
    resetPasswordExpire: { type: Date },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Hash password before saving
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare entered password with hashed password
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Generate JWT token
UserSchema.methods.generateToken = function () {
  return jwt.sign({ id: this._id, role: this.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

// Generate password reset token
UserSchema.methods.generateResetToken = function () {
  const crypto = require('crypto');
  const resetToken = crypto.randomBytes(32).toString('hex');
  this.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  this.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 10 minutes
  return resetToken;
};

// Virtual: favorites count
UserSchema.virtual('favoritesCount', {
  ref: 'Favorite',
  localField: '_id',
  foreignField: 'user',
  count: true,
});

module.exports = mongoose.model('User', UserSchema);

```

## backend\src\routes\admin.js

```
const express = require('express');
const router = express.Router();
const {
  getStats, createPerfume, updatePerfume, deletePerfume, getUsers, toggleUserStatus,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.post('/perfumes', createPerfume);
router.put('/perfumes/:id', updatePerfume);
router.delete('/perfumes/:id', deletePerfume);
router.get('/users', getUsers);
router.patch('/users/:id/toggle', toggleUserStatus);

module.exports = router;

```

## backend\src\routes\auth.js

```
const express = require('express');
const router = express.Router();
const { register, login, getMe, updatePassword } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/update-password', protect, updatePassword);

module.exports = router;

```

## backend\src\routes\perfumes.js

```
const express = require('express');
const router = express.Router();
const {
  getPerfumes, getPerfume, getTrending, getFeatured,
  getAllNotes, getBrands, comparePerfumes, addReview, getIndianCollections,
} = require('../controllers/perfumeController');
const { protect, optionalAuth } = require('../middleware/auth');

router.get('/', getPerfumes);
router.get('/trending', getTrending);
router.get('/featured', getFeatured);
router.get('/notes', getAllNotes);
router.get('/brands', getBrands);
router.get('/compare', comparePerfumes);
router.get('/indian-collections', getIndianCollections);
router.get('/:id', optionalAuth, getPerfume);
router.post('/:id/reviews', protect, addReview);

module.exports = router;

```

## backend\src\routes\recommendations.js

```
const express = require('express');
const router = express.Router();
const { getRecommendations, getHistory } = require('../controllers/recommendationController');
const { protect, optionalAuth } = require('../middleware/auth');
const { recommendationLimiter } = require('../middleware/rateLimiter');

router.post('/', recommendationLimiter, optionalAuth, getRecommendations);
router.get('/history', protect, getHistory);

module.exports = router;

```

## backend\src\routes\users.js

```
const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getFavorites, toggleFavorite, checkFavorite } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/favorites', getFavorites);
router.post('/favorites/:perfumeId', toggleFavorite);
router.get('/favorites/:perfumeId/check', checkFavorite);

module.exports = router;

```

## backend\src\utils\logger.js

```
const winston = require('winston');

const logger = winston.createLogger({
  level: process.env.NODE_ENV === 'production' ? 'warn' : 'debug',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.colorize(),
    winston.format.printf(({ timestamp, level, message }) => {
      return `[${timestamp}] ${level}: ${message}`;
    })
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
});

module.exports = logger;

```

## backend\src\server.js

```
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const mongoSanitize = require('express-mongo-sanitize');

const connectDB = require('./config/db');
const logger = require('./utils/logger');
const errorHandler = require('./middleware/errorHandler');
const rateLimiter = require('./middleware/rateLimiter');

// Route imports
const authRoutes = require('./routes/auth');
const perfumeRoutes = require('./routes/perfumes');
const recommendationRoutes = require('./routes/recommendations');
const userRoutes = require('./routes/users');
const adminRoutes = require('./routes/admin');

const app = express();

// Connect to MongoDB
connectDB();

// â”€â”€ Security Middleware â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));
app.use(mongoSanitize());

// â”€â”€ CORS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.use(cors({
  origin: [process.env.CLIENT_URL || 'http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// â”€â”€ Body Parsing â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// â”€â”€ Compression â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.use(compression());

// â”€â”€ Logging â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('combined', {
    stream: { write: (message) => logger.info(message.trim()) },
  }));
}

// â”€â”€ Rate Limiting â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.use('/api/', rateLimiter.apiLimiter);
app.use('/api/auth/', rateLimiter.authLimiter);

// â”€â”€ Health Check â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.get(['/', '/health'], (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'Perfume Prediction System API',
    version: '1.0.0',
  });
});

// â”€â”€ Routes â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.use('/api/auth', authRoutes);
app.use('/api/perfumes', perfumeRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);

// â”€â”€ 404 Handler â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// â”€â”€ Global Error Handler â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.use(errorHandler);

// â”€â”€ Start Server â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  logger.info(`ðŸš€ Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  logger.error(`Unhandled Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});

module.exports = app;

```

