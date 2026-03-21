import {
  pgTable,
  uuid,
  text,
  integer,
  jsonb,
  timestamp,
  pgEnum,
} from 'drizzle-orm/pg-core';

export const topicStatusEnum = pgEnum('topic_status', ['pending', 'processing', 'generated']);
export const draftStatusEnum = pgEnum('draft_status', ['pending_approval', 'published']);

export const topicsBacklog = pgTable('topics_backlog', {
  id: uuid('id').defaultRandom().primaryKey(),
  keyword: text('keyword').notNull(),
  niche: text('niche').notNull(),
  trendScore: integer('trend_score').notNull().default(0),
  reasoning: text('reasoning'),
  status: topicStatusEnum('status').notNull().default('pending'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const contentDrafts = pgTable('content_drafts', {
  id: uuid('id').defaultRandom().primaryKey(),
  topicId: uuid('topic_id').references(() => topicsBacklog.id),
  title: text('title').notNull(),
  bodyContent: text('body_content').notNull(),
  platformsTarget: jsonb('platforms_target').$type<string[]>().default([]),
  imageUrl: text('image_url'),
  status: draftStatusEnum('status').notNull().default('pending_approval'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const publishedPosts = pgTable('published_posts', {
  id: uuid('id').defaultRandom().primaryKey(),
  draftId: uuid('draft_id').references(() => contentDrafts.id),
  platform: text('platform').notNull(),
  externalUrl: text('external_url'),
  publishedAt: timestamp('published_at').defaultNow().notNull(),
});

export const performanceMetrics = pgTable('performance_metrics', {
  id: uuid('id').defaultRandom().primaryKey(),
  postId: uuid('post_id').references(() => publishedPosts.id),
  views: integer('views').notNull().default(0),
  likes: integer('likes').notNull().default(0),
  comments: integer('comments').notNull().default(0),
  recordedAt: timestamp('recorded_at').defaultNow().notNull(),
});
