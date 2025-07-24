import { getPostBySlug } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Heart, MessageCircle } from 'lucide-react';
import ReviewSection from '@/components/review-section';

type BlogPostPageProps = {
  params: {
    slug: string;
  };
};

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto max-w-4xl py-12 px-4">
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold leading-tight mb-4">
          {post.title}
        </h1>
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Avatar className="h-10 w-10">
              <AvatarImage src={post.author.avatarUrl} alt={post.author.name} data-ai-hint="author avatar" />
              <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-foreground">{post.author.name}</p>
              <p>{format(new Date(post.createdAt), 'MMMM d, yyyy')}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="flex items-center gap-1">
                <Heart className="h-3 w-3" /> {post.likes}
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-1">
                <MessageCircle className="h-3 w-3" /> {post.reviews.length}
            </Badge>
          </div>
        </div>
      </header>

      <Image
        src={post.imageUrl}
        alt={post.title}
        width={1200}
        height={600}
        className="rounded-lg object-cover w-full h-auto max-h-[500px] mb-8 shadow-lg"
        priority
        data-ai-hint="blog post"
      />

      <div className="prose prose-lg max-w-none text-foreground prose-headings:font-headline prose-a:text-primary hover:prose-a:text-primary/80 prose-strong:text-foreground">
        {post.content.split('\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      
      <ReviewSection reviews={post.reviews} />

    </article>
  );
}
