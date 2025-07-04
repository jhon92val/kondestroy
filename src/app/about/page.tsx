import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ContactForm } from '@/components/contact-form';

export default function AboutPage() {
  return (
    <div className="grid lg:grid-cols-5 gap-12">
      <div className="lg:col-span-3 space-y-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-primary mb-4">
            About Konde
          </h1>
          <p className="text-xl text-muted-foreground mt-2">
            Designer, Photographer, Dreamer
          </p>
        </div>
        
        <div className="space-y-10 text-foreground/90 leading-relaxed text-lg">
          <div>
            <h2 className="text-2xl font-bold font-headline text-foreground mb-3">Artist Statement</h2>
            <p>
              I create visual narratives that bridge the gap between reality and imagination. My work is a constant exploration of form, color, and texture, whether through the clean lines of graphic design, the candid moments of photography, or the surreal compositions of collage. I believe in the power of art to communicate complex ideas and evoke deep emotions. Each piece is a fragment of my perspective, an invitation to see the world differently.
            </p>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold font-headline text-foreground mb-3">Biography</h2>
            <p>
              With a background in fine arts and over a decade of professional experience, I have developed a multidisciplinary practice that allows me to fluidly move between different creative fields. My journey began with a paintbrush and evolved to embrace the digital canvas. This duality informs my aesthetic, blending traditional techniques with modern technology. I've collaborated with a diverse range of clients, from cultural institutions to tech startups, always striving to bring a unique and compelling vision to every project.
            </p>
          </div>
        </div>
      </div>
      
      <div className="lg:col-span-2 space-y-8">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="aspect-[3/4] relative">
              <Image
                src="https://placehold.co/600x800.png"
                alt="Headshot of Konde"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                data-ai-hint="artist portrait"
              />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Get In Touch</CardTitle>
            <CardDescription>Have a project in mind or just want to say hello?</CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
