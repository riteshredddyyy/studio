import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What makes Uncloud different from other hydration drinks?",
    answer: "Uncloud is formulated with clean, simple ingredients and no added sugar. We focus on effective hydration with electrolytes and L-Theanine for mental clarity, without the artificial junk or heavy sweetness found in many other drinks.",
  },
  {
    question: "Is Uncloud a sports drink or an energy drink?",
    answer: "Neither. Uncloud is a functional hydration drink designed for everyday balance. It's perfect for light activity, mental focus during work, or simply as a refreshing alternative to water. It does not contain caffeine or high amounts of sugar.",
  },
  {
    question: "Is Uncloud suitable for all diets?",
    answer: "Yes, Uncloud is vegan, gluten-free, and keto-friendly. With zero sugar and only 10 calories per can, it fits into most dietary lifestyles.",
  },
  {
    question: "Where can I buy Uncloud?",
    answer: "You can purchase Uncloud directly from our website or find us in select retail stores. Check our store locator page for a location near you.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="bg-background">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            Have questions? We've got answers.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
