import { createFileRoute } from '@tanstack/react-router'
import { continents, getRecipesByContinent } from '@/data/recipes'
import { ContinentPage } from '@/components/ContinentPage'

export const Route = createFileRoute('/asia')({
  component: AsiaPage,
})

function AsiaPage() {
  const continent = continents.find((c) => c.slug === 'asia')!
  return <ContinentPage {...continent} recipes={getRecipesByContinent('asia')} />
}
