// Scaffold to compare against — do not paste blindly.
// Function names and the call shape must match src/server/saved-properties.ts.
// If that file does not wrap arguments in { data: ... }, do not add that wrapper.
// If a function returns { ok: false } or { error: ... } instead of throwing,
// treat that as failure too: keep the old label and show the plain sentence.
import { useState } from 'react'
import {
  saveProperty,
  removeSavedProperty,
} from '../../server/saved-properties'

type SavePropertyButtonProps = {
  propertyId: string
  initiallySaved: boolean
}

export function SavePropertyButton({
  propertyId,
  initiallySaved,
}: SavePropertyButtonProps) {
  const [saved, setSaved] = useState(initiallySaved)
  const [pending, setPending] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function onClick() {
    if (pending || !propertyId) return

    setPending(true)
    setErrorMessage('')

    try {
      if (saved) {
        const result = await removeSavedProperty({
          data: { propertyId },
        })

        if (result && typeof result === 'object' && 'ok' in result && !result.ok) {
          setErrorMessage(
            'We could not update your shortlist. Nothing was changed. Please try again.',
          )
          return
        }

        setSaved(false)
      } else {
        const result = await saveProperty({
          data: { propertyId },
        })

        if (result && typeof result === 'object' && 'ok' in result && !result.ok) {
          setErrorMessage(
            'We could not update your shortlist. Nothing was changed. Please try again.',
          )
          return
        }

        setSaved(true)
      }
    } catch {
      setErrorMessage(
        'We could not update your shortlist. Nothing was changed. Please try again.',
      )
    } finally {
      setPending(false)
    }
  }

  let label = saved ? 'Saved — Remove' : 'Save'
  if (pending) {
    label = saved ? 'Removing…' : 'Saving…'
  }

  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        disabled={pending}
        aria-pressed={saved}
        aria-busy={pending}
      >
        {label}
      </button>
      {errorMessage ? <p role="alert">{errorMessage}</p> : null}
    </div>
  )
}