import { Star } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const reviews = [
  {
    name: "Alex R.",
    handle: "FitnessFanatic",
    avatar: "AR",
    rating: 5,
    text: "The Cherry flavor is a game-changer for my post-workout routine. Crisp, not too sweet, and super refreshing. Finally, a hydration drink that actually tastes good.",
  },
  {
    name: "Jenna S.",
    handle: "CreativeJuice",
    rating: 5,
    avatar: "JS",
    text: "I sip on the Blueberry Uncloud all day while I work. It helps me stay focused and hydrated without any of the sugar or weird aftertaste of other drinks. Love it!",
  },
  {
    name: "Mike P.",
    handle: "Trailblazer",
    rating: 5,
    avatar: "MP",
    text: "Lemon is my go-to for hot days. It's incredibly light and cuts through thirst instantly. The clean electrolytes are a huge plus for my long hikes.",
  },
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="bg-secondary">
      <div className="container mx-auto">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            From the Community
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            See what people are saying about their moments of clarity.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                <Avatar>
                  <AvatarImage src={`https://i.pravatar.cc/40?u=${review.handle}`} />
                  <AvatarFallback>{review.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-sm text-muted-foreground">@{review.handle}</p>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="mb-2 flex items-center">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground">{review.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
