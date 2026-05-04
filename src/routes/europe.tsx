import { createFileRoute } from '@tanstack/react-router'
import { continents, getRecipesByContinent } from '@/data/recipes'
import { ContinentPage } from '@/components/ContinentPage'

export const Route = createFileRoute('/europe')({
  component: EuropePage,
})

function EuropePage() {
  const continent = continents.find((c) => c.slug === 'europe')!
  return <ContinentPage {...continent} recipes={getRecipesByContinent('europe')} />
}
