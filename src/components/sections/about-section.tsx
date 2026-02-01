export default function AboutSection() {
  return (
    <section id="product" className="bg-background">
      <div className="container mx-auto">
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Clarity in the Madness.
            </h2>
            <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Uncloud is a modern hydration and functional drink brand focused on clean electrolytes, mental clarity, and everyday balance. It's designed for the in-between moments—the reset between the rush.
            </p>
          </div>
          <div className="space-y-4 text-muted-foreground">
            <p>
              We believe hydration shouldn't be complicated. Our drinks are crafted with simple, effective ingredients to help you find focus and refreshment whenever you need it. No artificial anything, just clean, crisp flavor that cuts through the noise.
            </p>
            <p>
              Each can is a moment of clarity. Whether you're powering through a workout, a workday, or just a hot afternoon, Uncloud is your partner in finding balance and staying sharp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
