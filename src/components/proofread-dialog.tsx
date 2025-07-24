'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import type { ProofreadBlogOutput } from '@/ai/flows/proofread-blog';

type ProofreadDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  originalText: string;
  proofreadData: ProofreadBlogOutput;
  onApply: (correctedText: string) => void;
};

export default function ProofreadDialog({
  isOpen,
  onClose,
  proofreadData,
  onApply,
}: ProofreadDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">AI Proofreading Results</DialogTitle>
          <DialogDescription>
            Review the suggestions and apply changes to your post.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-grow min-h-0">
          <Tabs defaultValue="corrected" className="h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="corrected">Corrected Text</TabsTrigger>
              <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
            </TabsList>
            <TabsContent value="corrected" className="flex-grow min-h-0">
              <Card className="h-full">
                <CardContent className="p-4 h-full">
                  <ScrollArea className="h-full pr-4">
                    <p className="whitespace-pre-wrap font-body leading-relaxed">
                      {proofreadData.correctedText}
                    </p>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="suggestions" className="flex-grow min-h-0">
              <Card className="h-full">
                <CardContent className="p-4 h-full">
                  <ScrollArea className="h-full pr-4">
                    <ul className="space-y-4">
                      {proofreadData.suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-start">
                           <span className="text-primary font-bold text-lg mr-3 mt-[-2px]">&bull;</span>
                           <span className="font-body">{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={() => onApply(proofreadData.correctedText)}>
            Apply Corrections
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
