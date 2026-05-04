import { createFileRoute } from '@tanstack/react-router'
import { continents, getRecipesByContinent } from '@/data/recipes'
import { ContinentPage } from '@/components/ContinentPage'

export const Route = createFileRoute('/north-america')({
  component: NorthAmericaPage,
})

function NorthAmericaPage() {
  const continent = continents.find((c) => c.slug === 'north-america')!
  return <ContinentPage {...continent} recipes={getRecipesByContinent('north-america')} />
}
