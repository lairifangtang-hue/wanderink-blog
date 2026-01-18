import { eq, desc, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, posts, InsertPost, destinations, InsertDestination, photos, InsertPhoto, comments, InsertComment, subscriptions } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Posts queries
 */
export async function getPublishedPosts(limit?: number, offset?: number) {
  const db = await getDb();
  if (!db) return [];

  let query: any = db
    .select()
    .from(posts)
    .where(eq(posts.status, "published"))
    .orderBy(desc(posts.publishedAt));

  if (limit) query = query.limit(limit);
  if (offset) query = query.offset(offset);

  return query;
}

export async function getPostBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(posts)
    .where(eq(posts.slug, slug))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getPostsByDestination(destinationId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(posts)
    .where(and(eq(posts.destinationId, destinationId), eq(posts.status, "published")))
    .orderBy(desc(posts.publishedAt));
}

export async function getPostsByTravelType(travelType: string) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(posts)
    .where(and(eq(posts.travelType, travelType), eq(posts.status, "published")))
    .orderBy(desc(posts.publishedAt));
}

export async function createPost(post: InsertPost) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(posts).values(post);
  return result;
}

export async function updatePost(id: number, updates: Partial<InsertPost>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(posts).set(updates).where(eq(posts.id, id));
}

/**
 * Destinations queries
 */
export async function getAllDestinations() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(destinations).orderBy(destinations.name);
}

export async function getDestinationById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(destinations)
    .where(eq(destinations.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function createDestination(destination: InsertDestination) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(destinations).values(destination);
  return result;
}

/**
 * Photos queries
 */
export async function getPhotosByPostId(postId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(photos)
    .where(eq(photos.postId, postId))
    .orderBy(photos.order);
}

export async function addPhoto(photo: InsertPhoto) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(photos).values(photo);
}

/**
 * Subscriptions queries
 */
export async function subscribeEmail(email: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  try {
    await db
      .insert(subscriptions)
      .values({ email, status: "active" })
      .onDuplicateKeyUpdate({
        set: { status: "active", updatedAt: new Date() },
      });
    return { success: true };
  } catch (error) {
    console.error("Failed to subscribe:", error);
    throw error;
  }
}

export async function unsubscribeEmail(email: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db
    .update(subscriptions)
    .set({ status: "unsubscribed" })
    .where(eq(subscriptions.email, email));
}

/**
 * Comments queries
 */
export async function getCommentsByPostId(postId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(comments)
    .where(eq(comments.postId, postId))
    .orderBy(desc(comments.createdAt));
}

export async function addComment(comment: InsertComment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(comments).values(comment);
}
