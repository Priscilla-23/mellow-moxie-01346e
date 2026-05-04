import { createFileRoute } from '@tanstack/react-router'
import { continents, getRecipesByContinent } from '@/data/recipes'
import { ContinentPage } from '@/components/ContinentPage'

export const Route = createFileRoute('/south-america')({
  component: SouthAmericaPage,
})

function SouthAmericaPage() {
  const continent = continents.find((c) => c.slug === 'south-america')!
  return <ContinentPage {...continent} recipes={getRecipesByContinent('south-america')} />
}
