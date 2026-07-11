import { Link } from 'react-router-dom'
import { Droplets, Heart, Github, Twitter, Instagram } from 'lucide-react'

const Footer = () => (
  <footer className="border-t border-glass-border mt-20">
    <div className="page-container py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Brand */}
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-apple-blue flex items-center justify-center shadow-[0_0_10px_rgba(10,132,255,0.4)]">
              <Droplets className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">Perfume Prediction System</span>
          </Link>
          <p className="text-silver-dim text-sm leading-relaxed max-w-xs">
            AI-powered fragrance discovery platform. Find your signature scent using our intelligent hybrid recommendation engine.
          </p>
          <div className="flex items-center gap-3 mt-6">
            {[Twitter, Instagram, Github].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 glass rounded-xl flex items-center justify-center text-silver-muted hover:text-apple-blue hover:border-apple-blue/30 transition-all duration-200">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-silver font-semibold text-sm mb-4 tracking-wide">Explore</h4>
          <ul className="space-y-3">
            {[
              { label: 'Discover Perfumes', to: '/discover' },
              { label: 'Get Recommendations', to: '/wizard' },
              { label: 'Compare Fragrances', to: '/compare' },
              { label: 'My Favorites', to: '/favorites' },
              { label: 'History', to: '/history' },
            ].map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className="text-silver-dim text-sm hover:text-apple-blue transition-colors duration-200">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Families */}
        <div>
          <h4 className="text-silver font-semibold text-sm mb-4 tracking-wide">Fragrance Families</h4>
          <div className="flex flex-wrap gap-2">
            {['Woody', 'Floral', 'Oriental', 'Fresh', 'Aromatic', 'Citrus', 'Gourmand', 'Aquatic'].map((f) => (
              <span key={f} className="tag-glass">{f}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-glass-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-silver-dim text-xs">
          © 2024 Perfume Prediction System. Built for B.Tech Minor Project.
        </p>
        <div className="flex items-center gap-1 text-silver-dim text-xs">
          <span>Made with</span>
          <Heart className="w-3 h-3 text-apple-blue fill-apple-blue" />
          <span>using React + FastAPI + MongoDB</span>
        </div>
      </div>
    </div>
  </footer>
)

export default Footer
