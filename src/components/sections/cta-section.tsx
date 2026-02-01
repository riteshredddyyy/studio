import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function CtaSection() {
  const ctaImage = PlaceHolderImages.find(img => img.id === 'cta-can');
  
  return (
    <section id="contact" className="bg-secondary">
      <div className="container mx-auto">
        <div className="grid items-center gap-8 rounded-lg bg-card p-8 shadow-lg md:grid-cols-2 md:p-12">
          <div className="space-y-6">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-card-foreground sm:text-4xl md:text-5xl">
              Ready for Your Moment of Clarity?
            </h2>
            <p className="text-muted-foreground md:text-xl/relaxed">
              Find your focus and refresh your day. Your first case of Uncloud is waiting.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="rounded-full">Shop All Flavors</Button>
              <Button size="lg" variant="outline" className="rounded-full">
                Find a Store
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            {ctaImage && (
              <Image
                src={ctaImage.imageUrl}
                alt={ctaImage.description}
                data-ai-hint={ctaImage.imageHint}
                width={400}
                height={400}
                className="max-w-xs rounded-lg object-contain md:max-w-sm"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
