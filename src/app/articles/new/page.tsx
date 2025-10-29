import { getCategories } from "@/lib/data";
import { NewArticleForm } from "./_components/new-article-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function NewArticlePage() {
  const categories = await getCategories();

  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline text-3xl">Create New Article</CardTitle>
            </CardHeader>
            <CardContent>
                <NewArticleForm categories={categories} />
            </CardContent>
        </Card>
      </div>
    </main>
  );
}
