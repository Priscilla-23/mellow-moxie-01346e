import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { useIdentity } from '@/lib/identity-context'
import { getSavedRecipes, toggleSavedRecipe } from '@/lib/saved-recipes'
import { getRecipeById, type Recipe } from '@/data/recipes'
import { RecipeCard } from '@/components/RecipeCard'
import { Bookmark, ChefHat } from 'lucide-react'

export const Route = createFileRoute('/saved-recipes')({
  component: SavedRecipesPage,
})

function SavedRecipesPage() {
  const { user, ready } = useIdentity()
  const navigate = useNavigate()
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!ready) return
    if (!user) {
      navigate({ to: '/login' })
      return
    }
    getSavedRecipes().then((ids) => {
      setSavedIds(ids)
      setLoading(false)
    })
  }, [user, ready])

  const savedRecipes = savedIds
    .map((id) => getRecipeById(id))
    .filter(Boolean) as Recipe[]

  const handleToggle = async (id: string) => {
    const updated = await toggleSavedRecipe({ data: { recipeId: id } })
    setSavedIds(updated)
  }

  if (!ready || loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-stone-500 text-lg animate-pulse">Loading your recipes…</div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-10">
        <div className="p-3 rounded-2xl bg-orange-100">
          <Bookmark className="w-8 h-8 text-orange-600" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-stone-800">My Saved Recipes</h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Welcome back, <strong>{user.name || user.email}</strong> · {savedRecipes.length} saved recipe{savedRecipes.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {savedRecipes.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-stone-100 shadow-sm">
          <ChefHat className="w-16 h-16 text-stone-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-stone-500 mb-2">No saved recipes yet</h2>
          <p className="text-stone-400 mb-6">Browse the site and click the bookmark icon to save recipes here.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-orange-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors"
          >
            Explore Recipes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {savedRecipes.map((r) => (
            <RecipeCard
              key={r.id}
              recipe={r}
              saved={savedIds.includes(r.id)}
              onToggleSave={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  )
}
