import BlogPostForm from '@/components/blog-post-form';

export default function WritePage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          Create a New Post
        </h1>
        <p className="text-muted-foreground mt-2">
          Share your story with the world.
        </p>
      </header>
      <BlogPostForm />
    </div>
  );
}
