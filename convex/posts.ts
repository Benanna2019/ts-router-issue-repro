import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { Id } from "./_generated/dataModel";

export const getPosts = query({
  args: {
    filter: v.object({
      status: v.union(v.literal("draft"), v.literal("published")),
    }),
  },
  handler: async (ctx, { filter }) => {
    return await ctx.db
      .query("posts")
      .filter((q) => q.eq(q.field("status"), filter.status))
      .collect();
  },
});

export const getAllPublishedPosts = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("posts")
      .filter((q) => q.eq(q.field("status"), "published"))
      .collect();
  },
});

export const getPostBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    return await ctx.db
      .query("posts")
      .filter((q) => q.eq(q.field("slug"), slug))
      .first();
  },
});

export const createPost = mutation({
  args: {
    slug: v.string(),
    title: v.string(),
    text: v.string(),
    excerpt: v.string(),
    featureImage: v.optional(v.string()),
    status: v.union(v.literal("draft"), v.literal("published")),
    publishedAt: v.optional(v.number()),
  },
  handler: async (
    ctx,
    { title, text, excerpt, featureImage, status, publishedAt }
  ) => {
    // const userId = await getAuthUserId(ctx);
    // if (!userId) {
    //   throw new Error("Unauthorized");
    // }
    return await ctx.db.insert("posts", {
      title,
      text,
      userId: 'test' as Id<'users'>,
      status,
      slug: title.toLowerCase().replace(/ /g, "-"),
      excerpt,
      featureImage,
      publishedAt,
    });
  },
});

export const editPost = mutation({
  args: {
    id: v.id("posts"),
    title: v.optional(v.string()),
    slug: v.optional(v.string()),
    text: v.optional(v.string()),
    excerpt: v.optional(v.string()),
    featureImage: v.optional(v.string()),
    status: v.optional(v.union(v.literal("draft"), v.literal("published"))),
    publishedAt: v.optional(v.number()),
  },
  handler: async (
    ctx,
    { id, title, slug, text, excerpt, featureImage, status, publishedAt }
  ) => {
    const userId = await ctx.auth.getUserIdentity();
    if (!userId) {
      throw new Error("Unauthorized");
    }
    return await ctx.db.patch(id, {
      title,
      text,
      slug,
      excerpt,
      featureImage,
      status,
      publishedAt,
    });
  },
});
