import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

type Props = {
  name: string
  slug: string
  description: string
  image: string
  colour: string
}

export function ContinentCard({ name, slug, description, image, colour }: Props) {
  return (
    <Link
      to={`/${slug}`}
      className="relative rounded-2xl overflow-hidden shadow-lg card-hover block group h-64"
    >
      <img
        src={image}
        alt={name}
        onError={(event) => {
          event.currentTarget.src = '/placeholder.png'
        }}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className={`absolute inset-0 bg-gradient-to-t ${colour} opacity-70 group-hover:opacity-80 transition-opacity`} />
      <div className="relative z-10 flex flex-col justify-end h-full p-6">
        <h3 className="text-white font-bold text-2xl mb-1">{name}</h3>
        <p className="text-white/80 text-sm leading-relaxed line-clamp-2 mb-3">{description}</p>
        <span className="inline-flex items-center gap-1 text-white text-sm font-semibold">
          Explore Recipes <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  )
}
