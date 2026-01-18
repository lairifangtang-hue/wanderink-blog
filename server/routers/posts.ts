import { z } from "zod";
import type { InsertDestination } from "../../drizzle/schema";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import {
  getPublishedPosts,
  getPostBySlug,
  getPostsByDestination,
  getPostsByTravelType,
  createPost,
  updatePost,
  getPhotosByPostId,
  addPhoto,
  getCommentsByPostId,
  addComment,
  getAllDestinations,
  getDestinationById,
  createDestination,
  subscribeEmail,
  unsubscribeEmail,
} from "../db";

export const postsRouter = router({
  // Get all published posts with pagination
  list: publicProcedure
    .input(
      z.object({
        limit: z.number().default(12),
        offset: z.number().default(0),
      })
    )
    .query(async ({ input }) => {
      return getPublishedPosts(input.limit, input.offset);
    }),

  // Get post by slug
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const post = await getPostBySlug(input.slug);
      if (!post) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Post not found" });
      }
      return post;
    }),

  // Get posts by destination
  byDestination: publicProcedure
    .input(z.object({ destinationId: z.number() }))
    .query(async ({ input }) => {
      return getPostsByDestination(input.destinationId);
    }),

  // Get posts by travel type
  byTravelType: publicProcedure
    .input(z.object({ travelType: z.string() }))
    .query(async ({ input }) => {
      return getPostsByTravelType(input.travelType);
    }),

  // Create new post (protected)
  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1),
        slug: z.string().min(1),
        content: z.string().min(1),
        excerpt: z.string().optional(),
        featuredImage: z.string().optional(),
        destinationId: z.number().optional(),
        travelType: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return createPost({
        ...input,
        authorId: ctx.user.id,
        status: "draft",
      });
    }),

  // Update post (protected)
  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().optional(),
        slug: z.string().optional(),
        content: z.string().optional(),
        excerpt: z.string().optional(),
        featuredImage: z.string().optional(),
        destinationId: z.number().optional(),
        travelType: z.string().optional(),
        status: z.enum(["draft", "published", "archived"]).optional(),
        publishedAt: z.date().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const { id, ...updates } = input;
      return updatePost(id, updates);
    }),

  // Get photos for a post
  getPhotos: publicProcedure
    .input(z.object({ postId: z.number() }))
    .query(async ({ input }) => {
      return getPhotosByPostId(input.postId);
    }),

  // Add photo to post
  addPhoto: protectedProcedure
    .input(
      z.object({
        postId: z.number(),
        url: z.string(),
        caption: z.string().optional(),
        order: z.number().default(0),
      })
    )
    .mutation(async ({ input }) => {
      return addPhoto(input);
    }),

  // Get comments for a post
  getComments: publicProcedure
    .input(z.object({ postId: z.number() }))
    .query(async ({ input }) => {
      return getCommentsByPostId(input.postId);
    }),

  // Add comment to post
  addComment: protectedProcedure
    .input(
      z.object({
        postId: z.number(),
        content: z.string().min(1),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return addComment({
        postId: input.postId,
        userId: ctx.user.id,
        content: input.content,
      });
    }),
});

export const destinationsRouter = router({
  // Get all destinations
  list: publicProcedure.query(async () => {
    return getAllDestinations();
  }),

  // Get destination by id
  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      return getDestinationById(input.id);
    }),

  // Create destination (protected)
  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        country: z.string().min(1),
        latitude: z.number(),
        longitude: z.number(),
        description: z.string().optional(),
        coverImage: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      return createDestination({
        name: input.name,
        country: input.country,
        latitude: input.latitude.toString() as any,
        longitude: input.longitude.toString() as any,
        description: input.description,
        coverImage: input.coverImage,
      });
    }),
});

export const subscriptionRouter = router({
  // Subscribe to newsletter
  subscribe: publicProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ input }) => {
      return subscribeEmail(input.email);
    }),

  // Unsubscribe from newsletter
  unsubscribe: publicProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ input }) => {
      return unsubscribeEmail(input.email);
    }),
});
