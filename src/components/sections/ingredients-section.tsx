import { CheckCircle } from "lucide-react";

const ingredients = [
  { name: "Filtered Carbonated Water", description: "The crisp, clean base of our hydration." },
  { name: "Natural Fruit Flavors", description: "For a burst of real, refreshing taste." },
  { name: "Electrolyte Blend", description: "Potassium, Magnesium, and Sodium for optimal balance." },
  { name: "L-Theanine", description: "An amino acid known to promote focus and clarity." },
  { name: "Citric Acid", description: "For that perfect, sharp finish." },
];

export default function IngredientsSection() {
  return (
    <section id="ingredients" className="bg-secondary">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Clean Ingredients, Clear Benefits.
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            We're committed to transparency and quality. Here's what you'll find in every can of Uncloud.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-8">
          {ingredients.map((item) => (
            <div key={item.name} className="flex items-start gap-4">
              <CheckCircle className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
              <div>
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
