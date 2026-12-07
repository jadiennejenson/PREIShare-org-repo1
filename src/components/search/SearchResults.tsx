import { SavePropertyButton } from "../listings/SavePropertyButton";

type SearchHit = {
  id?: string;
  property_id?: string;
  title?: string;
  address?: string;
  similarity?: number;
  score?: number;
};

export function SearchResults({ results }: { results: SearchHit[] }) {
  return (
    <ul>
      {results.map((hit) => {
        const propertyId = hit.property_id ?? hit.id;
        const matchScore = hit.similarity ?? hit.score;

        return (
          <li key={propertyId}>
            {hit.title && <span>{hit.title}</span>}
            {hit.address && <span>{hit.address}</span>}
            {matchScore !== undefined && <span>Similarity: {matchScore}</span>}
            {propertyId && <SavePropertyButton propertyId={propertyId} />}
          </li>
        );
      })}
    </ul>
  );
}