import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockMetrics, mockPublishedPosts } from '@/lib/mock-data';
import {
  Eye,
  ThumbsUp,
  FileText,
  Compass,
  TrendingUp,
  Zap,
  Globe,
} from 'lucide-react';

export default function DashboardPage() {
  const statCards = [
    {
      title: 'Total Views',
      value: mockMetrics.totalViews.toLocaleString(),
      change: '+12.5%',
      icon: Eye,
      color: 'text-blue-400',
    },
    {
      title: 'Avg Engagement',
      value: `${mockMetrics.avgEngagement}%`,
      change: '+0.8%',
      icon: ThumbsUp,
      color: 'text-green-400',
    },
    {
      title: 'Pending Drafts',
      value: mockMetrics.pendingDrafts.toString(),
      change: 'Awaiting approval',
      icon: FileText,
      color: 'text-yellow-400',
    },
    {
      title: 'Topics Backlog',
      value: mockMetrics.pendingTopics.toString(),
      change: 'Ready to generate',
      icon: Compass,
      color: 'text-purple-400',
    },
  ];

  const insights = [
    {
      title: 'Peak Engagement Window',
      description: 'LinkedIn posts at 9-11 AM Tuesday/Thursday get 2.3x more engagement.',
      type: 'timing',
    },
    {
      title: 'Top Performing Niche',
      description: 'Developer Tools content averages 4,200 views vs 2,100 for other niches.',
      type: 'insight',
    },
    {
      title: 'Content Gap Detected',
      description: 'No content published on Rust/WASM in 14 days. High trend score topics available.',
      type: 'warning',
    },
  ];

  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
        <p className="text-muted-foreground mt-1">Overview of your content pipeline performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className={`w-4 h-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Insights */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <CardTitle className="text-base">AI Optimization Insights</CardTitle>
            </div>
            <CardDescription>Recommendations from your content performance data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {insights.map((insight) => (
              <div key={insight.title} className="flex gap-3 p-3 rounded-lg bg-muted/50">
                <div className="mt-0.5">
                  {insight.type === 'timing' && <TrendingUp className="w-4 h-4 text-green-400" />}
                  {insight.type === 'insight' && <Zap className="w-4 h-4 text-blue-400" />}
                  {insight.type === 'warning' && <Compass className="w-4 h-4 text-yellow-400" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{insight.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{insight.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Published Posts */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary" />
              <CardTitle className="text-base">Recent Published Posts</CardTitle>
            </div>
            <CardDescription>Latest content across all platforms</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockPublishedPosts.map((post) => (
              <div key={post.id} className="flex items-start justify-between gap-2 p-3 rounded-lg bg-muted/50">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{post.title}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <Badge variant="outline" className="text-xs">{post.platform}</Badge>
                    <span className="text-xs text-muted-foreground">{post.views.toLocaleString()} views</span>
                    <span className="text-xs text-muted-foreground">{post.likes} likes</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
