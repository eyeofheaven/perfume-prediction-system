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
            <p className="text-silver-dim mb-6">Start exploring and tap the ❤️ on any fragrance to save it here.</p>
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
