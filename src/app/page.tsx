import Image from "next/image";
import Link from "next/link";
import { getArticles } from "@/lib/data";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArticleCard } from "@/components/article-card";

export default async function Home() {
  const articles = await getArticles();
  const featuredArticle = articles[0];
  const otherArticles = articles.slice(1);

  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
      <div className="container mx-auto">
        {/* Featured Article */}
        {featuredArticle && (
          <section className="mb-12">
            <Card className="overflow-hidden shadow-2xl transition-transform-shadow duration-300 hover:shadow-primary/20 hover:shadow-xl">
              <div className="grid md:grid-cols-2">
                <div className="relative h-64 md:h-auto">
                   <Image
                    src={featuredArticle.imageUrl}
                    alt={featuredArticle.title}
                    fill
                    className="object-cover"
                    data-ai-hint={featuredArticle.imageHint}
                  />
                </div>
                <div className="flex flex-col justify-between p-6 md:p-8">
                  <div>
                    <Badge variant="outline" className="mb-2">
                      Featured
                    </Badge>
                    <h1 className="font-headline text-3xl lg:text-4xl font-bold mb-4">
                      {featuredArticle.title}
                    </h1>
                    <p className="text-muted-foreground mb-6 line-clamp-3">
                      {featuredArticle.content}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                     <div className="text-sm text-muted-foreground">
                      <span>By {featuredArticle.author}</span> · <span>{featuredArticle.date}</span>
                    </div>
                    <Button asChild variant="ghost">
                      <Link href={`/articles/${featuredArticle.slug}`}>
                        Read More <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </section>
        )}

        {/* Other Articles */}
        <section>
          <h2 className="font-headline text-3xl font-bold mb-8">Latest Articles</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {otherArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
