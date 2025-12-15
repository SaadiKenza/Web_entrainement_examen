'use server'

import { db } from '@/db'
import { PotionsTable } from '@/db/schema' 
import { eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

export async function getPotions() {
  return await db.select().from(PotionsTable);
}

export async function createPotion(formData: FormData) {
  const title = formData.get('title');
  const employer = formData.get('employer');
  const description = formData.get('description');
  const category = formData.get('category');

  if (!title || !employer || !description || !category) return;

  await db.insert(PotionsTable).values({
    title: String(title),
    employer: String(employer),
    description: String(description),
    category: String(category),
  });
  redirect((await headers()).get('referer')??'/')
}

// permet de modifier notre case déjà créer
export async function editPotion(formData: FormData) {
  const id = formData.get('id');
  const title = formData.get('title');
  const employer = formData.get('employer');
  const description = formData.get('description');
  const category = formData.get('category');

  if (!id || !title || !employer || !description || !category) return;

  await db
    .update(PotionsTable)
    .set({
      title: String(title),
      employer: String(employer),
      description: String(description),
      category: String(category),
    })
    .where(eq(PotionsTable.id, String(id)));

  redirect((await headers()).get('referer') ?? '/');
}

export async function deletePotion(id: string) {
  await db.delete(PotionsTable).where(eq(PotionsTable.id, id));
  redirect((await headers()).get('referer')??'/')
}