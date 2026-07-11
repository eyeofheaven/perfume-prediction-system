import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'

interface Option {
  value: string
  label: string
}

interface CustomSelectProps {
  value: string
  onChange: (value: string) => void
  options: Option[]
  placeholder?: string
  id?: string
  className?: string
}

const CustomSelect = ({ value, onChange, options, placeholder = 'Select…', id, className = '' }: CustomSelectProps) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const selected = options.find(o => o.value === value)

  return (
    <div ref={ref} className={`relative ${className}`} id={id}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className={`
          w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl text-sm font-medium
          border transition-all duration-200 text-left
          ${open
            ? 'border-gold/50 bg-gold/5 shadow-[0_0_16px_rgba(214,179,112,0.1)]'
            : 'glass hover:border-white/20'}
        `}
      >
        <span className={selected ? 'text-silver' : 'text-silver-dim'}>
          {selected ? selected.label : placeholder}
        </span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="w-4 h-4 text-silver-dim shrink-0" />
        </motion.div>
      </button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 right-0 mt-2 z-[300]"
            style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.08)' }}
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: 'rgba(14,14,16,0.97)', backdropFilter: 'blur(32px)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              {options.map((opt, i) => (
                <button
                  key={opt.value}
                  type="button"
                  onMouseDown={() => { onChange(opt.value); setOpen(false) }}
                  className={`
                    w-full flex items-center justify-between px-4 py-3 text-sm text-left
                    transition-colors duration-150
                    ${i < options.length - 1 ? 'border-b border-white/[0.05]' : ''}
                    ${opt.value === value
                      ? 'text-gold bg-gold/8'
                      : 'text-silver-dim hover:text-silver hover:bg-white/[0.04]'}
                  `}
                >
                  {opt.label}
                  {opt.value === value && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                      <Check className="w-3.5 h-3.5 text-gold" />
                    </motion.div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default CustomSelect
