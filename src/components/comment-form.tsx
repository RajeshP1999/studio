'use client';
import { useFormState } from 'react-dom';
import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { createComment } from '@/lib/actions';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  author: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  content: z.string().min(10, { message: 'Comment must be at least 10 characters.' }),
});

export function CommentForm({ articleId }: { articleId: string }) {
  const [state, formAction] = useFormState(createComment, { errors: {}, success: false });
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { author: '', content: '' },
  });

  useEffect(() => {
    if (state.success) {
      form.reset();
      toast({
        title: 'Success!',
        description: 'Your comment has been posted.',
      });
    }
    if (state.errors?._form) {
        toast({
            title: 'Error',
            description: state.errors._form[0],
            variant: 'destructive',
        });
    }
  }, [state, form, toast]);

  return (
    <Form {...form}>
        <form
        ref={formRef}
        action={formAction}
        className="space-y-4"
        onSubmit={form.handleSubmit(() => formAction(new FormData(formRef.current!)))}
        >
        <input type="hidden" name="articleId" value={articleId} />
        
        <FormField
            control={form.control}
            name="author"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Your Name</FormLabel>
                    <FormControl>
                        <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
        
        <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Your Comment</FormLabel>
                    <FormControl>
                        <Textarea placeholder="Share your thoughts..." {...field} />
                    </FormControl>
                     <FormMessage />
                </FormItem>
            )}
        />

        <div className="flex justify-end">
            <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Post Comment
            </Button>
        </div>
        </form>
    </Form>
  );
}
