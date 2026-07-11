import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMutation } from '@tanstack/react-query'
import { recommendationAPI } from '../../services/api'
import { Link } from 'react-router-dom'
import { Star, ChevronRight, ChevronLeft, Sparkles, Check, Loader2, ExternalLink, RotateCcw } from 'lucide-react'
import PerfumeCard from '../../components/PerfumeCard/PerfumeCard'
import toast from 'react-hot-toast'

// ── Types ─────────────────────────────────────────────────────────────────────
interface WizardForm {
  persona: string
  vibe: string
  style: string
  occasion: string
  climate: string
  budget: number
  notes: string[]
}

// ── Step Data ─────────────────────────────────────────────────────────────────
const STEPS = [
  {
    id: 1, title: 'Who are you?', subtitle: 'Your role shapes your fragrance journey',
    field: 'persona',
    options: [
      { id: 'student', emoji: '🎓', label: 'Student', desc: 'Fresh, casual, affordable picks' },
      { id: 'professional', emoji: '💼', label: 'Professional', desc: 'Polished, office-ready fragrances' },
      { id: 'creative', emoji: '🎨', label: 'Creative', desc: 'Bold, artistic, unconventional' },
      { id: 'explorer', emoji: '✈️', label: 'Explorer', desc: 'Fresh, versatile, travel-ready' },
      { id: 'entrepreneur', emoji: '👑', label: 'Entrepreneur', desc: 'Confident, luxury, power scents' },
      { id: 'homemaker', emoji: '🏡', label: 'Homemaker', desc: 'Warm, comforting, elegant' },
    ],
  },
  {
    id: 2, title: 'Your Vibe', subtitle: 'How do you carry yourself?',
    field: 'vibe',
    options: [
      { id: 'bold', emoji: '⚡', label: 'Bold & Magnetic', desc: 'Strong presence, impossible to ignore' },
      { id: 'romantic', emoji: '🌸', label: 'Soft & Romantic', desc: 'Gentle, floral, delicate energy' },
      { id: 'fresh', emoji: '🌊', label: 'Fresh & Clean', desc: 'Light, airy, always approachable' },
      { id: 'mysterious', emoji: '🔮', label: 'Dark & Mysterious', desc: 'Deep, complex, intriguing' },
      { id: 'warm', emoji: '☀️', label: 'Warm & Comforting', desc: 'Cozy, sweet, like a warm hug' },
      { id: 'sophisticated', emoji: '🎭', label: 'Cool & Sophisticated', desc: 'Refined, understated elegance' },
    ],
  },
  {
    id: 3, title: 'Your Style', subtitle: 'How would you describe your fashion sense?',
    field: 'style',
    options: [
      { id: 'minimalist', emoji: '⬜', label: 'Minimalist / Clean', desc: 'Less is more, clean lines' },
      { id: 'luxury', emoji: '💎', label: 'Luxury / High Fashion', desc: 'Designer labels, premium taste' },
      { id: 'streetwear', emoji: '🧢', label: 'Streetwear / Casual', desc: 'Relaxed, urban, effortless' },
      { id: 'formal', emoji: '👔', label: 'Formal / Classic', desc: 'Tailored, traditional, timeless' },
      { id: 'bohemian', emoji: '🪬', label: 'Bohemian / Artistic', desc: 'Free spirit, earthy, eclectic' },
      { id: 'sporty', emoji: '🏃', label: 'Sporty / Active', desc: 'Performance, freshness, movement' },
    ],
  },
  {
    id: 4, title: 'Primary Occasion', subtitle: 'When will you wear this most?',
    field: 'occasion',
    options: [
      { id: 'everyday', emoji: '☕', label: 'Everyday Wear', desc: 'Morning routine to evening' },
      { id: 'office', emoji: '🏢', label: 'Office / Work', desc: 'Professional, moderate projection' },
      { id: 'date', emoji: '🌹', label: 'Date Night', desc: 'Romantic, seductive, memorable' },
      { id: 'events', emoji: '🎉', label: 'Events & Parties', desc: 'Crowd-pleasing, bold sillage' },
      { id: 'outdoor', emoji: '🏔️', label: 'Outdoor / Travel', desc: 'Fresh, resilient, versatile' },
      { id: 'gym', emoji: '💪', label: 'Gym / Sport', desc: 'Clean, light, energetic' },
    ],
  },
  {
    id: 5, title: 'Your Climate', subtitle: "What's the weather usually like where you are?",
    field: 'climate',
    options: [
      { id: 'hot_humid', emoji: '🌴', label: 'Hot & Humid', desc: 'Tropical, monsoon, South Asia' },
      { id: 'hot_dry', emoji: '🌵', label: 'Hot & Dry', desc: 'Desert, Middle East, arid zones' },
      { id: 'mild', emoji: '🌤️', label: 'Mild & Temperate', desc: 'Pleasant all year round' },
      { id: 'cold', emoji: '❄️', label: 'Cold & Crisp', desc: 'Winter, mountains, northern regions' },
    ],
  },
]

// ── Notes palette ─────────────────────────────────────────────────────────────
const POPULAR_NOTES = [
  'Rose', 'Oud', 'Sandalwood', 'Jasmine', 'Vanilla', 'Musk',
  'Bergamot', 'Cedar', 'Amber', 'Patchouli', 'Lavender', 'Vetiver',
  'Citrus', 'Sea Salt', 'Iris', 'Tobacco', 'Leather', 'Coconut',
  'Cherry', 'Coffee', 'Cardamom', 'Ylang Ylang', 'Saffron', 'Peach',
]

const TOTAL_STEPS = 7

// ── Theme Background Generator ────────────────────────────────────────────────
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
    case 'fougère': return 'radial-gradient(circle at 50% 0%, rgba(34,139,34,0.15) 0%, rgba(0,0,0,0) 70%)'
    case 'gourmand': return 'radial-gradient(circle at 50% 0%, rgba(210,105,30,0.15) 0%, rgba(0,0,0,0) 70%)'
    default: return 'radial-gradient(circle at 50% 0%, rgba(10,132,255,0.15) 0%, rgba(0,0,0,0) 70%)'
  }
}

// ── Reasoning generator ───────────────────────────────────────────────────────
const buildReasoningPoints = (form: WizardForm) => {
  const points: string[] = []
  const climateLabels: Record<string, string> = { hot_humid: 'tropical/humid', hot_dry: 'hot & dry', mild: 'mild', cold: 'cold' }
  const occasionLabels: Record<string, string> = { everyday: 'daily wear', office: 'office', date: 'date nights', events: 'events', outdoor: 'outdoor', gym: 'gym' }
  const vibeLabels: Record<string, string> = { bold: 'bold personality', romantic: 'romantic nature', fresh: 'fresh energy', mysterious: 'mysterious aura', warm: 'warm character', sophisticated: 'sophisticated taste' }
  if (form.climate) points.push(`Great for ${climateLabels[form.climate] || form.climate} weather`)
  if (form.occasion) points.push(`Perfect for ${occasionLabels[form.occasion] || form.occasion}`)
  if (form.vibe) points.push(`Matches your ${vibeLabels[form.vibe] || form.vibe}`)
  if (form.budget) points.push(`Within your ₹${form.budget.toLocaleString('en-IN')} budget`)
  if (form.notes.length > 0) points.push(`Contains your preferred notes (${form.notes.slice(0, 2).join(', ')})`)
  return points
}

// ── Profile → ML query mapping ────────────────────────────────────────────────
const buildQuery = (form: WizardForm) => {
  // Family map: vibe × occasion → family
  const familyMap: Record<string, Record<string, string>> = {
    bold:          { everyday: 'Woody', office: 'Aromatic', date: 'Oriental', events: 'Oriental', outdoor: 'Aromatic', gym: 'Fresh' },
    romantic:      { everyday: 'Floral', office: 'Floral', date: 'Floral', events: 'Floral', outdoor: 'Floral', gym: 'Fresh' },
    fresh:         { everyday: 'Fresh', office: 'Citrus', date: 'Aquatic', events: 'Fresh', outdoor: 'Citrus', gym: 'Citrus' },
    mysterious:    { everyday: 'Chypre', office: 'Chypre', date: 'Oriental', events: 'Oriental', outdoor: 'Woody', gym: 'Aromatic' },
    warm:          { everyday: 'Gourmand', office: 'Woody', date: 'Gourmand', events: 'Oriental', outdoor: 'Aromatic', gym: 'Fresh' },
    sophisticated: { everyday: 'Chypre', office: 'Woody', date: 'Chypre', events: 'Floral', outdoor: 'Fougère', gym: 'Aquatic' },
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

// ── Progress bar ──────────────────────────────────────────────────────────────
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

// ── Option Card ───────────────────────────────────────────────────────────────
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

// ── Results ───────────────────────────────────────────────────────────────────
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
        <span className="text-silver-dim text-xs ml-auto font-semibold text-white">₹{perfume.price?.toLocaleString('en-IN')}</span>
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

// ── Main Component ─────────────────────────────────────────────────────────────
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

  // ── Results view ───────────────────────────────────────────────────────────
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
                  AI matched {results.length} fragrances to your {form.vibe} · {form.occasion} · {form.climate.replace('_', ' ')} profile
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
              <span className="tag">₹{form.budget.toLocaleString('en-IN')} budget</span>
            </div>
          </motion.div>

          {results.length === 0 ? (
            <div className="text-center py-20 glass rounded-3xl">
              <div className="text-5xl mb-4">🌸</div>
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
                      <span className="tag">🥇 #1 Best Match</span>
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
                      <span className="text-2xl font-black text-white">₹{results[0].price?.toLocaleString('en-IN')}</span>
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

  // ── Wizard steps ───────────────────────────────────────────────────────────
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
            {/* Step 0–4: Persona/option steps */}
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
                      ₹{form.budget.toLocaleString('en-IN')}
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
                    <span>₹500</span>
                    <span>₹25,000</span>
                    <span>₹50,000+</span>
                  </div>
                </div>

                {/* Presets */}
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { label: 'Budget', sub: 'Under ₹2k', value: 1500 },
                    { label: 'Mid', sub: '₹2k–7k', value: 5000 },
                    { label: 'Premium', sub: '₹7k–20k', value: 15000 },
                    { label: 'Luxury', sub: '₹20k+', value: 35000 },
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
                <p className="text-silver-dim mb-2">Optional — pick notes you love</p>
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
                      {form.notes.includes(note) && <span className="mr-1">✓</span>}{note}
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
