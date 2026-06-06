import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { recipes, continents, searchRecipes } from '@/data/recipes'
import { RecipeCard } from '@/components/RecipeCard'
import { ContinentCard } from '@/components/ContinentCard'
import { Search, ChevronDown, Globe } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const CONTINENTS_OPTIONS = [
  { value: 'all', label: 'All Continents' },
  { value: 'africa', label: 'Africa' },
  { value: 'asia', label: 'Asia' },
  { value: 'europe', label: 'Europe' },
  { value: 'north-america', label: 'North America' },
  { value: 'south-america', label: 'South America' },
  { value: 'oceania', label: 'Oceania' },
]
const MEAL_TYPES = [
  { value: 'all', label: 'All Meal Types' },
  { value: 'Main', label: 'Main' },
  { value: 'Breakfast', label: 'Breakfast' },
  { value: 'Dessert', label: 'Dessert' },
  { value: 'Snack', label: 'Snack' },
]
const DIFFICULTIES = [
  { value: 'all', label: 'All Difficulties' },
  { value: 'Easy', label: 'Easy' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Hard', label: 'Hard' },
]

function HomePage() {
  const [query, setQuery] = useState('')
  const [continent, setContinent] = useState('all')
  const [mealType, setMealType] = useState('all')
  const [difficulty, setDifficulty] = useState('all')
  const [showResults, setShowResults] = useState(false)

  const searchResults = showResults ? searchRecipes(query, continent, mealType, difficulty) : []
  const classicRecipeIds = [
    'jollof-rice',
    'waakye',
    'mac-and-cheese',
    'arepas',
    'feijoada',
    'lamingtons',
    'spaghetti-carbonara',
    'fufu-light-soup',
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setShowResults(true)
  }

  const featured = recipes.slice(0, 3)
  const trending = recipes.slice(3, 6)
  const globalClassics = classicRecipeIds
    .map((id) => recipes.find((recipe) => recipe.id === id))
    .filter((recipe): recipe is (typeof recipes)[number] => Boolean(recipe))

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80"
            alt="World foods"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6 fade-in">
            <Globe className="w-4 h-4" />
            18 Recipes · 6 Continents
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-4 fade-in fade-in-delay-1">
            Cook Around<br />
            <span className="text-amber-300">the World</span>
          </h1>
          <p className="text-white/85 text-lg sm:text-xl max-w-2xl mx-auto mb-8 fade-in fade-in-delay-2">
            Learn how to cook popular foods from every continent. Step-by-step recipes and ingredient guides — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center fade-in fade-in-delay-3">
            <a
              href="#continents"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3.5 rounded-2xl transition-colors text-lg shadow-lg"
            >
              Explore Recipes
            </a>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold px-8 py-3.5 rounded-2xl transition-colors text-lg border border-white/30"
            >
              Learn More
            </Link>
          </div>
        </div>
        <a href="#search" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 hover:text-white animate-bounce">
          <ChevronDown className="w-8 h-8" />
        </a>
      </section>

      {/* ── Welcome Strip ─────────────────────────────────────────────────── */}
      <section className="bg-white py-10 border-b border-amber-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-stone-600 text-lg leading-relaxed">
            Welcome to <strong className="text-orange-600">Cook Around the World</strong> — your passport to global cuisine. Discover authentic recipes from Ghana to Japan, Italy to Brazil. Every dish comes with detailed instructions and shopping guides to help you find the ingredients you need.
          </p>
        </div>
      </section>

      {/* ── Search & Filter ───────────────────────────────────────────────── */}
      <section id="search" className="py-14 bg-amber-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-stone-800 mb-2">Find a Recipe</h2>
            <p className="text-stone-500">Search by food name, country, or continent</p>
          </div>
          <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-lg p-6 border border-amber-100">
            <div className="flex gap-3 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search recipes, countries, continents…"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-stone-700"
                />
              </div>
              <button
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3 rounded-xl transition-colors"
              >
                Search
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { value: continent, setter: setContinent, options: CONTINENTS_OPTIONS },
                { value: mealType, setter: setMealType, options: MEAL_TYPES },
                { value: difficulty, setter: setDifficulty, options: DIFFICULTIES },
              ].map(({ value, setter, options }, i) => (
                <div key={i} className="relative">
                  <select
                    value={value}
                    onChange={(e) => { setter(e.target.value); setShowResults(false) }}
                    className="w-full appearance-none border border-stone-200 rounded-xl px-4 py-2.5 text-stone-600 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white pr-9"
                  >
                    {options.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                </div>
              ))}
            </div>
          </form>

          {/* Search results */}
          {showResults && (
            <div className="mt-8">
              <h3 className="text-lg font-bold text-stone-700 mb-4">
                {searchResults.length === 0
                  ? 'No recipes found'
                  : `${searchResults.length} recipe${searchResults.length !== 1 ? 's' : ''} found`}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((r) => (
                  <div key={r.id} className="fade-in">
                    <RecipeCard recipe={r} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Continents ────────────────────────────────────────────────────── */}
      <section id="continents" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-black text-stone-800 mb-2">Explore by Continent</h2>
            <p className="text-stone-500">Choose a continent to discover its iconic dishes</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {continents.map((c, i) => (
              <div key={c.slug} className={`fade-in fade-in-delay-${i + 1}`}>
                <ContinentCard {...c} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Global Classics ──────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">Global Classics</span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-800 mb-2">Iconic Dishes in Their Right Place</h2>
            <p className="text-stone-500 max-w-2xl mx-auto">
              Browse the featured classics by their home regions, from Ghanaian jollof, waakye, and fufu to Italian carbonara, Brazilian feijoada, arepas, mac and cheese, and lamingtons.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {globalClassics.map((r, i) => (
              <div key={r.id} className={`fade-in fade-in-delay-${(i % 4) + 1}`}>
                <RecipeCard recipe={r} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Recipes ──────────────────────────────────────────────── */}
      <section className="py-16 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-stone-800 mb-1">Featured Recipes</h2>
              <p className="text-stone-500">Staff picks from around the globe</p>
            </div>
            <Link to="/africa" className="text-orange-600 font-semibold text-sm hover:text-orange-700 hidden sm:block">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((r, i) => (
              <div key={r.id} className={`fade-in fade-in-delay-${i + 1}`}>
                <RecipeCard recipe={r} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trending Recipes ──────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">Trending</span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-800 mb-2">Popular Right Now</h2>
            <p className="text-stone-500">The most loved recipes from our community</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trending.map((r, i) => (
              <div key={r.id} className={`fade-in fade-in-delay-${i + 1}`}>
                <RecipeCard recipe={r} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
