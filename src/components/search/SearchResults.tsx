import { SavePropertyButton } from "../listings/SavePropertyButton";

// SCAFFOLD — compare your edit to this shape. Do not replace your Sprint 5 file with this sample.
// Keep the props, hit fields, title, address, and similarity (or score) you already render.
// Add the button inside the loop that already draws each hit.

type SearchHit = {
  id: string;
  // Your real hit may use property_id instead of id, plus title, address, similarity, and so on.
};

export function SearchResults({ results }: { results: SearchHit[] }) {
  return (
    <ul>
      {results.map((hit) => (
        <li key={hit.id}>
          {/* Keep the existing hit text here. */}
          <SavePropertyButton propertyId={hit.id} />
        </li>
      ))}
    </ul>
  );
}