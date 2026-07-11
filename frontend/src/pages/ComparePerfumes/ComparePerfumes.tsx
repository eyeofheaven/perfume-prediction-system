import { useState, useEffect, useRef } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, GitCompare, Search, X, Loader2, ExternalLink } from 'lucide-react'
import { perfumeAPI } from '../../services/api'

// ── Reusable search + dropdown slot ──────────────────────────────────────────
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
  const [query, setQuery] = useState(perfume ? `${perfume.name} — ${perfume.brand}` : '')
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
    if (perfume) setQuery(`${perfume.name} — ${perfume.brand}`)
  }, [perfume])

  const { data: results, isLoading } = useQuery({
    queryKey: ['compare-search', slot, query],
    queryFn: () =>
      perfumeAPI
        .getAll({ search: query.split('—')[0].trim(), limit: 8 })
        .then(r => r.data.data),
    enabled: open && query.length >= 2 && !ids[slot],
  })

  const handleInput = (v: string) => {
    setQuery(v)
    if (ids[slot]) onSelect(slot, '', '')  // clear selection when user types
    setOpen(true)
  }

  const pick = (p: any) => {
    onSelect(slot, p._id, `${p.name} — ${p.brand}`)
    setQuery(`${p.name} — ${p.brand}`)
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
              placeholder={`Search ${label}…`}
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

          {/* ── Dropdown ───────────────────────────────────────────────────── */}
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
                      Searching…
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
                          <div className="text-silver-dim text-xs">{p.brand} · ₹{p.price?.toLocaleString('en-IN')}</div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <Star className="w-3 h-3 text-gold fill-gold" />
                          <span className="text-silver-dim text-xs">{p.rating?.toFixed(1)}</span>
                        </div>
                      </button>
                    ))
                  ) : query.length >= 2 ? (
                    <div className="p-6 text-center">
                      <div className="text-3xl mb-2">🔍</div>
                      <p className="text-silver text-sm font-medium">No results for "{query}"</p>
                      <p className="text-silver-dim text-xs mt-1">Try a brand name — Dior, Chanel, Tom Ford…</p>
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

      {/* ── Perfume card ───────────────────────────────────────────────────── */}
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
              { label: 'Price', value: `₹${perfume.price?.toLocaleString('en-IN')}` },
              { label: 'Concentration', value: perfume.concentration },
              { label: 'Longevity', value: perfume.longevity?.replace(/_/g, ' ') },
              { label: 'Sillage', value: perfume.sillage },
              { label: 'Season', value: perfume.season?.join(', ') },
              { label: 'Launch', value: perfume.launchYear || '—' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-1.5 border-b border-white/[0.05] text-sm">
                <span className="text-silver-dim">{label}</span>
                <span className="text-silver font-medium capitalize">{value}</span>
              </div>
            ))}
          </div>

          {/* Notes */}
          {[
            { label: '🍋 Top', notes: perfume.topNotes },
            { label: '🌹 Heart', notes: perfume.middleNotes },
            { label: '🌿 Base', notes: perfume.baseNotes },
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
                    {sharedNotes.includes(n) ? '✓ ' : ''}{n}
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

// ── Main page ─────────────────────────────────────────────────────────────────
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
                  ? sharedNotes.map(n => <span key={n} className="tag">✓ {n}</span>)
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
