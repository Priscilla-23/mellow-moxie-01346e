import { Link, useRouterState } from '@tanstack/react-router'
import { useState } from 'react'
import { useIdentity } from '@/lib/identity-context'
import { Menu, X, ChefHat, Bookmark, User, LogOut } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/africa', label: 'Africa' },
  { to: '/asia', label: 'Asia' },
  { to: '/europe', label: 'Europe' },
  { to: '/north-america', label: 'North America' },
  { to: '/south-america', label: 'South America' },
  { to: '/oceania', label: 'Oceania' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [authDropdown, setAuthDropdown] = useState(false)
  const { user, ready, logout } = useIdentity()
  const routerState = useRouterState()
  const currentPath = routerState.location.pathname

  const isActive = (to: string) => {
    if (to === '/') return currentPath === '/'
    return currentPath.startsWith(to)
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-orange-600 font-bold text-xl shrink-0">
            <ChefHat className="w-7 h-7" />
            <span className="hidden sm:block">Cook Around the World</span>
            <span className="sm:hidden">Cook ATW</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'bg-orange-100 text-orange-700'
                    : 'text-stone-600 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Auth + saved */}
          <div className="flex items-center gap-2">
            {ready && (
              <>
                {user ? (
                  <div className="relative flex items-center gap-2">
                    <Link
                      to="/saved-recipes"
                      className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 text-orange-700 text-sm font-medium hover:bg-orange-100 transition-colors"
                    >
                      <Bookmark className="w-4 h-4" />
                      Saved
                    </Link>
                    <button
                      onClick={() => setAuthDropdown(!authDropdown)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 text-stone-700 text-sm font-medium hover:bg-stone-200 transition-colors"
                    >
                      <User className="w-4 h-4" />
                      <span className="hidden sm:block max-w-24 truncate">{user.name || user.email}</span>
                    </button>
                    {authDropdown && (
                      <div className="absolute right-0 top-10 bg-white rounded-xl shadow-lg border border-stone-100 py-2 w-48 z-50">
                        <Link
                          to="/saved-recipes"
                          onClick={() => setAuthDropdown(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-stone-700 hover:bg-orange-50"
                        >
                          <Bookmark className="w-4 h-4" />
                          My Saved Recipes
                        </Link>
                        <hr className="my-1 border-stone-100" />
                        <button
                          onClick={async () => { setAuthDropdown(false); await logout() }}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to="/login"
                    className="hidden sm:flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-orange-600 text-white text-sm font-medium hover:bg-orange-700 transition-colors"
                  >
                    Sign In
                  </Link>
                )}
              </>
            )}

            {/* Hamburger */}
            <button
              className="xl:hidden p-2 rounded-lg text-stone-600 hover:bg-stone-100"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-stone-100 shadow-lg">
          <nav className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'bg-orange-100 text-orange-700'
                    : 'text-stone-700 hover:bg-orange-50 hover:text-orange-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <hr className="my-2 border-stone-100" />
            {ready && (
              user ? (
                <>
                  <Link
                    to="/saved-recipes"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-stone-700 hover:bg-orange-50"
                  >
                    <Bookmark className="w-4 h-4" />
                    My Saved Recipes
                  </Link>
                  <button
                    onClick={async () => { setMobileOpen(false); await logout() }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 w-full"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-orange-600 text-white hover:bg-orange-700"
                >
                  Sign In / Create Account
                </Link>
              )
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
