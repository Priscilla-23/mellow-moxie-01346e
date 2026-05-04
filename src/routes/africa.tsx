import { createFileRoute } from '@tanstack/react-router'
import { continents, getRecipesByContinent } from '@/data/recipes'
import { ContinentPage } from '@/components/ContinentPage'

export const Route = createFileRoute('/africa')({
  component: AfricaPage,
})

function AfricaPage() {
  const continent = continents.find((c) => c.slug === 'africa')!
  return <ContinentPage {...continent} recipes={getRecipesByContinent('africa')} />
}
