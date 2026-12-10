import { SavePropertyButton } from "./SavePropertyButton";

type ListingCardProps = {
  listing: {
    id: string;
    title: string; // Assuming title is part of the listing object
    address: string; // Assuming address is part of the listing object
    price: number; // Assuming price is part of the listing object
  };
  initiallySaved?: boolean;
};

export function ListingCard({
  listing,
  initiallySaved = false,
}: ListingCardProps) {
  return (
    <article>
      <h2>{listing.title}</h2> {/* Render the title */}
      <p>{listing.address}</p> {/* Render the address */}
      <p>${listing.price.toFixed(2)}</p> {/* Render the price */}
      <SavePropertyButton
        propertyId={listing.id}
        initiallySaved={initiallySaved}
      />{" "}
      {/* Pass the correct prop to SavePropertyButton */}
    </article>
  );
}