import type { LucideIcon } from 'lucide-react';

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: LucideIcon;
  articleCount: number;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  authorAvatar: string;
  date: string;
  category: Category;
  tags: string[];
  imageUrl: string;
  imageHint: string;
}

export interface Comment {
  id: string;
  articleId: string;
  author: string;
  authorAvatar: string;
  content: string;
  date: string;
}
