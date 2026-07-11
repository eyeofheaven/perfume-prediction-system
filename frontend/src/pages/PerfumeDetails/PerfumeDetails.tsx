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
      toast.success(data.isFavorite ? '❤️ Added to favorites' : 'Removed from favorites')
    } catch {
      toast.error('Failed to update favorites')
    } finally {
      setFavLoading(false)
    }
  }

  // ── Find Similar: calls ML engine with this perfume's exact profile ─────────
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

        {/* ── Main Info ───────────────────────────────────────────────── */}
        <div className="max-w-4xl mx-auto mb-12">

          {/* Details */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex justify-between items-start mb-3">
              {/* Family + badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="tag">{perfume.olfactoryFamily}</span>
                <span className="tag-glass capitalize">{perfume.gender}</span>
                {perfume.isTrending && <span className="tag">🔥 Trending</span>}
                {perfume.isFeatured && <span className="tag">⭐ Featured</span>}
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
                ₹{perfume.price?.toLocaleString('en-IN')}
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
                { label: '🍋 Top Notes', notes: perfume.topNotes },
                { label: '🌹 Heart Notes', notes: perfume.middleNotes },
                { label: '🌿 Base Notes', notes: perfume.baseNotes },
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

              {/* ── FIND SIMILAR — calls ML engine directly ─────────────── */}
              <button
                onClick={() => {
                  if (similarMutation.isPending) return
                  if (similarResults.length > 0) {
                    // already loaded — just scroll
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
                  <><Sparkles className="w-4 h-4" /> View Similar ↓</>
                ) : (
                  <><Sparkles className="w-4 h-4" /> Find Similar</>
                )}
              </button>
            </div>
          </motion.div>
        </div>

        {/* ── Price Comparison ─────────────────────────────────────────────── */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <PriceComparison perfume={perfume} />
        </motion.div>

        {/* ── Similar Perfumes (AI Results) ────────────────────────────────── */}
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
                              <span key={note} className="tag">✓ {note}</span>
                            ))}
                          </div>
                        )}
                        <div className="flex items-center gap-4">
                          <span className="text-gold font-bold text-lg">
                            ₹{similarResults[0].price?.toLocaleString('en-IN')}
                          </span>
                          <Link to={`/perfume/${similarResults[0]._id}`} className="btn-primary text-sm px-5 py-2">
                            View Details →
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
                  <div className="text-4xl mb-3">🌸</div>
                  <p className="text-silver font-semibold">No similar fragrances found</p>
                  <p className="text-silver-dim text-sm mt-1">
                    This fragrance has a very unique profile!
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Community Reviews ─────────────────────────────────────────────── */}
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
