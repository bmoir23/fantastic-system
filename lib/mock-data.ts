export const mockTopics = [
  {
    id: '1',
    keyword: 'AI Code Review Tools',
    niche: 'Developer Tools',
    trendScore: 92,
    reasoning: 'High search volume, growing GitHub Copilot market',
    status: 'pending' as const,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    keyword: 'Rust vs Go Performance',
    niche: 'Systems Programming',
    trendScore: 87,
    reasoning: 'Ongoing debate with strong community interest',
    status: 'pending' as const,
    createdAt: new Date('2024-01-14'),
  },
  {
    id: '3',
    keyword: 'Next.js 15 Features',
    niche: 'Web Development',
    trendScore: 95,
    reasoning: 'Fresh release, high developer interest',
    status: 'processing' as const,
    createdAt: new Date('2024-01-13'),
  },
  {
    id: '4',
    keyword: 'LLM Fine-tuning Best Practices',
    niche: 'Machine Learning',
    trendScore: 89,
    reasoning: 'Growing enterprise AI adoption',
    status: 'pending' as const,
    createdAt: new Date('2024-01-12'),
  },
];

export const mockDrafts = [
  {
    id: '1',
    topicId: '1',
    title: '10 AI Code Review Tools That Will Transform Your Dev Workflow in 2024',
    bodyContent: `# AI Code Review Tools in 2024

The landscape of software development is changing rapidly. AI-powered code review tools are no longer a luxury—they're becoming essential for teams that want to ship quality code faster.

## Why AI Code Review Matters

Traditional code review is time-consuming and prone to human error. Developers spend an average of **6-8 hours per week** reviewing code. AI tools can cut this in half while catching more bugs.

## Top Tools to Consider

### 1. GitHub Copilot Code Review
GitHub's latest feature leverages the same model that powers Copilot to review your PRs automatically.

### 2. CodeRabbit
An AI reviewer that understands context across your entire codebase.

### 3. Sourcery
Focused on Python and JavaScript, Sourcery provides instant refactoring suggestions.

## Getting Started

\`\`\`bash
# Install Sourcery CLI
pip install sourcery-cli

# Review a file
sourcery review main.py
\`\`\`

The future of code review is here. Teams that adopt these tools early will have a significant competitive advantage.`,
    platformsTarget: ['LinkedIn', 'Dev.to'],
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=200&fit=crop',
    status: 'pending_approval' as const,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    topicId: '2',
    title: 'Rust vs Go: A Deep Dive into Performance Benchmarks',
    bodyContent: `# Rust vs Go Performance: 2024 Benchmarks

Both Rust and Go are modern systems programming languages, but they make very different trade-offs.

## Memory Usage

| Benchmark | Rust | Go |
|-----------|------|----|
| HTTP Server | 4 MB | 8 MB |
| JSON Parse | 2 MB | 6 MB |
| Concurrent | 1 MB | 4 MB |

## Speed Comparison

Rust consistently beats Go in raw CPU performance, but Go's goroutines shine for I/O-bound tasks.

## When to Choose Each

**Choose Rust when:**
- You need maximum performance
- Memory safety is critical
- Embedded systems development

**Choose Go when:**
- Rapid development matters
- Building microservices
- Team familiarity with garbage collection`,
    platformsTarget: ['Dev.to', 'Medium'],
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=400&h=200&fit=crop',
    status: 'pending_approval' as const,
    createdAt: new Date('2024-01-14'),
  },
];

export const mockPublishedPosts = [
  {
    id: '1',
    draftId: '3',
    platform: 'LinkedIn',
    externalUrl: 'https://linkedin.com/posts/example-1',
    publishedAt: new Date('2024-01-10'),
    title: 'Why TypeScript is Eating the JavaScript World',
    views: 4230,
    likes: 187,
    comments: 43,
  },
  {
    id: '2',
    draftId: '4',
    platform: 'Dev.to',
    externalUrl: 'https://dev.to/example/post-2',
    publishedAt: new Date('2024-01-08'),
    title: 'Building a RAG System with LangChain',
    views: 8901,
    likes: 342,
    comments: 67,
  },
  {
    id: '3',
    draftId: '5',
    platform: 'Medium',
    externalUrl: 'https://medium.com/@example/post-3',
    publishedAt: new Date('2024-01-05'),
    title: 'Docker vs Kubernetes: When to Use Each',
    views: 12450,
    likes: 521,
    comments: 89,
  },
];

export const mockMetrics = {
  totalPosts: 24,
  totalViews: 87340,
  avgEngagement: 4.2,
  pendingDrafts: 5,
  pendingTopics: 12,
  topPlatform: 'LinkedIn',
};
