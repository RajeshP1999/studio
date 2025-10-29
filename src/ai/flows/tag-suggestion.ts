// TagSuggestion flow implementation
'use server';
/**
 * @fileOverview This file contains the TagSuggestion flow, which suggests relevant tags for a given article.
 *
 * - suggestTags - A function that takes article content as input and returns a list of suggested tags.
 * - TagSuggestionInput - The input type for the suggestTags function.
 * - TagSuggestionOutput - The return type for the suggestTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TagSuggestionInputSchema = z.object({
  articleContent: z
    .string()
    .describe('The content of the article for which tags are to be suggested.'),
});
export type TagSuggestionInput = z.infer<typeof TagSuggestionInputSchema>;

const TagSuggestionOutputSchema = z.object({
  tags: z
    .array(z.string())
    .describe('An array of suggested tags for the article content.'),
});
export type TagSuggestionOutput = z.infer<typeof TagSuggestionOutputSchema>;

export async function suggestTags(input: TagSuggestionInput): Promise<TagSuggestionOutput> {
  return tagSuggestionFlow(input);
}

const tagSuggestionPrompt = ai.definePrompt({
  name: 'tagSuggestionPrompt',
  input: {schema: TagSuggestionInputSchema},
  output: {schema: TagSuggestionOutputSchema},
  prompt: `You are a helpful assistant that suggests tags for a given article.

  Analyze the following article content and suggest relevant tags to increase the article\'s visibility.
  Return only an array of strings without any additional text.

  Article Content: {{{articleContent}}}
  `,
});

const tagSuggestionFlow = ai.defineFlow(
  {
    name: 'tagSuggestionFlow',
    inputSchema: TagSuggestionInputSchema,
    outputSchema: TagSuggestionOutputSchema,
  },
  async input => {
    const {output} = await tagSuggestionPrompt(input);
    return output!;
  }
);
