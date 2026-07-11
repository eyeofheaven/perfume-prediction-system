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
