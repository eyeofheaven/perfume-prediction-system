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
      {/* ── Hero Section ──────────────────────────────────────────────────────── */}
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

      {/* ── Features Section ─────────────────────────────────────────────────── */}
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

      {/* ── Recommendation CTA ───────────────────────────────────────────────── */}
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

      {/* ── Featured Perfumes ─────────────────────────────────────────────────── */}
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
              <Link to="/discover" className="btn-gold-outline text-sm">View All →</Link>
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

      {/* ── Trending ─────────────────────────────────────────────────────────── */}
      {trendingData && trendingData.length > 0 && (
        <section className="section page-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-black text-silver">Trending Now</h2>
                <p className="text-silver-dim mt-1">Most explored this week</p>
              </div>
              <Link to="/discover?sort=trending" className="btn-gold-outline text-sm">See More →</Link>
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
