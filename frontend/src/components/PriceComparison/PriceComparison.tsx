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

  // Filter function — remove Nykaa by name OR url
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
            ₹{mrp.toLocaleString('en-IN')}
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
                    <span className="text-gold font-bold text-sm">🏆</span>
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
                      You save ₹{saving.toLocaleString('en-IN')}
                    </div>
                  )}
                </div>

                {/* Price */}
                <div className="text-right shrink-0">
                  <div className="font-black text-silver" style={{ color: i === 0 && sortedLinks.length > 1 ? style.color : undefined }}>
                    ₹{link.price.toLocaleString('en-IN')}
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
          {showAll ? '− Show less' : `+ ${sortedLinks.length - 4} more stores`}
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
