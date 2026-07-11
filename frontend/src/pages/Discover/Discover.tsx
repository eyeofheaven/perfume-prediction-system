import { useState, useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, X, ImageOff, Image as ImageIcon } from 'lucide-react'
import { perfumeAPI } from '../../services/api'
import PerfumeCard from '../../components/PerfumeCard/PerfumeCard'
import { useNavigate, useSearchParams } from 'react-router-dom'
import CustomSelect from '../../components/CustomSelect/CustomSelect'

const families = ['Woody', 'Floral', 'Oriental', 'Fresh', 'Aromatic', 'Citrus', 'Fougère', 'Chypre', 'Gourmand', 'Aquatic']
const genders = ['masculine', 'feminine', 'unisex']
const priceRanges = [
  { label: 'Under ₹1,000', value: 'under_1000' },
  { label: '₹1,000–3,000', value: '1000_3000' },
  { label: '₹3,000–5,000', value: '3000_5000' },
  { label: '₹5,000+', value: '5000_plus' },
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
              { value: '-rating', label: '⭐ Top Rated' },
              { value: '-viewCount', label: '🔥 Most Viewed' },
              { value: 'price', label: '💰 Price: Low → High' },
              { value: '-price', label: '💎 Price: High → Low' },
              { value: '-createdAt', label: '🆕 Newest' },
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
                    Indian Brands 🇮🇳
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
            <div className="text-6xl mb-4">🌸</div>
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
              className="btn-glass disabled:opacity-40">← Prev</button>
            <span className="text-silver-dim text-sm">Page {params.page} of {data.pages}</span>
            <button disabled={params.page === data.pages} onClick={() => setParams(p => ({ ...p, page: p.page + 1 }))}
              className="btn-glass disabled:opacity-40">Next →</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Discover
