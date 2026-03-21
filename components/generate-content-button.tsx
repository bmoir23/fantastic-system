'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { generateContent } from '@/app/actions';
import { Loader2, Wand2 } from 'lucide-react';

interface GenerateContentButtonProps {
  topicId: string;
  disabled?: boolean;
}

export function GenerateContentButton({ topicId, disabled }: GenerateContentButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleClick() {
    setIsLoading(true);
    try {
      await generateContent(topicId);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button
      size="sm"
      variant="outline"
      onClick={handleClick}
      disabled={disabled || isLoading}
      className="gap-2"
    >
      {isLoading ? (
        <Loader2 className="w-3 h-3 animate-spin" />
      ) : (
        <Wand2 className="w-3 h-3" />
      )}
      {isLoading ? 'Generating...' : 'Generate Content'}
    </Button>
  );
}
