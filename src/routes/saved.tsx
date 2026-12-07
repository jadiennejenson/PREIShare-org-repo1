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
    // Owner comes from the session inside listSavedProperties.
    // Do not read user_id from the URL, search params, or route params.
    const saved = await listSavedProperties()
    return { saved }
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
          {saved.map((item) => (
            <li key={item.id}>
              <p>Property {item.property_id}</p>
              {/* Use MoreLikeThis's real prop name and this row's listing id. */}
              <MoreLikeThis propertyId={item.property_id} />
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