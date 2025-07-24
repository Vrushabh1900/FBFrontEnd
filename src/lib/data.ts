export type Post = {
  id: number;
  slug: string;
  title: string;
  content: string;
  authorId: number;
  likes: number;
  createdAt: string;
  imageUrl: string;
  reviews: Review[];
};

export type User = {
  id: number;
  name: string;
  avatarUrl: string;
};

export type Review = {
    id: number;
    authorId: number;
    rating: number;
    comment: string;
    createdAt: string;
}

const users: User[] = [
  { id: 1, name: 'Alice', avatarUrl: 'https://placehold.co/40x40.png' },
  { id: 2, name: 'Bob', avatarUrl: 'https://placehold.co/40x40.png' },
  { id: 3, name: 'Charlie', avatarUrl: 'https://placehold.co/40x40.png' },
];

const posts: Post[] = [
  {
    id: 1,
    slug: 'the-future-of-ai',
    title: 'The Future of Artificial Intelligence',
    content: `
Artificial intelligence (AI) is rapidly changing the world as we know it. From self-driving cars to personalized medicine, AI is poised to revolutionize every industry. This post explores the potential impacts of AI on society, the economy, and our daily lives.

We'll delve into the different types of AI, including machine learning, deep learning, and natural language processing. We will also discuss the ethical considerations and challenges that come with developing and deploying AI technologies. Join us on a journey to understand what the future holds in the age of AI.
    `,
    authorId: 1,
    likes: 128,
    createdAt: '2024-05-20T14:30:00Z',
    imageUrl: 'https://placehold.co/600x400.png',
    reviews: [
        { id: 1, authorId: 2, rating: 5, comment: "A thought-provoking read!", createdAt: '2024-05-21T10:00:00Z' },
        { id: 2, authorId: 3, rating: 4, comment: "Great overview of the topic.", createdAt: '2024-05-21T11:20:00Z' },
    ]
  },
  {
    id: 2,
    slug: 'mastering-gourmet-coffee',
    title: 'A Guide to Mastering Gourmet Coffee',
    content: `
Are you a coffee enthusiast looking to elevate your home brewing game? This guide is for you. We cover everything from selecting the right beans to mastering various brewing techniques like pour-over, AeroPress, and French press.

Learn about the importance of grind size, water temperature, and bean-to-water ratios. We'll also explore the world of coffee tasting, helping you identify different flavor notes and aromas. By the end of this post, you'll be well on your way to brewing the perfect cup of gourmet coffee right in your own kitchen.
    `,
    authorId: 2,
    likes: 256,
    createdAt: '2024-05-18T09:00:00Z',
    imageUrl: 'https://placehold.co/600x400.png',
    reviews: [
        { id: 3, authorId: 1, rating: 5, comment: "My coffee has never tasted better!", createdAt: '2024-05-19T15:00:00Z' },
    ]
  },
  {
    id: 3,
    slug: 'the-art-of-minimalist-design',
    title: 'The Art of Minimalist Design',
    content: `
Minimalism is more than just an aesthetic; it's a philosophy. In design, it emphasizes simplicity, functionality, and the use of negative space. This post delves into the principles of minimalist design and how you can apply them to your own creative projects.

From typography and color palettes to layout and composition, we'll explore how to create designs that are both beautiful and effective. Discover how less can truly be more in the world of visual communication.
    `,
    authorId: 3,
    likes: 95,
    createdAt: '2024-05-15T18:45:00Z',
    imageUrl: 'https://placehold.co/600x400.png',
    reviews: [
        { id: 4, authorId: 1, rating: 4, comment: "Very inspiring.", createdAt: '2024-05-16T08:30:00Z' },
        { id: 5, authorId: 2, rating: 5, comment: "Love the clean design principles.", createdAt: '2024-05-16T12:00:00Z' },
    ]
  },
];

export const getAllPosts = (): (Post & { author: User })[] => {
    return posts.map(post => ({
        ...post,
        author: users.find(user => user.id === post.authorId)!
    })).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const getPostBySlug = (slug: string): (Post & { author: User }) | undefined => {
    const post = posts.find(p => p.slug === slug);
    if (!post) return undefined;
    
    const reviewsWithAuthors = post.reviews.map(review => ({
        ...review,
        author: users.find(user => user.id === review.authorId)!
    }))

    return {
        ...post,
        author: users.find(user => user.id === post.authorId)!,
        reviews: reviewsWithAuthors,
    };
};

export const getUsers = () => users;
export const getUserById = (id: number) => users.find(user => user.id === id);
