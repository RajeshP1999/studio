import { getArticles } from "@/lib/data";
import { ArticleCard } from "@/components/article-card";
import { SearchIcon } from "lucide-react";

export default async function SearchPage({
  searchParams,
}: {
  searchParams?: {
    q?: string;
  };
}) {
  const query = searchParams?.q || "";
  const articles = await getArticles({ query });

  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
      <div className="container mx-auto">
        <header className="mb-8">
          <h1 className="font-headline text-4xl font-bold">Search Results</h1>
          {query && (
            <p className="text-muted-foreground mt-2">
              {articles.length} results found for &quot;<strong>{query}</strong>&quot;
            </p>
          )}
        </header>

        {articles.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <SearchIcon className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No Results Found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Try adjusting your search terms.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
