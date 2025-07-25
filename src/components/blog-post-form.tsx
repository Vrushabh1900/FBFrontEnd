'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { getProofread } from '@/lib/actions';
import ProofreadDialog from './proofread-dialog';
import type { ProofreadBlogOutput } from '@/ai/flows/proofread-blog';
import { Loader2, Wand2 } from 'lucide-react';
import apiFetch from '@/lib/api';

const postSchema = z.object({
  title: z.string().min(5, { message: 'Title must be at least 5 characters.' }),
  content: z.string().min(50, { message: 'Content must be at least 50 characters.' }),
  image: z.instanceof(FileList).refine((files) => files?.length === 1, 'Image is required.'),
});

export default function BlogPostForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isProofreading, setIsProofreading] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [proofreadData, setProofreadData] = useState<ProofreadBlogOutput | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const form = useForm<z.infer<typeof postSchema>>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: '',
      content: '',
    },
  });

  const contentValue = form.watch('content');
  const titleValue = form.watch('title');

  const handleProofread = async () => {
    const content = form.getValues('content');
    if (content.length < 20) {
        toast({
            title: "Content too short",
            description: "Please write a bit more before using the AI proofreader.",
            variant: "destructive"
        });
        return;
    }
    setIsProofreading(true);
    try {
      const result = await getProofread({ text: content });
      setProofreadData(result);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to proofread the text.',
        variant: 'destructive',
      });
    } finally {
      setIsProofreading(false);
    }
  };

  const applyCorrection = (correctedText: string) => {
    form.setValue('content', correctedText);
    setProofreadData(null);
    toast({
        title: "Corrections Applied",
        description: "The AI suggestions have been applied to your post."
    })
  };

  async function onSubmit(values: z.infer<typeof postSchema>) {
    setIsPublishing(true);
    const formData = new FormData();
    formData.append('title', values.title);
    formData.append('content', values.content);
    formData.append('image', values.image[0]);

    try {
      await apiFetch('/blogs/create-blog', {
        method: 'POST',
        body: formData,
      });

      toast({
        title: 'Post Published!',
        description: 'Your new blog post is now live.',
      });
      router.push('/');
    } catch (error: any) {
      toast({
        title: 'Failed to Publish',
        description: error.message || 'An unexpected error occurred.',
        variant: 'destructive',
      });
    } finally {
      setIsPublishing(false);
    }
  }

  return (
    <>
      <Card>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1.5">
                <Label htmlFor="title" className="text-lg font-medium">Post Title</Label>
                <p className="text-sm text-muted-foreground">Give your post a catchy title.</p>
            </div>
            <Button
              type="button"
              variant={showPreview ? "secondary" : "outline"}
              onClick={() => setShowPreview(!showPreview)}
            >
              {showPreview ? "Edit" : "Preview"}
            </Button>
          </CardHeader>
          <CardContent className="space-y-6">
            {showPreview ? (
                 <div className="prose prose-lg max-w-none">
                    <h1 className="font-headline">{titleValue || "Your Title Here"}</h1>
                    <div>
                        {(contentValue || "Your content here...").split('\n').map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                 </div>
            ) : (
                <>
                    <div className="space-y-2">
                      <Controller
                          name="title"
                          control={form.control}
                          render={({ field }) => <Input id="title" placeholder="The Future of..." {...field} className="text-lg"/>}
                      />
                      {form.formState.errors.title && <p className="text-sm text-destructive">{form.formState.errors.title.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="image" className="text-lg font-medium">Featured Image</Label>
                      <Input id="image" type="file" {...form.register("image")} />
                      {form.formState.errors.image && <p className="text-sm text-destructive">{form.formState.errors.image.message as string}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="content" className="text-lg font-medium">Content</Label>
                      <Controller
                          name="content"
                          control={form.control}
                          render={({ field }) => (
                          <Textarea
                              id="content"
                              placeholder="Tell your story..."
                              className="min-h-[300px] text-base"
                              {...field}
                          />
                          )}
                      />
                     {form.formState.errors.content && <p className="text-sm text-destructive">{form.formState.errors.content.message}</p>}
                    </div>
                </>
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={handleProofread}
              disabled={isProofreading || isPublishing}
            >
              {isProofreading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              AI Proofread
            </Button>
            <Button type="submit" disabled={isPublishing}>
              {isPublishing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Publish Post
            </Button>
          </CardFooter>
        </form>
      </Card>
      {proofreadData && (
        <ProofreadDialog
          isOpen={!!proofreadData}
          onClose={() => setProofreadData(null)}
          originalText={form.getValues('content')}
          proofreadData={proofreadData}
          onApply={applyCorrection}
        />
      )}
    </>
  );
}
