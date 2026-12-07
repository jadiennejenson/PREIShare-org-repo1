// PLACEMENT GUIDE ONLY. Do not replace src/components/listings/ListingCard.tsx with this file.
// Keep this file's existing export style, prop names, and listing facts.
// Add an import that matches how SavePropertyButton.tsx is actually exported,
// then render that component once inside the card's existing JSX.

import { SavePropertyButton } from "./SavePropertyButton";
// If SavePropertyButton.tsx uses a default export, import it without curly braces instead.

// The prop below is an example. Keep the prop name this card already uses.
type ListingCardProps = {
  listing: {
    id: string;
    // title, address, price, and any other fields this file already shows stay here
  };
};

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <article>
      {/* Keep the existing title, location, and money facts above the button. */}
      <SavePropertyButton propertyId={listing.id} />
      {/* Rename propertyId to the prop SavePropertyButton.tsx already requires. */}
      {/* Do not wrap this button in a signed-in check. */}
      {/* Do not call save, remove, or login code from this file. */}
    </article>
  );
}