'use server';

import { db } from '@/db';
import { topicsBacklog, contentDrafts } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function generateContent(topicId: string) {
  // Optimistically update status to 'processing'
  await db
    .update(topicsBacklog)
    .set({ status: 'processing' })
    .where(eq(topicsBacklog.id, topicId));

  // Trigger n8n webhook
  const webhookUrl = process.env.N8N_WEBHOOK_GENERATE;
  if (webhookUrl) {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic_id: topicId }),
    });
  }

  revalidatePath('/discovery');
}

export async function publishDraft(draftId: string, platforms: string[]) {
  // Update draft status to 'published'
  await db
    .update(contentDrafts)
    .set({ status: 'published', platformsTarget: platforms })
    .where(eq(contentDrafts.id, draftId));

  // Trigger n8n webhook
  const webhookUrl = process.env.N8N_WEBHOOK_PUBLISH;
  if (webhookUrl) {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ draft_id: draftId, platforms }),
    });
  }

  revalidatePath('/drafts');
}

export async function repurposePost(postId: string, format: string) {
  // Trigger n8n webhook
  const webhookUrl = process.env.N8N_WEBHOOK_REPURPOSE;
  if (webhookUrl) {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ post_id: postId, format }),
    });
  }

  revalidatePath('/published');
}
