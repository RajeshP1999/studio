'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useFormState } from 'react-dom';
import { createArticle } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Category } from '@/lib/types';
import { TagSuggestions } from './tag-suggestions';
import { useEffect, useRef, useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  content: z.string().min(50, 'Content must be at least 50 characters'),
  categoryId: z.string({ required_error: 'Please select a category.' }),
  tags: z.array(z.string()).min(1, 'Please add at least one tag.'),
});

type FormValues = z.infer<typeof formSchema>;

export function NewArticleForm({ categories }: { categories: Category[] }) {
  const [tags, setTags] = useState<string[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      content: '',
      tags: [],
    },
  });

  const contentValue = form.watch('content');

  useEffect(() => {
    form.setValue('tags', tags);
  }, [tags, form]);

  const [state, formAction] = useFormState(createArticle, { errors: {} });

  useEffect(() => {
    if (state.errors?._form) {
      toast({
        title: 'Error',
        description: state.errors._form[0],
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  const onSubmit = (data: FormValues) => {
    if (!formRef.current) return;
    const formData = new FormData(formRef.current);
    formData.set('tags', data.tags.join(','));
    formAction(formData);
  };

  return (
    <Form {...form}>
      <form ref={formRef} action={formAction} onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Mastering Dynamics 365..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="categoryId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Content</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Write your article here..."
                  className="min-h-[250px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
            control={form.control}
            name="tags"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Tags</FormLabel>
                    <FormControl>
                        <TagSuggestions 
                            content={contentValue} 
                            tags={tags} 
                            onTagsChange={setTags} 
                        />
                    </FormControl>
                    <FormDescription>
                        AI can suggest tags based on your content. Add at least one tag.
                    </FormDescription>
                    <FormMessage />
                </FormItem>
            )}
        />

        <div className="flex justify-end">
            <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Publishing...
                    </>
                ) : (
                    <>
                        <Send className="mr-2 h-4 w-4" />
                        Publish Article
                    </>
                )}
            </Button>
        </div>
      </form>
    </Form>
  );
}
