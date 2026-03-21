import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Compass } from 'lucide-react';
import { mockTopics } from '@/lib/mock-data';
import { GenerateContentButton } from '@/components/generate-content-button';

function TrendScoreBadge({ score }: { score: number }) {
  const color =
    score >= 90
      ? 'bg-green-500/20 text-green-400 border-green-500/30'
      : score >= 80
      ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${color}`}>
      {score}
    </span>
  );
}

export default function DiscoveryPage() {
  const pendingTopics = mockTopics.filter((t) => t.status === 'pending' || t.status === 'processing');

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Topic Discovery</h2>
          <p className="text-muted-foreground mt-1">
            Trending topics ready for AI content generation
          </p>
        </div>
        <Badge variant="secondary" className="text-sm">
          {pendingTopics.filter((t) => t.status === 'pending').length} pending
        </Badge>
      </div>

      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-primary" />
            <CardTitle className="text-base">Topics Backlog</CardTitle>
          </div>
          <CardDescription>
            Click Generate Content to trigger AI content creation via n8n
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground pl-6">Keyword</TableHead>
                <TableHead className="text-muted-foreground">Niche</TableHead>
                <TableHead className="text-muted-foreground">Trend Score</TableHead>
                <TableHead className="text-muted-foreground">Reasoning</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground text-right pr-6">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingTopics.map((topic) => (
                <TableRow key={topic.id} className="border-border hover:bg-muted/30">
                  <TableCell className="font-medium text-foreground pl-6">{topic.keyword}</TableCell>
                  <TableCell className="text-muted-foreground">{topic.niche}</TableCell>
                  <TableCell>
                    <TrendScoreBadge score={topic.trendScore} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm max-w-xs truncate">
                    {topic.reasoning}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={topic.status === 'processing' ? 'default' : 'outline'}
                      className={
                        topic.status === 'processing'
                          ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                          : 'text-muted-foreground'
                      }
                    >
                      {topic.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <GenerateContentButton
                      topicId={topic.id}
                      disabled={topic.status === 'processing'}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
