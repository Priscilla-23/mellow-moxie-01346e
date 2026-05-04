import { Link } from '@tanstack/react-router'
import { ChefHat, Instagram, Facebook, Twitter, Youtube, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-white font-bold text-xl mb-3">
              <ChefHat className="w-6 h-6 text-orange-400" />
              Cook Around the World
            </div>
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              Learn to cook popular dishes from every continent. Step-by-step recipes and ingredient guides — all in one place.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-stone-800 hover:bg-orange-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Facebook" className="p-2 rounded-full bg-stone-800 hover:bg-orange-600 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Twitter" className="p-2 rounded-full bg-stone-800 hover:bg-orange-600 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" aria-label="YouTube" className="p-2 rounded-full bg-stone-800 hover:bg-orange-600 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="mailto:pb13@gmail.com" aria-label="Email" className="p-2 rounded-full bg-stone-800 hover:bg-orange-600 transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Continents */}
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Continents</h3>
            <ul className="space-y-2 text-sm">
              {['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'].map((c) => (
                <li key={c}>
                  <Link
                    to={`/${c.toLowerCase().replace(' ', '-')}`}
                    className="hover:text-orange-400 transition-colors"
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-orange-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-orange-400 transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-orange-400 transition-colors">Contact</Link></li>
              <li><Link to="/saved-recipes" className="hover:text-orange-400 transition-colors">My Saved Recipes</Link></li>
              <li>
                <a href="mailto:pb13@gmail.com" className="hover:text-orange-400 transition-colors">
                  pb13@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Cook Around the World. All rights reserved.</p>
          <p>Built with love for food lovers everywhere 🌍</p>
        </div>
      </div>
    </footer>
  )
}
