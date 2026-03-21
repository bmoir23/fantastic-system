import { Badge } from '@/components/ui/badge';
import { mockDrafts } from '@/lib/mock-data';
import { FileText } from 'lucide-react';
import { DraftCard } from '@/components/draft-card';

export default function DraftsPage() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Content Drafts</h2>
          <p className="text-muted-foreground mt-1">
            Review and approve AI-generated content before publishing
          </p>
        </div>
        <Badge variant="secondary" className="text-sm">
          {mockDrafts.length} pending approval
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {mockDrafts.map((draft) => (
          <DraftCard key={draft.id} draft={draft} />
        ))}
      </div>

      {mockDrafts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <FileText className="w-12 h-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground">No drafts pending</h3>
          <p className="text-muted-foreground mt-1">
            Generate content from the Discovery page to see drafts here.
          </p>
        </div>
      )}
    </div>
  );
}
