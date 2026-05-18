import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { getRecipeById, getRecipeById as getRec, recipes } from '@/data/recipes'
import { RecipeCard } from '@/components/RecipeCard'
import { useIdentity } from '@/lib/identity-context'
import { toggleSavedRecipe, getSavedRecipes } from '@/lib/saved-recipes'
import {
  Clock, ChefHat, Users, Globe, ArrowLeft, Bookmark, BookmarkCheck,
  ShoppingBag, CheckCircle2, ExternalLink
} from 'lucide-react'

export const Route = createFileRoute('/recipe/$recipeId')({
  component: RecipePage,
})

function RecipePage() {
  const { recipeId } = Route.useParams()
  const recipe = getRecipeById(recipeId)
  const { user } = useIdentity()
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!user) return
    getSavedRecipes().then((ids) => setSaved(ids.includes(recipeId)))
  }, [user, recipeId])

  if (!recipe) return notFound()

  const related = recipe.relatedIds
    .map((id) => getRec(id))
    .filter(Boolean) as typeof recipes

  const difficultyColour: Record<string, string> = {
    Easy: 'bg-green-100 text-green-700',
    Medium: 'bg-amber-100 text-amber-700',
    Hard: 'bg-red-100 text-red-700',
  }

  const handleToggleSave = async () => {
    if (!user) {
      window.location.href = '/login'
      return
    }
    const updated = await toggleSavedRecipe({ data: { recipeId } })
    setSaved(updated.includes(recipeId))
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back */}
      <Link
        to={`/${recipe.continentSlug}`}
        className="inline-flex items-center gap-1.5 text-stone-500 hover:text-orange-600 text-sm mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {recipe.continent}
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className={`text-sm font-semibold px-3 py-1 rounded-full ${difficultyColour[recipe.difficulty]}`}>
            {recipe.difficulty}
          </span>
          <span className="text-sm font-semibold px-3 py-1 rounded-full bg-orange-100 text-orange-700">
            {recipe.mealType}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-stone-800 mb-2">{recipe.name}</h1>
        <p className="flex items-center gap-1.5 text-stone-500 text-sm mb-3">
          <Globe className="w-4 h-4" />
          {recipe.country} · {recipe.continent}
        </p>
        <p className="text-stone-600 text-lg leading-relaxed">{recipe.description}</p>
      </div>

      {/* Hero image */}
      <div className="relative rounded-2xl overflow-hidden mb-8 shadow-lg">
        <img
          src={recipe.image}
          alt={recipe.name}
          onError={(event) => {
            event.currentTarget.src = '/placeholder.png'
          }}
          className="w-full h-72 sm:h-96 object-cover"
        />
        <button
          onClick={handleToggleSave}
          className="absolute top-4 right-4 flex items-center gap-2 bg-white/90 hover:bg-white shadow-md px-4 py-2 rounded-full text-sm font-semibold transition-all"
        >
          {saved
            ? <><BookmarkCheck className="w-4 h-4 text-orange-600" /> Saved</>
            : <><Bookmark className="w-4 h-4 text-stone-500" /> Save Recipe</>
          }
        </button>
      </div>

      {/* Quick info */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Prep Time', value: recipe.prepTime, icon: Clock },
          { label: 'Cook Time', value: recipe.cookTime, icon: Clock },
          { label: 'Servings', value: String(recipe.servings), icon: Users },
          { label: 'Difficulty', value: recipe.difficulty, icon: ChefHat },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-white rounded-xl p-4 text-center shadow-sm border border-stone-100">
            <Icon className="w-5 h-5 text-orange-500 mx-auto mb-1" />
            <div className="text-xs text-stone-400 uppercase tracking-wider">{label}</div>
            <div className="font-bold text-stone-700 text-sm mt-0.5">{value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-10">
        {/* Ingredients */}
        <section className="lg:col-span-2">
          <h2 className="text-2xl font-black text-stone-800 mb-4">Ingredients</h2>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100">
            <ul className="space-y-3">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-start gap-3 text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span className="text-sm">{ing}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Instructions */}
        <section className="lg:col-span-3">
          <h2 className="text-2xl font-black text-stone-800 mb-4">Instructions</h2>
          <ol className="space-y-5">
            {recipe.instructions.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="shrink-0 w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center text-sm font-bold">
                  {i + 1}
                </span>
                <p className="text-stone-700 leading-relaxed pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Tips */}
      <section className="mb-10 bg-amber-50 rounded-2xl p-6 border border-amber-200">
        <h2 className="text-xl font-bold text-stone-800 mb-2 flex items-center gap-2">
          <ChefHat className="w-5 h-5 text-orange-500" />
          Chef's Tips
        </h2>
        <p className="text-stone-600 leading-relaxed">{recipe.tips}</p>
      </section>

      {/* Shopping */}
      <section className="mb-10">
        <h2 className="text-2xl font-black text-stone-800 mb-4 flex items-center gap-2">
          <ShoppingBag className="w-6 h-6 text-orange-500" />
          Where to Buy Ingredients
        </h2>
        <p className="text-stone-500 text-sm mb-4">Find the ingredients you need at these stores:</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {recipe.shopping.map((shop) => (
            <a
              key={shop.name}
              href={shop.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm border border-stone-100 hover:border-orange-200 hover:shadow-md transition-all group"
            >
              <div>
                <div className="font-semibold text-stone-700 group-hover:text-orange-600 text-sm">{shop.name}</div>
                <div className="text-xs text-stone-400 capitalize mt-0.5">{shop.type.replace('-', ' ')}</div>
              </div>
              <ExternalLink className="w-4 h-4 text-stone-300 group-hover:text-orange-500 shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section>
          <h2 className="text-2xl font-black text-stone-800 mb-6">Related Recipes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
