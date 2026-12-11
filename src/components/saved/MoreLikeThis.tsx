import { useEffect, useState } from "react";
import type { SavedProperty } from "../../types/saved-property";

// SCAFFOLD SEAM — replace this import with the export you found.
// Real file is src/lib/property-search.ts, or src/lib/search/vector-search.ts
// if that is what the repo already uses. Do not create a new module.
import { searchPropertiesByText } from "../../lib/property-search";

type SimilarListing = {
  id: string;
  title: string;
};

type MoreLikeThisProps = {
  saved: SavedProperty;
};

const MAX_SIMILAR = 3;

function readPropertyId(saved: SavedProperty): string {
  const record = saved as SavedProperty & {
    property_id?: string;
    propertyId?: string;
  };
  const id = record.property_id ?? record.propertyId;
  if (!id) {
    throw new Error("SavedProperty has no property id");
  }
  return id;
}

function readSearchText(saved: SavedProperty): string {
  const listing = saved.listing as
    | { title?: string; description?: string }
    | string
    | null
    | undefined;

  if (typeof listing === "string") return listing;
  if (listing?.title) return listing.title;
  if (listing?.description) return listing.description;
  return "";
}

export function MoreLikeThis({ saved }: MoreLikeThisProps) {
  const searchText = readSearchText(saved);
  const propertyId = readPropertyId(saved);
  const [items, setItems] = useState<SimilarListing[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    let ignore = false;

    async function loadSimilar() {
      try {
        // Call the EXISTING helper with the argument shape it already accepts.
        // Do not write SQL. Do not call a new rpc name.
        const matches = await searchPropertiesByText(searchText, MAX_SIMILAR);
        const others = matches
          .filter((row) => row.id !== saved.property_id)
          .slice(0, MAX_SIMILAR);
        if (!ignore) {
          setItems(others);
          setStatus("ready");
        }
      } catch {
        if (!ignore) {
          setStatus("error");
        }
      }
    }

    loadSimilar();
    return () => {
      ignore = true;
    };
  }, [searchText, saved.property_id]);

  if (status === "loading") {
    return <p>Looking for similar listings…</p>;
  }

  if (status === "error") {
    return <p>Similar listings could not be loaded. Try again later.</p>;
  }

  if (items.length === 0) {
    return <p>No similar listings yet.</p>;
  }

  return (
    <section>
      <h2>More like this</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </section>
  );
}

export default MoreLikeThis;