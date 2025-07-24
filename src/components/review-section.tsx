'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import type { Review, User } from '@/lib/data';
import { formatDistanceToNow } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { getUserById } from '@/lib/data';

type ReviewWithAuthor = Review & { author: User };

type ReviewSectionProps = {
  reviews: ReviewWithAuthor[];
};

export default function ReviewSection({ reviews: initialReviews }: ReviewSectionProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState(initialReviews);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 || comment.trim() === '') {
      toast({
        title: 'Incomplete Review',
        description: 'Please provide a rating and a comment.',
        variant: 'destructive',
      });
      return;
    }

    const newReview: ReviewWithAuthor = {
      id: Date.now(),
      authorId: 1, // Mock current user
      author: getUserById(1)!, // Mock current user
      rating,
      comment,
      createdAt: new Date().toISOString(),
    };

    setReviews([newReview, ...reviews]);
    setRating(0);
    setComment('');
    toast({
      title: 'Review Submitted',
      description: 'Thank you for your feedback!',
    });
  };

  return (
    <>
      <Separator className="my-12" />
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <h2 className="font-headline text-3xl font-bold mb-4">Leave a Review</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">Your Rating</label>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-8 w-8 cursor-pointer transition-colors ${
                      (hoverRating || rating) >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                    }`}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                  />
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="comment" className="block text-sm font-medium text-muted-foreground mb-2">Your Comment</label>
              <Textarea
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts on this post..."
                rows={4}
              />
            </div>
            <Button type="submit">Submit Review</Button>
          </form>
        </div>
        <div className="md:col-span-2">
            <h2 className="font-headline text-3xl font-bold mb-4">Reviews ({reviews.length})</h2>
            <div className="space-y-6">
                {reviews.length > 0 ? reviews.map((review) => (
                    <Card key={review.id}>
                    <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                        <Avatar>
                            <AvatarImage src={review.author.avatarUrl} alt={review.author.name} data-ai-hint="author avatar" />
                            <AvatarFallback>{review.author.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <div className="flex justify-between items-center">
                            <div>
                                <p className="font-semibold">{review.author.name}</p>
                                <p className="text-xs text-muted-foreground">
                                    {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
                                </p>
                            </div>
                            <div className="flex items-center">
                                {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                ))}
                                {[...Array(5 - review.rating)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 text-gray-300" />
                                ))}
                            </div>
                            </div>
                            <p className="mt-2 text-foreground">{review.comment}</p>
                        </div>
                        </div>
                    </CardContent>
                    </Card>
                )) : (
                    <p className="text-muted-foreground">Be the first to leave a review!</p>
                )}
            </div>
        </div>
      </div>
    </>
  );
}
