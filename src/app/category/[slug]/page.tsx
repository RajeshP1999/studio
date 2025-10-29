import { getArticles, getCategoryBySlug } from "@/lib/data";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article-card";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const category = await getCategoryBySlug(params.slug);
  if (!category) {
    return { title: 'Category Not Found' };
  }
  return {
    title: `${category.name} | RajDynamics Hub`,
    description: `Articles about ${category.name}.`,
  };
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const category = await getCategoryBySlug(params.slug);
  if (!category) {
    notFound();
  }

  const articles = await getArticles({ categorySlug: params.slug });

  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
      <div className="container mx-auto">
        <header className="mb-8">
          <h1 className="font-headline text-4xl font-bold">{category.name}</h1>
          <p className="text-muted-foreground mt-2">A collection of {articles.length} articles.</p>
        </header>
        {articles.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No articles found in this category yet.</p>
          </div>
        )}
      </div>
    </main>
  );
}
