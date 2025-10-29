'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { addComment, addArticle } from '@/lib/data';
import { suggestTags as suggestTagsFlow } from '@/ai/flows/tag-suggestion';

const commentSchema = z.object({
  articleId: z.string(),
  author: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  content: z.string().min(10, { message: 'Comment must be at least 10 characters.' }),
});

export async function createComment(prevState: any, formData: FormData) {
  const validatedFields = commentSchema.safeParse({
    articleId: formData.get('articleId'),
    author: formData.get('author'),
    content: formData.get('content'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const newComment = await addComment(validatedFields.data);
    revalidatePath(`/articles/${newComment.articleId}`);
    return { success: true };
  } catch (error) {
    return {
      errors: { _form: ['Failed to post comment.'] },
    };
  }
}

const articleSchema = z.object({
    title: z.string().min(5, 'Title is too short'),
    content: z.string().min(50, 'Content is too short'),
    categoryId: z.string(),
    tags: z.string().transform(val => val.split(',').filter(Boolean)),
    imageUrl: z.string().url(),
    imageHint: z.string(),
});


export async function createArticle(prevState: any, formData: FormData) {
    const validatedFields = articleSchema.safeParse({
        title: formData.get('title'),
        content: formData.get('content'),
        categoryId: formData.get('categoryId'),
        tags: formData.get('tags'),
        imageUrl: 'https://picsum.photos/seed/new-article/1200/600',
        imageHint: 'technology abstract',
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }
    
    try {
        const newArticle = await addArticle(validatedFields.data);
        revalidatePath('/');
        revalidatePath(`/category/${newArticle.category.slug}`);
        redirect(`/articles/${newArticle.slug}`);
    } catch (error) {
        return {
            errors: { _form: ['Failed to create article.'] },
        };
    }
}

export async function getSuggestedTags(content: string) {
    if (content.length < 100) {
        return { error: 'Please provide more content for better tag suggestions.' };
    }
    try {
        const result = await suggestTagsFlow({ articleContent: content });
        return { tags: result.tags };
    } catch (error) {
        return { error: 'Failed to get suggestions from AI.' };
    }
}
