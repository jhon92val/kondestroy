
export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-center">
        <h1 className="text-4xl font-bold">Artículo en Construcción</h1>
        <p className="text-muted-foreground mt-4">Estamos migrando a Firestore. Vuelve pronto.</p>
    </div>
  );
}
