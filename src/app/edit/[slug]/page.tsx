// This is a placeholder for the edit page.
// In a real application, you would fetch the post data
// and pass it as a prop to the BlogPostForm.
import BlogPostForm from '@/components/blog-post-form';

export default function EditPage({ params }: { params: { slug: string }}) {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          Editing Post
        </h1>
        <p className="text-muted-foreground mt-2">
          Editing: <span className="font-mono font-medium">{params.slug}</span>
        </p>
      </header>
      <BlogPostForm />
    </div>
  );
}
