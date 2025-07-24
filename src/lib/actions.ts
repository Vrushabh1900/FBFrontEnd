'use server';
import {
  proofreadBlog,
  type ProofreadBlogInput,
  type ProofreadBlogOutput,
} from '@/ai/flows/proofread-blog';

export async function getProofread(
  data: ProofreadBlogInput
): Promise<ProofreadBlogOutput> {
  try {
    const result = await proofreadBlog(data);
    return result;
  } catch (error) {
    console.error('Error in proofreadBlog flow:', error);
    throw new Error('Failed to get proofreading suggestions.');
  }
}
