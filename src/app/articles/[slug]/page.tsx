import Image from 'next/image';
import Link from 'next/link';
import { getArticleBySlug, getCommentsByArticleId } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CommentsList } from '@/components/comments-list';
import { CommentForm } from '@/components/comment-form';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const article = await getArticleBySlug(params.slug);
  if (!article) {
    return { title: 'Not Found' };
  }
  return {
    title: `${article.title} | RajDynamics Hub`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const comments = await getCommentsByArticleId(article.id);

  return (
    <main className="flex-1 overflow-y-auto">
      <article>
        <header className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
          <div className="mb-4">
            <Link href={`/category/${article.category.slug}`} className="text-primary font-semibold uppercase tracking-wider text-sm hover:underline">
                {article.category.name}
            </Link>
          </div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold leading-tight mb-4">{article.title}</h1>
          <div className="flex items-center space-x-4 text-muted-foreground text-sm">
            <div className="flex items-center space-x-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={article.authorAvatar} alt={article.author} />
                <AvatarFallback>{article.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <span>{article.author}</span>
            </div>
            <span>•</span>
            <span>{article.date}</span>
          </div>
        </header>

        <div className="relative h-64 md:h-96 lg:h-[450px] w-full mb-8 md:mb-12">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            priority
            data-ai-hint={article.imageHint}
          />
        </div>

        <div className="container mx-auto max-w-3xl px-4">
          <div className="prose prose-lg dark:prose-invert prose-headings:font-headline max-w-none mb-8">
            <p className="text-xl leading-relaxed">{article.content}</p>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-sm">
                {tag}
              </Badge>
            ))}
          </div>

          <Separator className="my-8 md:my-12" />

          <section id="comments" className="mb-12">
            <h2 className="font-headline text-3xl font-bold mb-6">Comments ({comments.length})</h2>
            <div className="space-y-8">
              <CommentForm articleId={article.id} />
              <CommentsList comments={comments} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
