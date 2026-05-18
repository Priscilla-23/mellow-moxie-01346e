import { Link } from '@tanstack/react-router'
import { type Recipe } from '@/data/recipes'
import { Clock, ChefHat, Globe, Bookmark, BookmarkCheck } from 'lucide-react'

type Props = {
  recipe: Recipe
  saved?: boolean
  onToggleSave?: (id: string) => void
}

const difficultyColour: Record<string, string> = {
  Easy: 'bg-green-100 text-green-700',
  Medium: 'bg-amber-100 text-amber-700',
  Hard: 'bg-red-100 text-red-700',
}

export function RecipeCard({ recipe, saved = false, onToggleSave }: Props) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md card-hover border border-stone-100 flex flex-col">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          onError={(event) => {
            event.currentTarget.src = '/placeholder.png'
          }}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${difficultyColour[recipe.difficulty]}`}>
            {recipe.difficulty}
          </span>
        </div>
        {onToggleSave && (
          <button
            onClick={(e) => { e.preventDefault(); onToggleSave(recipe.id) }}
            className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white shadow transition-colors"
            aria-label={saved ? 'Remove from saved' : 'Save recipe'}
          >
            {saved
              ? <BookmarkCheck className="w-4 h-4 text-orange-600" />
              : <Bookmark className="w-4 h-4 text-stone-500" />
            }
          </button>
        )}
        <div className="absolute bottom-3 left-3 text-white text-xs font-medium flex items-center gap-1">
          <Globe className="w-3 h-3" />
          {recipe.country}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-bold text-stone-800 text-lg leading-tight mb-1">{recipe.name}</h3>
        <p className="text-stone-500 text-sm leading-relaxed flex-1 mb-4">{recipe.shortDescription}</p>

        <div className="flex items-center justify-between text-xs text-stone-400 mb-4">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {recipe.prepTime} prep
          </span>
          <span className="flex items-center gap-1">
            <ChefHat className="w-3.5 h-3.5" />
            {recipe.cookTime} cook
          </span>
          <span className="bg-orange-50 text-orange-600 px-2 py-0.5 rounded-full font-medium">
            {recipe.mealType}
          </span>
        </div>

        <Link
          to="/recipe/$recipeId"
          params={{ recipeId: recipe.id }}
          className="block w-full text-center py-2.5 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors"
        >
          View Recipe
        </Link>
      </div>
    </div>
  )
}
