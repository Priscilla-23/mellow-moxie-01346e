import { createFileRoute } from '@tanstack/react-router'
import { continents, getRecipesByContinent } from '@/data/recipes'
import { ContinentPage } from '@/components/ContinentPage'

export const Route = createFileRoute('/oceania')({
  component: OceaniaPage,
})

function OceaniaPage() {
  const continent = continents.find((c) => c.slug === 'oceania')!
  return <ContinentPage {...continent} recipes={getRecipesByContinent('oceania')} />
}
