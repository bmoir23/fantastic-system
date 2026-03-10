'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { publishDraft } from '@/app/actions';
import { Loader2, Send, Eye } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const PLATFORMS = ['LinkedIn', 'Dev.to', 'Medium', 'Payload CMS'];

interface Draft {
  id: string;
  topicId: string;
  title: string;
  bodyContent: string;
  platformsTarget: string[];
  imageUrl: string | null;
  status: 'pending_approval' | 'published';
  createdAt: Date;
}

interface DraftCardProps {
  draft: Draft;
}

export function DraftCard({ draft }: DraftCardProps) {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(
    draft.platformsTarget || ['LinkedIn']
  );
  const [isPublishing, setIsPublishing] = useState(false);
  const [isPublished, setIsPublished] = useState(draft.status === 'published');

  function togglePlatform(platform: string) {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  }

  async function handlePublish() {
    if (selectedPlatforms.length === 0) return;
    setIsPublishing(true);
    try {
      await publishDraft(draft.id, selectedPlatforms);
      setIsPublished(true);
    } finally {
      setIsPublishing(false);
    }
  }

  return (
    <Card className="bg-card border-border flex flex-col">
      {draft.imageUrl && (
        <div className="relative w-full h-40 rounded-t-lg overflow-hidden">
          <Image
            src={draft.imageUrl}
            alt={draft.title}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      )}
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-sm font-semibold leading-snug line-clamp-2">
            {draft.title}
          </CardTitle>
          {isPublished && (
            <Badge className="shrink-0 bg-green-500/20 text-green-400 border-green-500/30">
              Published
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-3">
        <p className="text-xs text-muted-foreground line-clamp-3">
          {draft.bodyContent.replace(/[#*`]/g, '').slice(0, 150)}...
        </p>

        {/* Platform Selection */}
        <div className="mt-4">
          <p className="text-xs font-medium text-muted-foreground mb-2">Publish to:</p>
          <div className="flex flex-wrap gap-2">
            {PLATFORMS.map((platform) => (
              <label
                key={platform}
                className="flex items-center gap-1.5 cursor-pointer"
              >
                <Checkbox
                  checked={selectedPlatforms.includes(platform)}
                  onCheckedChange={() => togglePlatform(platform)}
                  disabled={isPublished}
                  className="w-3.5 h-3.5"
                />
                <span className="text-xs text-muted-foreground">{platform}</span>
              </label>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-2 pt-3 border-t border-border">
        {/* Preview Dialog */}
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 flex-1">
              <Eye className="w-3 h-3" />
              Preview
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-foreground">{draft.title}</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Content preview — rendered from Markdown
              </DialogDescription>
            </DialogHeader>
            <div className="prose prose-invert prose-sm max-w-none mt-4">
              <ReactMarkdown>{draft.bodyContent}</ReactMarkdown>
            </div>
          </DialogContent>
        </Dialog>

        {/* Publish Button */}
        <Button
          size="sm"
          onClick={handlePublish}
          disabled={isPublished || isPublishing || selectedPlatforms.length === 0}
          className="gap-2 flex-1"
        >
          {isPublishing ? (
            <Loader2 className="w-3 h-3 animate-spin" />
          ) : (
            <Send className="w-3 h-3" />
          )}
          {isPublished ? 'Published' : isPublishing ? 'Publishing...' : 'Approve & Publish'}
        </Button>
      </CardFooter>
    </Card>
  );
}
