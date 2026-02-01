import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const nutritionData = [
    { label: "Calories", value: "10" },
    { label: "Total Fat", value: "0g", indent: false },
    { label: "Total Carbohydrate", value: "2g", indent: false },
    { label: "Total Sugars", value: "0g", indent: true },
    { label: "Includes 0g Added Sugars", value: "", indent: true },
    { label: "Protein", value: "0g", indent: false },
    { label: "Sodium", value: "50mg" },
    { label: "Potassium", value: "350mg" },
    { label: "Magnesium", value: "60mg" },
];

export default function NutritionSection() {
  return (
    <section id="nutrition" className="bg-background">
      <div className="container mx-auto flex flex-col items-center justify-center gap-12">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Just the Facts
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-xl/relaxed">
            Simple, effective, and nothing to hide.
          </p>
        </div>
        <Card className="w-full max-w-md overflow-hidden border-2 border-foreground bg-background">
          <CardHeader>
            <CardTitle className="font-headline text-3xl font-bold tracking-tight">Nutrition Facts</CardTitle>
            <p className="text-sm text-muted-foreground">Serving Size 1 can (12 fl oz)</p>
          </CardHeader>
          <CardContent className="p-6 pt-0 font-sans">
            <Separator className="my-2 border-t-4 border-foreground" />
            <div className="flex justify-between font-bold">
              <span>Amount per serving</span>
            </div>
            <div className="flex justify-between text-2xl font-bold">
                <span>Calories</span>
                <span>10</span>
            </div>
            <Separator className="my-2 border-t-2 border-foreground" />
            <div className="flex justify-end font-bold text-sm">
              <span>% Daily Value*</span>
            </div>
            <Separator className="my-1" />
            {nutritionData.map((item, index) => (
                <div key={index}>
                    <div className="flex justify-between">
                        <span className={item.indent ? "pl-4" : "font-bold"}>{item.label} {item.value}</span>
                    </div>
                    <Separator className="my-1" />
                </div>
            ))}
            <Separator className="my-2 border-t-2 border-foreground" />
            <p className="text-xs text-muted-foreground">*The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet. 2,000 calories a day is used for general nutrition advice.</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
