'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getSuggestedTags } from '@/lib/actions';
import { BrainCircuit, Loader2, Sparkles, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface TagSuggestionsProps {
  content: string;
  tags: string[];
  onTagsChange: (tags: string[]) => void;
}

export function TagSuggestions({ content, tags, onTagsChange }: TagSuggestionsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestedTags, setSuggestedTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const handleSuggestTags = async () => {
    setIsLoading(true);
    setError(null);
    const result = await getSuggestedTags(content);
    if (result.error) {
      setError(result.error);
    } else if (result.tags) {
      setSuggestedTags(result.tags.filter(t => !tags.includes(t)));
    }
    setIsLoading(false);
  };
  
  const addTag = (tag: string) => {
    const newTag = tag.trim();
    if (newTag && !tags.includes(newTag)) {
      onTagsChange([...tags, newTag]);
      setSuggestedTags(suggestedTags.filter(t => t !== newTag));
    }
  }

  const removeTag = (tagToRemove: string) => {
    onTagsChange(tags.filter(tag => tag !== tagToRemove));
  };
  
  const handleInputKeydown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue) {
        e.preventDefault();
        addTag(inputValue);
        setInputValue('');
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Input 
          placeholder="Add a tag and press Enter"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={handleInputKeydown}
          className="flex-1"
        />
        <Button
          type="button"
          variant="outline"
          onClick={handleSuggestTags}
          disabled={isLoading || !content || content.length < 50}
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <BrainCircuit className="mr-2 h-4 w-4" />
          )}
          Suggest with AI
        </Button>
      </div>

      {(error) && <p className="text-sm text-destructive">{error}</p>}
      
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">Selected Tags:</p>
        <div className="flex flex-wrap gap-2 min-h-[2rem]">
          {tags.map(tag => (
            <Badge key={tag} variant="default" className="text-sm py-1 pl-3 pr-2">
              {tag}
              <button type="button" onClick={() => removeTag(tag)} className="ml-1.5 rounded-full hover:bg-primary/80 focus:outline-none focus:ring-2 focus:ring-primary-foreground">
                <X className="h-3.5 w-3.5" />
                <span className="sr-only">Remove {tag}</span>
              </button>
            </Badge>
          ))}
          {tags.length === 0 && <p className="text-sm text-muted-foreground italic">No tags added yet.</p>}
        </div>
      </div>
      
      {suggestedTags.length > 0 && (
         <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Sparkles className="h-4 w-4 text-accent" />
                <span>AI Suggestions (click to add):</span>
            </div>
            <div className="flex flex-wrap gap-2">
            {suggestedTags.map(tag => (
                <button key={tag} type="button" onClick={() => addTag(tag)}>
                    <Badge variant="outline" className="text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground hover:border-accent">
                        {tag}
                    </Badge>
                </button>
            ))}
            </div>
        </div>
      )}

    </div>
  );
}
