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

// ── Data ──────────────────────────────────────────────────────────────────────
const CITIES = [
  { name: 'Mumbai', emoji: '🌊', climate: 'Hot & Humid', season: 'summer/monsoon' },
  { name: 'Delhi', emoji: '🏛️', climate: 'Hot summers, Cold winters', season: 'all' },
  { name: 'Bangalore', emoji: '🌿', climate: 'Mild & Pleasant', season: 'spring/fall' },
  { name: 'Hyderabad', emoji: '🕌', climate: 'Hot & Dry', season: 'summer/fall' },
  { name: 'Chennai', emoji: '🌴', climate: 'Hot & Humid', season: 'summer/monsoon' },
  { name: 'Kolkata', emoji: '🎨', climate: 'Hot & Humid', season: 'summer/monsoon' },
  { name: 'Pune', emoji: '🎓', climate: 'Mild & Pleasant', season: 'spring/fall' },
  { name: 'Jaipur', emoji: '🏯', climate: 'Hot & Dry', season: 'summer/winter' },
  { name: 'Lucknow', emoji: '🌸', climate: 'Hot summers, Cold winters', season: 'all' },
  { name: 'Ahmedabad', emoji: '🦁', climate: 'Hot & Dry', season: 'summer' },
  { name: 'Bhopal', emoji: '💧', climate: 'Hot summers, Mild winters', season: 'summer/winter' },
  { name: 'Chandigarh', emoji: '🌲', climate: 'Continental', season: 'winter/fall' },
]

const OCCASIONS = [
  { key: 'wedding', label: 'Wedding', emoji: '💍', desc: 'Shadi, Baraat' },
  { key: 'haldi', label: 'Haldi', emoji: '💛', desc: 'Turmeric ceremony' },
  { key: 'mehendi', label: 'Mehendi', emoji: '🌿', desc: 'Henna night' },
  { key: 'reception', label: 'Reception', emoji: '✨', desc: 'Wedding reception' },
  { key: 'diwali', label: 'Diwali', emoji: '🪔', desc: 'Festival of Lights' },
  { key: 'holi', label: 'Holi', emoji: '🎨', desc: 'Festival of Colors' },
  { key: 'eid', label: 'Eid', emoji: '🌙', desc: 'Eid ul-Fitr / Adha' },
  { key: 'navratri', label: 'Navratri', emoji: '💃', desc: 'Garba & Dandiya' },
  { key: 'office', label: 'Office', emoji: '💼', desc: 'Work & Meetings' },
  { key: 'college', label: 'College', emoji: '🎒', desc: 'Campus & Classes' },
  { key: 'daily_wear', label: 'Daily Wear', emoji: '☀️', desc: 'Everyday fragrance' },
  { key: 'temple', label: 'Temple', emoji: '🛕', desc: 'Puja & Darshan' },
]

const BUDGETS = [
  { key: '500', label: 'Under ₹500', desc: 'Budget champion', color: '#22c55e', emoji: '💚' },
  { key: '1000', label: '₹500 – ₹1,000', desc: 'Great value', color: '#84cc16', emoji: '💛' },
  { key: '2000', label: '₹1,000 – ₹2,000', desc: 'Mid-range', color: '#eab308', emoji: '🟡' },
  { key: '5000', label: '₹2,000 – ₹5,000', desc: 'Premium', color: '#f97316', emoji: '🟠' },
  { key: '10000', label: '₹5,000 – ₹10,000', desc: 'Luxury', color: '#0A84FF', emoji: '⭐' },
  { key: '50000', label: '₹10,000+', desc: 'Ultra premium', color: '#a855f7', emoji: '💎' },
]

const PREFERENCES = [
  { key: 'fresh', label: 'Fresh & Light', emoji: '🌬️', family: 'Fresh' },
  { key: 'floral', label: 'Floral & Sweet', emoji: '🌸', family: 'Floral' },
  { key: 'woody', label: 'Woody & Earthy', emoji: '🌳', family: 'Woody' },
  { key: 'oriental', label: 'Spicy & Oriental', emoji: '🌶️', family: 'Oriental' },
  { key: 'aromatic', label: 'Aromatic & Herbal', emoji: '🌿', family: 'Aromatic' },
  { key: 'attar', label: 'Traditional Attar', emoji: '🏺', family: 'Oriental', isAttar: true },
]

const GENDERS = [
  { key: 'masculine', label: 'For Him', emoji: '👨' },
  { key: 'feminine', label: 'For Her', emoji: '👩' },
  { key: 'unisex', label: 'Unisex', emoji: '🧑' },
]

// Climate → recommended notes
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

// ── Step chip ─────────────────────────────────────────────────────────────────
const StepDot = ({ active, done, n }: { active: boolean; done: boolean; n: number }) => (
  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
    done ? 'bg-emerald-500 text-white' : active ? 'bg-white text-black' : 'bg-white/10 text-silver-dim'
  }`}>
    {done ? <Check className="w-4 h-4" /> : n}
  </div>
)

// ── Card chip ─────────────────────────────────────────────────────────────────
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

// ─────────────────────────────────────────────────────────────────────────────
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

  // ── Results ────────────────────────────────────────────────────────────────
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
              and a <strong className="text-silver">₹{parseInt(budget).toLocaleString('en-IN')}</strong> budget.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-5">
              {[
                { icon: '🏙️', text: city },
                { icon: OCCASIONS.find(o => o.key === occasion)?.emoji || '🎉', text: OCCASIONS.find(o => o.key === occasion)?.label || '' },
                { icon: '💰', text: `₹${parseInt(budget).toLocaleString('en-IN')}` },
                { icon: PREFERENCES.find(p => p.key === pref)?.emoji || '🌸', text: PREFERENCES.find(p => p.key === pref)?.label || '' },
              ].map(tag => (
                <span key={tag.text} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-silver text-sm">
                  <span>{tag.icon}</span> {tag.text}
                </span>
              ))}
            </div>
          </motion.div>

          {results.length === 0 ? (
            <div className="text-center py-20 text-silver-dim">No results found — try adjusting your preferences.</div>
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

  // ── Wizard ─────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-apple-blue/10 border border-apple-blue/30 mb-4">
            <span className="text-xl">🇮🇳</span>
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
                      <span className="text-apple-blue font-semibold">🏙️ {city} Climate Tip:</span>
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
