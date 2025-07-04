import { KeywordSuggester } from '@/components/keyword-suggester';

export default function UploadPage() {
  return (
    <section>
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-primary">
          AI Keyword Assistant
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Upload your new artwork and provide a description. Our AI will analyze them to suggest relevant keywords, helping you improve discoverability.
        </p>
      </div>
      <div className="max-w-2xl mx-auto">
        <KeywordSuggester />
      </div>
    </section>
  );
}
