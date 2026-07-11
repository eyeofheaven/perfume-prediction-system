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
  'Fougère':'bg-lime-900/30 text-lime-400 border-lime-700/30',
}

const PerfumeCard = ({
  perfume, matchPercent, sharedNotes, reasoning, rank, onCompare, compareSelected, hideImages = true
}: PerfumeCardProps) => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [isFav, setIsFav] = useState(false)
  const [favLoading, setFavLoading] = useState(false)

  // Check real favorite status on mount — staggered to avoid rate limiting
  useEffect(() => {
    if (!isAuthenticated || !perfume?._id) return
    const delay = Math.floor(Math.random() * 800) // spread requests over 800ms
    const timer = setTimeout(() => {
      userAPI.checkFavorite(perfume._id)
        .then(({ data }) => setIsFav(data.isFavorite))
        .catch(() => {}) // silently fail — non-critical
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
      {/* ── Image  (fixed 200 px) ───────────────────────────────────────── */}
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

      {/* ── Content (flex-1 so it fills remaining space) ────────────────── */}
      <div className="p-4 flex flex-col flex-1">

        {/* Brand + Name + Rating  (fixed 2-line block) */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <p className="text-silver-dim text-[10px] font-semibold uppercase tracking-wider truncate">{perfume.brand}</p>
            <h3 className="text-silver font-bold text-[15px] leading-snug mt-0.5 truncate">{perfume.name}</h3>
          </div>
          <div className="flex items-center gap-1 shrink-0 pt-0.5">
            <Star className="w-3.5 h-3.5 text-apple-yellow fill-apple-yellow" />
            <span className="text-silver text-sm font-medium">{perfume.rating?.toFixed(1) || '—'}</span>
          </div>
        </div>

        {/* Notes (single line, never wrap) — fixed 28 px row */}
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

        {/* Reasoning — fixed 2-line clamp, takes flex space */}
        <div className="h-8 mb-2 overflow-hidden">
          {reasoning ? (
            <p className="text-silver-dim text-[11px] leading-relaxed line-clamp-2">{reasoning}</p>
          ) : null}
        </div>

        {/* Spacer to push bottom content down */}
        <div className="flex-1" />

        {/* Price + tags — fixed row */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-white font-bold text-sm">₹{perfume.price?.toLocaleString('en-IN')}</span>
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

        {/* Actions — always at bottom */}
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
