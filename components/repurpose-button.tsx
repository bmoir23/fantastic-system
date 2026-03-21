'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { repurposePost } from '@/app/actions';
import { Loader2, RefreshCw, ChevronDown } from 'lucide-react';

const FORMATS = [
  { label: 'LinkedIn Thread', value: 'linkedin_thread' },
  { label: 'Twitter/X Thread', value: 'twitter_thread' },
  { label: 'Short-form Video Script', value: 'video_script' },
  { label: 'Newsletter Snippet', value: 'newsletter' },
];

interface RepurposeButtonProps {
  postId: string;
}

export function RepurposeButton({ postId }: RepurposeButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleRepurpose(format: string) {
    setIsLoading(true);
    try {
      await repurposePost(postId, format);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          disabled={isLoading}
          className="gap-1.5"
        >
          {isLoading ? (
            <Loader2 className="w-3 h-3 animate-spin" />
          ) : (
            <RefreshCw className="w-3 h-3" />
          )}
          Repurpose
          <ChevronDown className="w-3 h-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-card border-border">
        <DropdownMenuLabel className="text-xs text-muted-foreground">
          Choose Format
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-border" />
        {FORMATS.map((format) => (
          <DropdownMenuItem
            key={format.value}
            onClick={() => handleRepurpose(format.value)}
            className="text-sm cursor-pointer hover:bg-accent"
          >
            {format.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
