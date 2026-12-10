import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { MoreLikeThis } from '../components/saved/MoreLikeThis'
import { listSavedProperties } from '../server/saved-properties'
import type { SavedProperty } from '../types/saved-property'
// Stand-in names: import the session helper your dashboard route already uses.
import { getSession } from '../lib/auth/session'

type SavedPageData = {
  saved: SavedProperty[]
}

export const Route = createFileRoute('/saved')({
  beforeLoad: async () => {
    const session = await getSession()
    if (!session) {
      // Same login path the dashboard already uses. Not a new login page.
      throw redirect({ to: '/login' })
    }
  },
  loader: async (): Promise<SavedPageData> => {
    const result = await listSavedProperties()
    if (!result.ok) {
      throw new Error(result.error)
    }
    return { saved: result.items }
  },
  errorComponent: SavedError,
  component: SavedPage,
})

function SavedPage() {
  const { saved } = Route.useLoaderData()

  return (
    <main>
      <h1>Saved properties</h1>
      {saved.length === 0 ? (
        <section>
          <p>You have not saved any properties yet.</p>
          <Link to="/search">Search properties</Link>
        </section>
      ) : (
        <ul>
          {saved.map((item: SavedProperty) => (
            <li key={item.id}>
              <p>Property {item.property_id}</p>
              <MoreLikeThis saved={item} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

function SavedError() {
  return (
    <main>
      <h1>Saved properties</h1>
      <p>We could not load your shortlist. Please try again.</p>
    </main>
  )
}