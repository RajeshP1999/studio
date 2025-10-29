import { Briefcase, Cloud, Bolt, HeartHandshake, Users } from 'lucide-react';
import type { Article, Category, Comment } from '@/lib/types';

// This is a mock database. In a real application, you would fetch this data from a database.
const CATEGORIES_DB: Omit<Category, 'articleCount'>[] = [
  { id: 'cat1', name: 'Dynamics 365 Sales', slug: 'dynamics-365-sales', icon: Briefcase },
  { id: 'cat2', name: 'D365 Customer Service', slug: 'd365-customer-service', icon: HeartHandshake },
  { id: 'cat3', name: 'Power Platform', slug: 'power-platform', icon: Bolt },
  { id: 'cat4', name: 'Microsoft Azure', slug: 'microsoft-azure', icon: Cloud },
];

const ARTICLES_DB: Omit<Article, 'category'> & { categoryId: string }[] = [
  {
    id: 'art1',
    slug: 'mastering-lead-management-in-dynamics-365-sales',
    title: 'Mastering Lead Management in Dynamics 365 Sales',
    content: 'Dive deep into the best practices for managing leads in Dynamics 365 Sales. This guide covers everything from lead creation and qualification to conversion strategies. Learn how to optimize your sales pipeline and improve conversion rates with powerful features like lead scoring, automated workflows, and insightful analytics. We will explore customizing the lead form, setting up business process flows, and leveraging AI for sales to gain a competitive edge.',
    excerpt: 'A comprehensive guide to optimizing your sales pipeline and improving conversion rates with Dynamics 365 Sales.',
    author: 'Raj Kumar',
    authorAvatar: 'https://picsum.photos/seed/authorraj/40/40',
    date: 'July 15, 2024',
    categoryId: 'cat1',
    tags: ['Dynamics 365', 'Sales', 'Lead Management', 'CRM'],
    imageUrl: 'https://picsum.photos/seed/dynamics-crm/1200/600',
    imageHint: 'business collaboration'
  },
  {
    id: 'art2',
    slug: 'building-your-first-power-app',
    title: 'Building Your First Power App: A Step-by-Step Tutorial',
    content: 'Unlock the potential of the Power Platform by building your first canvas app. This tutorial is designed for beginners and will walk you through creating a simple but functional app from scratch. You will learn about data sources, controls, formulas, and navigation. By the end, you will have a working app that you can share with your colleagues and a solid foundation to build more complex solutions.',
    excerpt: 'A beginner-friendly tutorial on creating a canvas app with Microsoft Power Apps.',
    author: 'Raj Kumar',
    authorAvatar: 'https://picsum.photos/seed/authorraj/40/40',
    date: 'July 10, 2024',
    categoryId: 'cat3',
    tags: ['Power Platform', 'Power Apps', 'Low-Code', 'Beginner'],
    imageUrl: 'https://picsum.photos/seed/power-platform/600/400',
    imageHint: 'tablet screen'
  },
  {
    id: 'art3',
    slug: 'enhancing-customer-service-with-ai-chatbots',
    title: 'Enhancing Customer Service with AI Chatbots in D365',
    content: 'Discover how to integrate AI-powered chatbots into Dynamics 365 Customer Service to provide 24/7 support and improve customer satisfaction. We will cover the capabilities of Power Virtual Agents, how to design conversation flows, and how to seamlessly hand off to human agents. Learn to automate responses to common queries and free up your agents to handle more complex issues.',
    excerpt: 'Leverage Power Virtual Agents to automate support and boost customer satisfaction in Dynamics 365.',
    author: 'Raj Kumar',
    authorAvatar: 'https://picsum.photos/seed/authorraj/40/40',
    date: 'July 5, 2024',
    categoryId: 'cat2',
    tags: ['Dynamics 365', 'Customer Service', 'AI', 'Chatbots'],
    imageUrl: 'https://picsum.photos/seed/customer-service/600/400',
    imageHint: 'customer support'
  },
  {
    id: 'art4',
    slug: 'deploying-applications-on-azure-app-service',
    title: 'Deploying Web Applications on Azure App Service',
    content: 'Azure App Service provides a robust platform for building and deploying web apps. This article explores the key features of App Service, including deployment slots, scaling options, and security. Follow our guide to deploy your first Node.js or .NET application and configure a CI/CD pipeline with GitHub Actions for automated deployments.',
    excerpt: 'A practical guide to hosting your web applications on Microsoft\'s powerful Azure App Service.',
    author: 'Raj Kumar',
authorAvatar: 'https://picsum.photos/seed/authorraj/40/40',
    date: 'June 28, 2024',
    categoryId: 'cat4',
    tags: ['Microsoft Azure', 'App Service', 'Deployment', 'CI/CD'],
    imageUrl: 'https://picsum.photos/seed/microsoft-azure/600/400',
    imageHint: 'cloud computing'
  },
  {
    id: 'art5',
    slug: 'advanced-sales-analytics-with-power-bi',
    title: 'Advanced Sales Analytics with Power BI and Dynamics 365',
    content: 'Connect Power BI to your Dynamics 365 Sales data to unlock deep insights into your sales performance. This article teaches you how to build interactive dashboards to track KPIs, analyze sales trends, and forecast future revenue. We will go through connecting to Dataverse, transforming data in Power Query, and creating compelling visuals.',
    excerpt: 'Transform your Dynamics 365 Sales data into actionable insights with Power BI dashboards.',
    author: 'Raj Kumar',
    authorAvatar: 'https://picsum.photos/seed/authorraj/40/40',
    date: 'June 20, 2024',
    categoryId: 'cat1',
    tags: ['Power BI', 'Dynamics 365', 'Analytics', 'Dashboard'],
    imageUrl: 'https://picsum.photos/seed/dynamics-sales/600/400',
    imageHint: 'business analytics'
  },
];

const COMMENTS_DB: Comment[] = [
  { id: 'com1', articleId: 'art1', author: 'Alice Johnson', authorAvatar: 'https://picsum.photos/seed/user1/40/40', content: 'Great article! The tips on lead scoring are particularly helpful.', date: 'July 16, 2024' },
  { id: 'com2', articleId: 'art1', author: 'Bob Williams', authorAvatar: 'https://picsum.photos/seed/user2/40/40', content: 'Thanks for sharing. I was wondering if you could elaborate on using AI for sales predictions?', date: 'July 17, 2024' },
  { id: 'com3', articleId: 'art2', author: 'Charlie Brown', authorAvatar: 'https://picsum.photos/seed/user3/40/40', content: 'This was the perfect starting point for me. I built my first app in an afternoon!', date: 'July 11, 2024' },
];

// API-like functions to simulate data fetching
export const getCategories = async (): Promise<Category[]> => {
  return CATEGORIES_DB.map(cat => ({
    ...cat,
    articleCount: ARTICLES_DB.filter(art => art.categoryId === cat.id).length
  }));
};

export const getCategoryBySlug = async (slug: string): Promise<Category | undefined> => {
    const categories = await getCategories();
    return categories.find(c => c.slug === slug);
}

const enrichArticle = (article: Omit<Article, 'category'> & { categoryId: string }): Article => {
    const category = CATEGORIES_DB.find(c => c.id === article.categoryId)!;
    return { ...article, category: { ...category, articleCount: 0 } }; // articleCount is not needed here
}

export const getArticles = async (options?: { categorySlug?: string, query?: string }): Promise<Article[]> => {
  let articles = ARTICLES_DB.map(enrichArticle);

  if (options?.categorySlug) {
    articles = articles.filter(a => a.category.slug === options.categorySlug);
  }

  if (options?.query) {
    const query = options.query.toLowerCase();
    articles = articles.filter(a => 
      a.title.toLowerCase().includes(query) || 
      a.content.toLowerCase().includes(query) || 
      a.tags.some(t => t.toLowerCase().includes(query))
    );
  }
  
  return articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getArticleBySlug = async (slug: string): Promise<Article | undefined> => {
  const article = ARTICLES_DB.find(a => a.slug === slug);
  return article ? enrichArticle(article) : undefined;
};

export const getCommentsByArticleId = async (articleId: string): Promise<Comment[]> => {
  return COMMENTS_DB.filter(c => c.articleId === articleId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const addComment = async (comment: Omit<Comment, 'id' | 'date' | 'authorAvatar'>): Promise<Comment> => {
    const newComment: Comment = {
        ...comment,
        id: `com${COMMENTS_DB.length + 1}`,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        authorAvatar: `https://picsum.photos/seed/${comment.author.replace(/\s+/g, '')}/40/40`,
    };
    COMMENTS_DB.unshift(newComment);
    return newComment;
}

export const addArticle = async (article: Omit<Article, 'id' | 'slug' | 'date' | 'author' | 'authorAvatar' | 'category'> & { categoryId: string }): Promise<Article> => {
    const slug = article.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
    const newArticleData: Omit<Article, 'category'> & { categoryId: string } = {
        ...article,
        id: `art${ARTICLES_DB.length + 1}`,
        slug: slug,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        author: 'Raj Kumar', // Assuming a single author for now
        authorAvatar: 'https://picsum.photos/seed/authorraj/40/40',
        excerpt: article.content.substring(0, 150) + '...'
    };
    ARTICLES_DB.unshift(newArticleData);
    return enrichArticle(newArticleData);
}
