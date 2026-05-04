import { createServerFn } from '@tanstack/react-start'
import { getStore } from '@netlify/blobs'
import { getUser } from '@netlify/identity'

const STORE_NAME = 'saved-recipes'

export const getSavedRecipes = createServerFn({ method: 'GET' }).handler(async () => {
  const user = await getUser()
  if (!user) return [] as string[]
  try {
    const store = getStore(STORE_NAME)
    const data = await store.get(`user-${user.id}`, { type: 'json' })
    return ((data as string[]) ?? []) as string[]
  } catch {
    return [] as string[]
  }
})

export const toggleSavedRecipe = createServerFn({ method: 'POST' })
  .inputValidator((data: { recipeId: string }) => data)
  .handler(async ({ data }) => {
    const user = await getUser()
    if (!user) throw new Error('Not authenticated')
    const store = getStore(STORE_NAME)
    const key = `user-${user.id}`
    let saved: string[] = []
    try {
      const existing = await store.get(key, { type: 'json' })
      saved = ((existing as string[]) ?? []) as string[]
    } catch {
      saved = []
    }
    const idx = saved.indexOf(data.recipeId)
    if (idx === -1) {
      saved.push(data.recipeId)
    } else {
      saved.splice(idx, 1)
    }
    await store.setJSON(key, saved)
    return saved
  })
