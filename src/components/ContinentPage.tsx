import { Link } from '@tanstack/react-router'
import { type Recipe } from '@/data/recipes'
import { RecipeCard } from '@/components/RecipeCard'
import { ArrowLeft } from 'lucide-react'

type Props = {
  name: string
  description: string
  image: string
  colour: string
  recipes: Recipe[]
}

export function ContinentPage({ name, description, image, colour, recipes }: Props) {
  return (
    <>
      {/* Hero banner */}
      <section className="relative h-72 sm:h-96 flex items-end overflow-hidden">
        <img
          src={image}
          alt={name}
          onError={(event) => {
            event.currentTarget.src = '/placeholder.png'
          }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${colour} opacity-75`} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <Link to="/" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm mb-3 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-2">{name}</h1>
          <p className="text-white/85 text-lg max-w-xl">{description}</p>
        </div>
      </section>

      {/* Recipes grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-black text-stone-800">Popular Dishes from {name}</h2>
          <p className="text-stone-500 mt-1">3 iconic recipes you should try</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map((r, i) => (
            <div key={r.id} className={`fade-in fade-in-delay-${i + 1}`}>
              <RecipeCard recipe={r} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
