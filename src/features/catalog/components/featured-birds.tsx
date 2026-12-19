import { getFeaturedBirds } from "../queries";
import { ProductCard } from "./product-card";

export async function FeaturedBirds() {
  const birds = await getFeaturedBirds();

  if (birds.length === 0) {
    return (
      <p className="type-body-lg text-muted-foreground">
        No birds are available right now. Please check back soon.
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {birds.map((bird, index) => (
        <ProductCard key={bird.id} product={bird} priority={index < 3} />
      ))}
    </div>
  );
}
